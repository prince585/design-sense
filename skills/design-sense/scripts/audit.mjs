/**
 * design-sense v3.0 - Decoupled Visual Craft Telemetry + Silent Engineering Floor Auditor
 * Zero external network calls. Run via Playwright (ESM):
 *   import { runDesignSenseAudit } from "./scripts/audit.mjs";
 *   const report = await page.evaluate(runDesignSenseAudit);
 * Or paste the function body (without `export`) into DevTools and call runDesignSenseAudit().
 */
export function runDesignSenseAudit() {
  const visualSignals = [];
  const floorFindings = [];

  const pushVisual = (signal, message, detail = "") =>
    visualSignals.push({ signal, message, detail });
  const pushFloor = (severity, rule, message, selector) =>
    floorFindings.push({ severity, rule, message, selector });

  const isVisible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) === 0) {
      return false;
    }
    return el.getClientRects().length > 0;
  };

  const describe = (el) => {
    const tag = el.tagName.toLowerCase();
    const id = el.id ? `#${el.id}` : "";
    const txt = (el.innerText || el.getAttribute("aria-label") || el.getAttribute("placeholder") || "")
      .trim()
      .replace(/\s+/g, " ")
      .slice(0, 32);
    return `${tag}${id}${txt ? ` "${txt}"` : ""}`;
  };

  // PART A: VISUAL CRAFT TELEMETRY (Signals Vibe-Coded Slop Patterns)
  const bodySize = parseFloat(getComputedStyle(document.body).fontSize) || 16;
  const h1 = document.querySelector("h1");
  const h1Size = h1 ? parseFloat(getComputedStyle(h1).fontSize) : 0;
  const scaleRatio = h1Size ? +(h1Size / bodySize).toFixed(2) : 0;

  if (h1 && window.innerWidth >= 1024 && scaleRatio < 2.4) {
    pushVisual("timid-scale", `Desktop H1/body ratio is ${scaleRatio}x (${Math.round(h1Size)}px / ${Math.round(bodySize)}px); consider bolder display contrast on Persuade/Experience pages`, describe(h1));
  }

  const fontFamilies = new Set();
  const skipTags = new Set(["SCRIPT", "STYLE", "META", "LINK", "NOSCRIPT", "BR", "HR"]);
  let eyebrowCount = 0;
  let pillCount = 0;
  let cardLikeCount = 0;
  let gradientCount = 0;

  for (const el of document.querySelectorAll("body *")) {
    if (skipTags.has(el.tagName) || !isVisible(el)) continue;
    const cs = getComputedStyle(el);
    const primaryFont = (cs.fontFamily || "").split(",")[0].replace(/['"]/g, "").trim();
    if (primaryFont && primaryFont !== "inherit" && el.tagName !== "SVG" && !el.closest("svg")) {
      fontFamilies.add(primaryFont);
    }

    const text = (el.innerText || "").trim();
    const fs = parseFloat(cs.fontSize) || 16;
    const ls = parseFloat(cs.letterSpacing) || 0;
    if (cs.textTransform === "uppercase" && fs <= 13 && ls >= 1 && text.length > 0 && text.length < 36 && el.children.length === 0) {
      eyebrowCount++;
    }

    const radius = parseFloat(cs.borderRadius) || 0;
    const rect = el.getBoundingClientRect();
    if (radius >= 999 && rect.height > 14 && rect.height <= 38 && rect.width <= 240 && el.tagName !== "BUTTON" && el.tagName !== "A" && el.tagName !== "INPUT") {
      pillCount++;
    }
    if (radius >= 8 && radius < 40 && (cs.boxShadow !== "none" || parseFloat(cs.borderWidth) >= 1) && rect.width >= 160 && rect.height >= 120 && el.tagName !== "INPUT" && el.tagName !== "BUTTON" && el.tagName !== "SELECT") {
      if (cs.boxShadow !== "none") {
        cardLikeCount++;
      }
    }
    if (/linear-gradient|radial-gradient|conic-gradient/i.test(cs.backgroundImage)) {
      gradientCount++;
    }
  }

  if (fontFamilies.size > 3) {
    pushVisual("font-sprawl", `${fontFamilies.size} distinct font families detected (target 1-2 plus optional mono)`, [...fontFamilies].join(", "));
  }
  if (eyebrowCount >= 4) {
    pushVisual("eyebrow-clutter", `${eyebrowCount} small tracked-uppercase eyebrow labels detected (common AI template chrome)`, `${eyebrowCount} elements`);
  }
  if (pillCount >= 6) {
    pushVisual("pill-soup", `${pillCount} decorative non-interactive pill badges detected; consider plain metadata text`, `${pillCount} pills`);
  }
  if (cardLikeCount >= 6) {
    pushVisual("card-heavy", `${cardLikeCount} shadowed rounded card containers detected; check if sections can open into cardless layouts or hairline grids`, `${cardLikeCount} cards`);
  }

  // PART B: SILENT ENGINEERING FLOOR (Broken Mechanics & A11y Only)
  if (document.documentElement.scrollWidth > window.innerWidth + 1) {
    pushFloor("P0", "horizontal-overflow", `Document overflows viewport (${document.documentElement.scrollWidth}px > ${window.innerWidth}px)`, "html");
  }
  if (!document.querySelector("main")) {
    pushFloor("P1", "missing-main", "Document lacks a <main> landmark", "document");
  }

  const headings = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].filter(isVisible);
  let prevLevel = 0;
  for (const h of headings) {
    const level = Number(h.tagName[1]);
    if (prevLevel > 0 && level > prevLevel + 1) {
      pushFloor("P2", "heading-skip", `Heading skips from h${prevLevel} to h${level}`, describe(h));
    }
    prevLevel = level;
  }

  const isMobile = window.innerWidth <= 480;
  const nonTextInputs = new Set(["checkbox", "radio", "range", "color", "file"]);
  for (const input of document.querySelectorAll("input:not([type=hidden]):not([type=submit]):not([type=button]), select, textarea")) {
    if (!isVisible(input)) continue;
    const hasLabel =
      (input.id && document.querySelector(`label[for="${CSS.escape(input.id)}"]`)) ||
      input.closest("label") ||
      input.getAttribute("aria-label") ||
      input.getAttribute("aria-labelledby");
    if (!hasLabel) {
      pushFloor("P0", "missing-label", "Form control lacks an associated label", describe(input));
    }
    const isTextEntry = input.tagName !== "INPUT" || !nonTextInputs.has((input.type || "text").toLowerCase());
    const fontSize = parseFloat(getComputedStyle(input).fontSize);
    if (isMobile && isTextEntry && fontSize < 16) {
      pushFloor("P1", "ios-input-zoom", `Mobile text input is ${fontSize.toFixed(1)}px (<16px triggers iOS Safari auto-zoom)`, describe(input));
    }
  }

  const minTarget = isMobile ? 44 : 24;
  for (const el of document.querySelectorAll("a[href], button, [role=button], summary")) {
    if (!isVisible(el)) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0 && (rect.width < minTarget || rect.height < minTarget)) {
      pushFloor("P2", "small-target", `Hit target is ${Math.round(rect.width)}x${Math.round(rect.height)}px (min ${minTarget}x${minTarget}px)`, describe(el));
    }
    const text = (el.innerText || "").trim();
    const a11yName = el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.getAttribute("title");
    if (!text && !a11yName && !el.querySelector("img[alt]:not([alt=''])")) {
      pushFloor("P0", "unnamed-control", "Icon-only interactive control has no accessible name", describe(el));
    }
  }

  for (const img of document.querySelectorAll("img")) {
    if (!img.hasAttribute("alt")) {
      pushFloor("P1", "missing-alt", "Image lacks alt attribute (use alt='' if decorative)", describe(img));
    }
  }

  let hasReducedMotion = false;
  let transitionAllCount = 0;
  const walkRules = (rules) => {
    for (const rule of [...rules]) {
      if (rule.type === CSSRule.MEDIA_RULE && /prefers-reduced-motion/i.test(rule.conditionText || "")) {
        hasReducedMotion = true;
      }
      if (rule.style && rule.style.transitionProperty === "all") {
        transitionAllCount++;
      }
      if (rule.cssRules && rule.cssRules.length > 0) {
        walkRules(rule.cssRules);
      }
    }
  };
  for (const sheet of [...document.styleSheets]) {
    try {
      walkRules(sheet.cssRules);
    } catch {
      // Safely ignore cross-origin stylesheets
    }
  }
  if (transitionAllCount > 0) {
    pushVisual("transition-all", `${transitionAllCount} CSS rules use 'transition: all'; declare explicit compositor properties`, `${transitionAllCount} rules`);
  }
  if (!hasReducedMotion) {
    pushFloor("P2", "missing-reduced-motion", "No @media (prefers-reduced-motion: reduce) rule found in local stylesheets", "stylesheets");
  }

  return {
    viewport: { width: window.innerWidth, height: window.innerHeight },
    visualTelemetry: {
      displayToBodyRatio: scaleRatio,
      uniqueFontFamilies: [...fontFamilies],
      cardLikeContainers: cardLikeCount,
      eyebrowLabels: eyebrowCount,
      decorativePills: pillCount,
      gradientLayers: gradientCount,
      signals: visualSignals,
    },
    silentFloor: {
      counts: {
        P0: floorFindings.filter((f) => f.severity === "P0").length,
        P1: floorFindings.filter((f) => f.severity === "P1").length,
        P2: floorFindings.filter((f) => f.severity === "P2").length,
      },
      findings: floorFindings,
    },
  };
}
