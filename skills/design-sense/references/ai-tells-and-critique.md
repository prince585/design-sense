# 2026 AI Tells Calibration & Bounded Two-Stage Critique Protocol

Load this reference when auditing, critiquing, "unslopping," or finalizing any interface.

## 1. Paired Calibration: Avoid Defaults -> Choose Intentionally Instead

Every pattern below is valid *if explicitly requested by the brief or anchored in the brand's real identity*. Never default to them when a design axis is open—always choose the positive subject-driven alternative instead.

| Category | Generic AI Default to Avoid | Intentional Craft Replacement (Choose Instead) |
| :--- | :--- | :--- |
| **Palette** | Purple-to-indigo gradient hero/CTA (`#6366f1` / `bg-indigo-500`), warm cream `#F4F1EA` + terracotta `#D97757`, or pure `#000000` + neon acid-green glow. | Derive one domain-true OKLCH hue from the subject's materials, light, or vernacular; pair with tinted neutrals and verify WCAG + APCA contrast. |
| **Typography** | Defaulting blindly to `Inter` / `Roboto` / `Space Grotesk` at uniform 400/600 weights; italicizing or recoloring one lone word in every headline; ALL-CAPS eyebrows above every heading. | Pick 1-2 SIL OFL typefaces suited to the domain; create real contrast via scale, weight extremes, measure (`45-75ch`), and optical tracking—not single-word gimmicks. |
| **Layout** | Centered badge + headline + two buttons hero followed by three identical rounded icon cards (`border-radius: 0.625rem`, soft gray shadow) and uniform section padding everywhere. | Shape sections around the actual content: asymmetric splits, full-bleed artifacts, dense spec tables paired next to airy statements, and purposeful density shifts. |
| **Template Chrome** | Fake step numbers (`01 / 02 / 03`) on non-sequential items, middle-dot meta chains (`A · B · C`), `WORD — fragment` labels, `->` glued to every button, status-chip soup, cards nested inside cards. | Use numbering only for true sequences; encode hierarchy via whitespace, alignment, and type weight rather than decorative borders, pills, and arrows. |
| **Imagery & Icons** | Emojis replacing UI icons, blurred gradient background blobs, generic stock laptops, mismatched icon stroke weights. | Use real/domain-accurate photography, actual product UI previews, structured data visuals, or one consistent icon library at uniform stroke weight. |
| **Motion** | Scroll-triggered fade-and-slide-up on every single section; `transition: all 300ms`; hover lift on every static card. | Limit non-interactive motion to one orchestrated hero moment (Persuade/Experience) or zero decorative motion (Operate/Read); use snappy `150-220ms` `ease-out` transitions. |
| **Copy** | *"Elevate your workflow"*, *"Scale without limits"*, *"Seamless, robust platform"*, vague *"Get started"* / *"Submit"* buttons, apologetic errors. | Write plain, concrete, verifiable claims and specific active-verb CTAs (*"Create project"*, *"Export CSV"*) grounded in the user's real vocabulary. |

## 2. The Four Pre-Flight Craft Tests

Run these four checks before presenting any finished UI:

1. **Swap Test:** Imagine swapping the typeface for a generic sans and flattening the palette. Does the page still have structural personality from its layout, proportions, and content rhythm? If not, the design relies on surface paint.
2. **Squint Test:** Mentally blur the screen. Does exactly one primary focal point lead each viewport, with clear grouping and calm balance? If everything screams equally, demote secondary elements.
3. **Signature Test:** Can you point to the one deliberate visual or interaction signature unique to this product—and verify that surrounding chrome stays quiet so it shines?
4. **Token Test:** Read your CSS custom properties aloud. Do they reflect clear semantic roles and the product's visual system rather than ad-hoc hex values scattered across classes?

## 3. Bounded Two-Stage Critique & 12-Area Scoring Rubric

When running a visual review, audit, or QA pass, separate **Visual Critique** from **Code Patching** and cap execution to **one batched inspection -> one surgical fix pass -> at most one confirming pass**:

- **Stage A — Visual Critic (Rendered View First):** Inspect mobile (`390x844`) and desktop (`1440x900`) screenshots plus `scripts/audit.mjs` output as an impatient first-time visitor. Diagnose user-visible defects across these 12 areas (score 1-5 internally; fix anything scoring `< 4` or rated P0/P1):
  1. *50 ms First Impression & Clarity* (offer/task obvious immediately, low clutter)
  2. *Brief & Domain Authenticity* (feels built for this specific subject, not a template)
  3. *Visual Hierarchy & Focal Point* (clear leader per viewport; passes Squint Test)
  4. *Typography & Measure* (scale contrast, `45-75ch` prose, optical tracking, zero orphans/clipping)
  5. *Color, Polarity & Contrast* (WCAG 2.2 AA + APCA-W3 verified; dark mode anti-halation)
  6. *Layout Rhythm & Alignment* (varied section density, intentional grid alignment, zero horizontal overflow)
  7. *Component States & Forms* (real labels, `>=16px` mobile inputs, `24px`/`44px` targets, 7 states complete)
  8. *Motion & Interaction Polish* (`<=300ms`, strong `ease-out`, hover guards, `prefers-reduced-motion`)
  9. *Copy Clarity & Voice* (plain active verbs, zero slop buzzwords, helpful empty/error states)
  10. *Accessibility & Semantics* (landmarks, heading order, `:focus-visible`, keyboard operability)
  11. *CSS Architecture & Performance* (tokenized variables, flat specificity, no CLS, lean media)
  12. *Restraint* (Chanel check: zero gratuitous dividers, pills, glows, or nested boxes)
- **Stage B — Code Critic (Surgical Patching Only):** Map each diagnosed P0/P1/P2 issue to targeted CSS/HTML edits. Preserve every passing section intact—never rewrite the entire file from scratch during QA.

## 4. Required Review Output Format (For Audit / Critique Requests)

When reviewing existing user UI code without rewriting it blindly, group findings by severity (**P0 Critical Accessibility/Broken**, **P1 High Contrast/Hierarchy**, **P2 Polish/Structure**, **P3 Minor**) and present concrete code fixes in a strict Markdown table:

| Priority & Location | Before | After | Why |
| :--- | :--- | :--- | :--- |
| P0 · `LoginForm.tsx:42` | `<input placeholder="Email" />` | `<label htmlFor="email">Work email</label><input id="email" type="email" autocomplete="email" />` | Placeholders vanish on input and fail accessible labeling (WCAG 1.3.1 / 3.3.2). |
