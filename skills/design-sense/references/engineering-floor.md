# Silent Engineering Floor, Colorimetry, Baseline 2026 CSS & DESIGN.md

Load this reference when locking fluid type math, dark-mode ergonomics, accessible form controls, Baseline 2026 CSS browser compatibility, or persisting a project's `DESIGN.md` contract. These standards operate quietly beneath the art direction; never let them override visual originality.

## 1. Hue-Universal Procedural OKLCH + Dual Contrast Math

All contrast checks verify **both** legal WCAG 2.2 AA (`>=4.5:1` body, `>=3:1` large text >=24px or >=18.67px bold, `>=3:1` UI/focus borders; never round `4.49:1`) and polarity-aware **APCA-W3 (`0.0.98G-4g`)** (`|Lc| >= 75` body, `>= 90` preferred, `>= 60` fluent/UI, `>= 45` display >=42px):

- **Light Ground (`L 0.96-0.99`, `C <= 0.010`):** Primary `L <= 0.20` (`WCAG >= 17.2:1`, `APCA >= 99`), Secondary `L <= 0.42` (`>= 7.7:1`, `>= 83`), Muted `L <= 0.50` (`>= 5.5:1`, `>= 74`).
- **Dark Ground (`L 0.145-0.165`, `C <= 0.014`):** Primary `L >= 0.93` (`WCAG >= 16.0:1`, `APCA >= 93`), Secondary `L >= 0.855` (`>= 12.4:1`, `>= 77`), Muted `L >= 0.775` (`>= 9.5:1`, `>= 62`). *Critical:* Never use `L ~ 0.74` for dark secondary text; it passes WCAG (`8.6:1`) while failing APCA (`Lc -57`).
- **Deep Drenched Canvas (`L 0.26-0.30`, high sRGB-safe chroma):** Light ink `L >= 0.955` (`WCAG >= 12.5:1`, `APCA >= 94`).
- **Bright Drenched Poster (`L 0.82-0.86`, high sRGB-safe chroma):** Deep ink `L <= 0.17` (`WCAG >= 11.1:1`, `APCA >= 72`).
- **Wide-Gamut P3 Safety:** Keep default tokens inside sRGB; layer vivid Display-P3 overrides inside `@media (color-gamut: p3)` so non-P3 screens never experience erratic gamut clipping.
- **Dark-Mode Ergonomics:** Avoid pure `#000000` / `#FFFFFF` (optical halation for astigmatic readers + OLED smearing). Signal depth via tonal elevation (`+0.04 L` per layer) + translucent hairline borders (`oklch(1 0 0 / 0.09)`), add `+0.015em` tracking (or `GRAD -20` if supported), dim glaring white product images gently (`filter: brightness(0.9)`), declare `color-scheme: light dark` on `:root`, and run a tiny synchronous `<head>` theme-init script to prevent white flash.
- **Light-Mode Physical Shadows:** Match shadow hue to the parent ground via an inherited `--shadow-lch` channel token, share one light angle (`Y = 2 * X`), stack 3-4 soft layers (`0.05-0.07` alpha), and pair with a crisp translucent border.

## 2. Verified Zoom-Safe Expressive Fluid Type Scale (320px -> 1440px)

Every step uses `rem + vw` inside `clamp()` (never bare `vw`, which breaks browser zoom) and stays strictly inside `max/min <= 2.22x` (below the `2.5x` WCAG 1.4.4 resize ceiling), delivering up to `6.67x` desktop poster tension safely:

```css
:root {
  --text-meta:    clamp(0.812rem, 0.7946rem + 0.0893vw, 0.875rem); /* 13px -> 14px  (1.08x) */
  --text-body:    clamp(1.000rem, 0.9643rem + 0.1786vw, 1.125rem); /* 16px -> 18px  (1.12x) */
  --text-lead:    clamp(1.188rem, 1.0982rem + 0.4464vw, 1.500rem); /* 19px -> 24px  (1.26x) */
  --text-h3:      clamp(1.375rem, 1.1964rem + 0.8929vw, 2.000rem); /* 22px -> 32px  (1.45x) */
  --text-h2:      clamp(1.750rem, 1.3929rem + 1.7857vw, 3.000rem); /* 28px -> 48px  (1.71x) */
  --text-h1:      clamp(2.375rem, 1.7679rem + 3.0357vw, 4.500rem); /* 38px -> 72px  (1.89x) */
  --text-display: clamp(2.875rem, 1.9821rem + 4.4643vw, 6.000rem); /* 46px -> 96px  (2.09x) */
  --text-poster:  clamp(3.375rem, 2.1964rem + 5.8929vw, 7.500rem); /* 54px -> 120px (2.22x) */
}
```

Use unitless `line-height`, `em` `letter-spacing`, never fix text container heights with `overflow: hidden` (WCAG 1.4.12), and avoid `-webkit-font-smoothing: antialiased` on thin small body text.

## 3. Baseline 2026 CSS Platform Matrix & Accessibility Mechanics

- **Baseline Widely Available (Safe Everywhere):** `@layer`, `:has()`, `subgrid`, CSS nesting (`&`), `oklch()`, `color-mix()`, `@container`, Popover API, `text-wrap` (`balance` on headings; `pretty` as enhancement), `light-dark()`, `linear()` easing, `cap`, `inert`.
- **Baseline Newly Available (Use as Progressive Enhancement):** `@starting-style` + `transition-behavior: allow-discrete`, `field-sizing: content` (Jun 2026), `animation-timeline` (Oct 2026), CSS Anchor Positioning (Dec 2026).
- **Limited Availability (Provide Fallback):** Do not rely solely on `interpolate-size: allow-keywords` or `calc-size()`; use CSS Grid `0fr -> 1fr` transitions for collapsible panels.
- **Silent Interaction Floor:** One `<main>`, logical `<h1>`-`<h6>`, skip link, `<a href>` for links and `<button type="button">` for actions, visible `:focus-visible` (`>=2px`, `>=3:1` contrast, `scroll-margin-top` under sticky bars), `>=24x24px` desktop / `>=44x44px` mobile hit targets (`touch-action: manipulation`), `min-width: 0` on flex/grid text children, explicit media dimensions (zero CLS), and concentric radii (`child <= parent - padding`).
- **Accessible Forms:** Visible `<label for>` on every field (never placeholder-only), `>=16px` mobile text inputs (prevents iOS auto-zoom), never disable paste or pre-disable submit, focus first invalid field on failed submit, set `autocomplete`/`inputmode`/`spellcheck="false"` appropriately, and set explicit `background-color` + `color` on native `<select>` for Windows dark mode.

## 4. Optional Persistent Contract (`DESIGN.md` - Google Labs Open Spec)

For multi-page projects or new visual systems, persist tokens and creative rationale in a project-root `DESIGN.md` using canonical section order (`Overview`, `Colors`, `Typography`, `Layout`, `Elevation & Depth`, `Shapes`, `Motion & Micro-interaction`, `Voice & Content Strategy`, `Components`, `Do's and Don'ts`) with YAML frontmatter tokens (`version: "alpha"`, `name`, `colors`, `typography`, `rounded`, `spacing`, `motion`, `components`). Validate or export cleanly when Node is available:
- Lint tokens & contrast: `npx @google/design.md lint DESIGN.md` (Windows PowerShell: `npx -p @google/design.md designmd lint DESIGN.md`)
- Export Tailwind v4 `@theme`: `npx @google/design.md export --format css-tailwind DESIGN.md > theme.css`
- Export W3C DTCG JSON: `npx @google/design.md export --format dtcg DESIGN.md > tokens.json`
