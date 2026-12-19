# Motion Choreography, Surface-Mode Craft & Earned Delight

Load this reference when crafting expressive page motion, refining **Operate** dashboards or **Read** documentation, or designing interactive component states.

## 1. Dual Motion Grammar (Calibrated by Surface Mode)

Never mix bouncy springs, random easing curves, or slow theatrical transitions into high-frequency workspaces, and never leave a flagship Persuade/Experience story feeling stiff. Commit to **one primary easing curve** matched to the surface:

| Surface Mode | Motion Personality | Primary Curve & Timing Tokens | What Animates |
| :--- | :--- | :--- | :--- |
| **Persuade / Experience** | Weighted editorial presence: deliberate, physical, zero bounce | `--ease-editorial: cubic-bezier(0.76, 0, 0.24, 1)` (transitions)<br>`--ease-reveal: cubic-bezier(0.16, 1, 0.3, 1)` (entrances)<br>Micro hover `180-240ms`; reveals `600-850ms`; stagger `40-70ms`; scroll trigger at `85%` viewport | **One** orchestrated hero entrance plus at most 1-2 intentional scroll or media moments (e.g., `clip-path` image unveil or CSS `animation-timeline: view()`). Mobile drops heavy motion to crisp opacity fades. |
| **Operate / Read** | Instant responsiveness: tool disappears into flow | `--ease-ui: cubic-bezier(0.23, 1, 0.32, 1)` (enter/exit)<br>`--ease-move: cubic-bezier(0.77, 0, 0.175, 1)` (on-screen morph)<br>`--ease-sheet: cubic-bezier(0.32, 0.72, 0, 1)` (drawers)<br>**Hard cap `<= 250ms`** (drawers `<= 300ms`) | Zero page-load choreography. Zero animation on 100+/day keyboard actions (command palettes, list arrowing, rapid tabs). Motion conveys state change or spatial continuity only. |

## 2. High-Craft Interaction Mechanics

- **Compositor properties only:** Animate `transform`, `opacity`, and `clip-path` exclusively. Never use `transition: all`, and never animate `width`, `height`, `top`, `left`, or multi-layer `box-shadow`.
- **Physical entrances & origins:** Start popovers/menus at `opacity: 0; transform: scale(0.96)` (never `scale(0)`) anchored to their trigger (`transform-origin` toward the button; centered modals stay `center`). Use `@starting-style` + `transition-behavior: allow-discrete` for native `<dialog>` and `[popover]` entrances.
- **Tactile press & pointer guard:** Apply `transform: scale(0.97)` on button `:active` (`140ms ease-out`). Gate pointer hover effects inside `@media (hover: hover) and (pointer: fine)` so touch screens never suffer sticky hovers.
- **Interruptibility over keyframes:** Prefer CSS transitions or critically damped springs over `@keyframes` on user-triggered controls so rapid toggling reverses smoothly mid-flight. Never use `ease-in` on UI transitions (feels sluggish).
- **Instant peer tooltips:** Delay the first tooltip (`~350ms`) to prevent accidental firing, then drop delay to `0ms` while moving across adjacent toolbar items.
- **Mandatory reduced motion:** Every animated stylesheet includes `@media (prefers-reduced-motion: reduce)` converting spatial motion to instant transitions or `<= 120ms` opacity fades and disabling scroll-driven or looping motion.

## 3. Operate & Read Surface Craft (Dashboards, Apps, Docs)

Product UI fails through **strangeness without purpose**: display serifs on table labels, fluid `clamp()` headings shrinking awkwardly inside sidebars, or invented form widgets.

- **Fixed `rem` Type Scale (Operate):** Use a tight `1.15-1.2` scale (`meta 12px`, `body/label 14px`, `h4 16px`, `h3 18px`, `h2 22px`, `h1 28px`, keeping mobile text inputs `>= 16px` to block iOS focus zoom). Convey 3 hierarchy tiers within `14px` using weight and ink contrast (`600 primary` / `500 secondary` / `400 muted`). Apply `font-variant-numeric: tabular-nums` on every metric, price, and table column.
- **Spatial Authority & Surface Physics:** Commit explicitly to **Workbench** (`8-12px` control padding, `32-36px` rows) or **Comfort** (`12-16px` padding, `40px` rows). Keep sidebars (`220-260px`) flush with the canvas separated by a subtle hairline; render inputs subtly *inset* (slightly darker/bordered); elevate popovers one tier above their parent and escape `overflow: hidden` via Popover API, `<dialog>`, or fixed portals with `overscroll-behavior: contain`.
- **Complete Interactive States:** Ship all 7 control states (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading` keeping label visible to prevent width shift, `error`), layout-matched skeletons (`150-300ms` delay, `300-500ms` min display), URL-synced filters/tabs, inline editing before modals, and instructive empty states.
- **Read Surfaces (Docs & Essays):** Cap prose width at `62-72ch` (`max-width: 68ch`), `line-height: 1.55-1.65`, clean scrollable code blocks with accessible copy feedback, and `translate="no"` on code tokens and brand names.

## 4. Earned Delight (Personality Without Clutter)

Delight is product character revealed through a humane, useful detail, never generic confetti or unskippable flourishes. Focus personality on first use, real milestones, informative waiting, empathetic error recovery (never joke about lost work or money), or subtle tactile feedback that still feels right on the 100th use. A neighboring product should not be able to copy the detail unchanged, and the primary action must remain equally fast with motion reduced or audio muted.
