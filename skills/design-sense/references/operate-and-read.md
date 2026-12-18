# Operate & Read Surface Playbook (Apps, Dashboards, and Documentation)

Load this reference whenever building or refactoring product UIs (**Operate**: dashboards, SaaS workspaces, admin panels, settings, editors) or information surfaces (**Read**: docs, guides, changelogs, knowledge bases).

## 1. Core Doctrine: Earned Familiarity

The failure mode of product UI is not visual quietness—it is **strangeness without purpose**: decorative display fonts inside form labels, giant fluid marketing headings inside a 260px sidebar, invented controls for standard tasks, or unmotivated card sprawl. Users visit Operate and Read surfaces repeatedly to finish jobs fast. Keep structural navigation predictable (high prototypicality, low visual complexity) and invest craft in hierarchy, density precision, state completeness, and interaction speed.

## 2. Operate Typography & Density

- **Single tuned sans-serif:** One crisp family (plus a tabular monospace for IDs, code, metrics, and diffs) carries headings, labels, tables, and body text with superior scanability.
- **Fixed `rem` scale (never fluid `clamp()`):** Use a disciplined `1.125-1.2` step ratio so sidebars, modals, and data panels maintain steady visual hierarchy across monitor sizes:
  - `meta / badge`: `0.75rem` (12px) · `label / body`: `0.875rem` (14px) · `lead / h4`: `1rem` (16px) · `h3`: `1.125rem` (18px) · `h2`: `1.375rem` (22px) · `h1`: `1.75rem` (28px).
  - *Mobile exception:* Keep text `<input>`, `<select>`, and `<textarea>` at `1rem` (`16px`) on coarse/mobile viewports to prevent iOS Safari focus zoom.
- **Weight & tone beat size jumps:** One `14px` text tier cleanly conveys three hierarchy levels using weight and contrast alone: `primary value (600, ink-primary)`, `field label (500, ink-secondary)`, `timestamp/meta (400, ink-muted)`.
- **Numeric discipline:** Apply `font-variant-numeric: tabular-nums` on every table column, KPI metric, price, counter, and progress readout so numbers align vertically and never jitter during live updates.
- **Declare exact density up front:** Commit explicitly to **Workbench** (`8-12px` control padding, `32-36px` row/button height) or **Comfort** (`12-16px` padding, `40px` height) rather than floating between brochure padding and cramped cells.

## 3. Structural Hierarchy, Elevation, and Proportions

- **One focal point per view:** Every screen has one primary job (deploy, approve, reconcile, compose). Give that primary action or data artifact unambiguous dominance; demote secondary controls to ghost or bordered treatments.
- **Spatial proportions express authority:** A `220-260px` sidebar clearly serves the main workspace; a `340-400px` panel reads as an inspect/detail peer. Keep sidebar background identical to or one subtle tonal step away from the canvas, separated by a crisp hairline border rather than heavy box shadows.
- **Physical surface rules:**
  - **Cards & panels:** Group related controls with whitespace and subtle surface shifts first; avoid "cards inside cards" (nested bordered boxes).
  - **Inputs:** Render slightly *inset* (subtly darker canvas fill or crisp border) relative to their container so they read as receiving areas.
  - **Popovers & menus:** Sit one elevation step higher than their parent surface (`surface-2` in dark mode; crisp border + soft layered shadow in light mode) and escape `overflow: hidden` containers via Popover API or fixed portals.
- **State-rich color vocabulary:** Reserve your brand accent strictly for primary actions, active navigation/selection, and focus indicators. Define explicit semantic tokens for `hover`, `active`, `focus`, `selected`, `disabled`, `loading`, `success`, `warning`, `error`, and `info`.

## 4. Complete Component & Interaction States

Never ship an interactive control with only its happy path. Every Operate workflow requires:

1. **Seven control states:** `default`, `hover` (gated to `@media (hover: hover) and (pointer: fine)`), `focus-visible`, `active`, `disabled`, `loading` (keep button label visible alongside spinner to prevent width shift), and `error`.
2. **Layout-matched skeletons:** Match loading skeleton dimensions to final content geometry to prevent Cumulative Layout Shift (CLS). Add a `150-300ms` show-delay and `300-500ms` minimum display duration so fast responses never flash.
3. **Instructive empty states:** Teach the workflow and provide the primary creation CTA (not bare *"No items yet"*).
4. **URL-synced state & deep linking:** Store active tabs, filters, sort order, and pagination in URL search parameters so refresh, sharing, and Back/Forward navigation preserve exact user context.
5. **Inline before modals:** Exhaust inline editing, expandable rows, and side drawers before reaching for interrupting modal dialogs. Require confirmation or Undo for destructive actions.
6. **Stress-test data resilience:** Verify layouts against zero rows, 1 row (fix `"1 items"` pluralization), 100+ rows, 60-character unbroken strings, and narrow `390px` screens.

## 5. Read Surface Essentials (Docs & Long-Form)

- Lock prose column width to **`62-72ch`** (`max-width: 68ch`), with generous vertical rhythm (`1.55-1.65` body line-height, `1.5em+` margin before headings, tighter gap between heading and its opening paragraph).
- Provide persistent, scannable left navigation + right "On this page" anchor table of contents on desktop, collapsing cleanly into a single sticky header trigger on mobile.
- Give code blocks clear horizontal scroll (never clipping lines), a single accessible copy button with confirmed feedback (*"Copied"*), and `translate="no"` on code tokens and CLI commands.
