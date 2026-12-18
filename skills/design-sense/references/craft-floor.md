# Universal Craft Floor

Read this file immediately before any UI code edit, including narrow refinements. Every interface shipped under Design Sense must clear this baseline silently without calling attention to it.

## 1. Accessibility & Perceptual Contrast (WCAG 2.2 AA + APCA-W3)

| Requirement | Normative Threshold | Verification & Implementation Rule |
| :--- | :--- | :--- |
| **Normal text contrast** (SC 1.4.3 + APCA) | WCAG >= 4.5:1 (never round 4.49:1) **AND** APCA |Lc| >= 75 body (>= 90 preferred) | Run `scripts/contrast.mjs`. Check light and dark modes independently; dark secondary text needs `L >= 0.85` on `L ~ 0.15` to clear APCA `Lc -75`. |
| **Large / fluent text** (>=24px or >=18.67px bold) | WCAG >= 3.0:1 **AND** APCA |Lc| >= 60 (>= 45 display >=42px) | Never drop readable labels, timestamps, or helper hints below `4.5:1` / `|Lc| 60`. |
| **UI controls, borders, icons, focus rings** (SC 1.4.11) | WCAG >= 3.0:1 against adjacent surface | Never convey state (error, success, selected) by color alone—pair with text or icon cues. |
| **Text resize & spacing** (SC 1.4.4 & 1.4.12) | Survives 200% zoom and `lh 1.5x`, `para 2x`, `letter 0.12em`, `word 0.16em` | Use `rem` for font sizes, unitless `line-height`, `em` for `letter-spacing`, and never lock text inside fixed `px` heights with `overflow: hidden`. |
| **Focus visibility** (SC 2.4.11 & 2.4.13 target) | Visible >= 2px focus ring, >= 3:1 contrast, never obscured by sticky headers | Use `:focus-visible` (never strip `outline: none` without a replacement). Add `scroll-margin-top` to anchored headings and targets. |
| **Pointer & touch targets** (SC 2.5.8) | Minimum `24x24 CSS px` desktop; `44x44 CSS px` mobile/coarse pointer | Expand hit area via padding or pseudo-element when visual icons are smaller; add `touch-action: manipulation` on controls. |
| **Semantic HTML & landmarks** | One `<main>`, logical `<h1>`-`<h6>` (no skipped levels), functional skip link | Use `<a href>` for navigation and `<button type="button">` for actions. Never attach click handlers to `<div>` or `<span>` for navigation. |

## 2. Forms & Input Craft

- **Real labels everywhere:** Pair every `<input>`, `<select>`, and `<textarea>` with a visible `<label for="...">`. Placeholders disappear on typing and never substitute for labels.
- **Prevent iOS auto-zoom:** Keep text-entry form control `font-size` at `>= 16px` (`1rem`) on mobile viewports.
- **Forgiving validation:** Never block character entry or disable paste (breaks password managers and 2FA codes). Never pre-disable submit buttons on incomplete forms—validate on `blur`/`change` or submit, clear errors live on `input`, place errors beside the field, and focus the first invalid field on failed submit.
- **Keyboard & browser ergonomics:** Configure exact `type`, `inputmode`, `autocomplete`, and `name` attributes. Set `spellcheck="false"` on emails, usernames, and API keys. Keep `Enter` submitting single-line forms and `Cmd/Ctrl + Enter` submitting `<textarea>` forms. Set explicit `background-color` and `color` on native `<select>` elements so Windows dark mode renders legible options.
- **No dead zones:** Wrap checkbox/radio controls and their labels into one shared clickable hit target.

## 3. Responsive Layout & Overflow Resilience

- **Test 320px to 1440px+:** Guarantee zero unintentional horizontal scroll (`documentElement.scrollWidth <= window.innerWidth`) across narrow mobile (`320px`/`390px`), tablet, laptop, and ultrawide viewports.
- **Protect user-generated content:** Apply `min-width: 0` on flex/grid children containing text, `overflow-wrap: break-word` for long URLs/tokens, `text-wrap: balance` on headings, and `text-wrap: pretty` on body copy as progressive enhancements (layouts must still read cleanly with natural wrapping).
- **Overlays escape clipping:** Render popovers, tooltips, and menus using the native Popover API, `<dialog>`, or `position: fixed` portals so `overflow: hidden` ancestors never clip them. Set `overscroll-behavior: contain` inside scrollable drawers and modals.
- **Concentric radii:** Ensure inner corner radii obey `inner-radius = max(0, outer-radius - padding)` (always `child radius <= parent radius`).
- **Prevent image CLS:** Always declare explicit `width`/`height` or `aspect-ratio` on media; lazy-load below-the-fold images while keeping the hero LCP asset eager.

## 4. Modern CSS Baseline Safety (2026 Platform Matrix)

- **Safe everywhere (Baseline Widely Available):** `@layer`, `:has()`, `subgrid`, CSS nesting (`&`), `oklch()`, `color-mix()`, `@container` size queries, Popover API, `text-wrap` (treat `pretty` as enhancement), `light-dark()`, `linear()` easing, `cap` unit, `inert`.
- **Safe with progressive enhancement (Baseline Newly Available):** `@starting-style` + `transition-behavior: allow-discrete`, `field-sizing: content`, `animation-timeline` (scroll-driven), CSS Anchor Positioning. Ensure the interface remains fully legible and usable if enhancement styles do not apply.
- **Do not rely on without fallback (Limited Availability):** `interpolate-size: allow-keywords` and `calc-size()` lack universal browser support—use CSS Grid `0fr -> 1fr` row transitions or JS height measurement for collapsible panels.

## 5. UX Microcopy & Interface Writing

- **User mental model first:** Name controls by user intent, not backend architecture (*"Notification preferences"*, not *"Webhook config"*).
- **Specific active verbs:** Every CTA names the exact outcome (*"Save invoice"*, *"Publish post"*, *"Download CSV"*—never generic *"Submit"*, *"Click here"*, or *"Get started"*). Keep vocabulary consistent across triggers and confirmations (*"Publish"* button -> *"Published"* toast).
- **Typographic punctuation:** Use real typographic ellipsis (`…`) for menu items opening follow-ups (*"Rename…"*) and active states (*"Saving…"*), curly quotes in prose, non-breaking spaces between numbers and units (`10&nbsp;MB`), and `font-variant-numeric: tabular-nums` on every counter, price, or metric column.
- **Constructive errors and empty states:** Errors explain *what happened* and *how to fix it* without apologizing (*"Card declined by issuer. Try another card or contact your bank."*). Empty states invite the single clearest first action rather than saying *"No data found."*
