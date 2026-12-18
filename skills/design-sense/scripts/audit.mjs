/**
 * design-sense local DOM & visual craft auditor (zero external calls)
 * Run via Playwright (ESM):
 *   import { runDesignSenseAudit } from "./scripts/audit.mjs";
 *   const report = await page.evaluate(runDesignSenseAudit);
 * Or paste the function body (without `export`) into browser DevTools and call runDesignSenseAudit().
 */
export function runDesignSenseAudit() {
  const findings = [];
  const push = (severity, rule, message, selector) =>
    findings.push({ severity, rule, message, selector });

  const describe = (el) => {
    const tag = el.tagName.toLowerCase();
    const id = el.id ? `#${el.id}` : "";
    const txt = (el.innerText || el.getAttribute("aria-label") || el.getAttribute("placeholder") || "")
      .trim()
      .replace(/\s+/g, " ")
      .slice(0, 32);
    return `${tag}${id}${txt ? ` "${txt}"` : ""}`;
  };

  // 1. Horizontal overflow check
  if (document.documentElement.scrollWidth > window.innerWidth + 1) {
    push(
      "P0",
      "horizontal-overflow",
      `Document overflows viewport (${document.documentElement.scrollWidth}px > ${window.innerWidth}px)`,
      "html"
    );
  }

  // 2. Landmark & heading hierarchy check
  if (!document.querySelector("main")) {
    push("P1", "missing-main", "Document lacks a <main> landmark", "document");
  }
  const headings = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].filter((el) => el.offsetParent !== null);
  let prevLevel = 0;
  for (const h of headings) {
    const level = Number(h.tagName[1]);
    if (prevLevel > 0 && level > prevLevel + 1) {
      push("P2", "heading-skip", `Heading skips from h${prevLevel} to h${level}`, describe(h));
    }
    prevLevel = level;
  }

  // 3. Form labels & iOS mobile text-input auto-zoom (<16px)
  const isMobile = window.innerWidth <= 480;
  const nonTextInputTypes = new Set(["checkbox", "radio", "range", "color", "file"]);
  for (const input of document.querySelectorAll("input:not([type=hidden]):not([type=submit]):not([type=button]), select, textarea")) {
    if (input.offsetParent === null) continue;
    const hasLabel =
      (input.id && document.querySelector(`label[for="${CSS.escape(input.id)}"]`)) ||
      input.closest("label") ||
      input.getAttribute("aria-label") ||
      input.getAttribute("aria-labelledby");
    if (!hasLabel) {
      push("P0", "missing-label", "Interactive form field lacks an associated label", describe(input));
    }
    const isTextEntry = input.tagName !== "INPUT" || !nonTextInputTypes.has((input.type || "text").toLowerCase());
    const fontSize = parseFloat(getComputedStyle(input).fontSize);
    if (isMobile && isTextEntry && fontSize < 16) {
      push("P1", "ios-input-zoom", `Input font-size is ${fontSize.toFixed(1)}px (<16px triggers iOS Safari auto-zoom)`, describe(input));
    }
  }

  // 4. Interactive target size (WCAG 2.5.8: 24px desktop, 44px mobile) & unnamed icon buttons
  const minTarget = isMobile ? 44 : 24;
  for (const el of document.querySelectorAll("a[href], button, [role=button], summary")) {
    if (el.offsetParent === null) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0 && (rect.width < minTarget || rect.height < minTarget)) {
      push(
        "P2",
        "small-target",
        `Hit target is ${Math.round(rect.width)}x${Math.round(rect.height)}px (minimum ${minTarget}x${minTarget}px)`,
        describe(el)
      );
    }
    const text = (el.innerText || "").trim();
    const a11yName = el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.getAttribute("title");
    if (!text && !a11yName && !el.querySelector("img[alt]:not([alt=''])")) {
      push("P0", "unnamed-control", "Icon-only interactive control has no accessible name", describe(el));
    }
  }

  // 5. Images missing alt
  for (const img of document.querySelectorAll("img")) {
    if (!img.hasAttribute("alt")) {
      push("P1", "missing-alt", "Image lacks alt attribute (use alt='' if purely decorative)", describe(img));
    }
  }

  // 6. Anti-pattern CSS checks: transition: all & missing reduced-motion rule
  let hasReducedMotion = false;
  for (const sheet of [...document.styleSheets]) {
    try {
      for (const rule of [...sheet.cssRules]) {
        if (rule.type === CSSRule.MEDIA_RULE && /prefers-reduced-motion/i.test(rule.conditionText)) {
          hasReducedMotion = true;
        }
        if (rule.style && rule.style.transitionProperty === "all") {
          push("P2", "transition-all", "Avoid 'transition: all'; declare explicit compositor properties", rule.selectorText || "css");
        }
      }
    } catch {
      // Skip cross-origin stylesheets safely
    }
  }
  if (!hasReducedMotion) {
    push("P2", "missing-reduced-motion", "No @media (prefers-reduced-motion: reduce) rule detected in local stylesheets", "stylesheets");
  }

  return {
    viewport: { width: window.innerWidth, height: window.innerHeight },
    counts: {
      P0: findings.filter((f) => f.severity === "P0").length,
      P1: findings.filter((f) => f.severity === "P1").length,
      P2: findings.filter((f) => f.severity === "P2").length,
    },
    findings,
  };
}
