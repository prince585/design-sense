# Motion Choreography & Interaction Craft

Load this reference when adding transitions, micro-interactions, drawers, popovers, or hero reveals. Motion must clarify state, spatial continuity, or feedback—never decorate static content or slow down repeat users.

## 1. The Four-Question Animation Decision Framework

Answer these four questions in order before writing a single transition or keyframe:

1. **Frequency — Should this animate at all?**
   - **100+ times/day** (keyboard shortcuts, command palettes, list focus movement, rapid tab switching): **Zero animation.** Instant response is craft.
   - **Tens of times/day** (table hover, dropdown open, filter toggle): Keep ultra-snappy (`100-180ms`) or omit entirely.
   - **Occasional** (modals, drawers, toasts, accordions): Purposeful `180-300ms` transition.
   - **Rare / first-impression** (Persuade/Experience hero entrance, onboarding milestone): **One** orchestrated moment per view; never scatter fade-and-slide-up reveals on every scroll section.
2. **Purpose — What job does it perform?**
   - Valid jobs: spatial continuity (drawer slides from the edge it docks to), tactile press feedback, state morphing, preventing jarring pop-in.
   - Invalid job: *"making the page feel alive"* on an Operate dashboard or repeating scroll-in animations on every card.
3. **Easing — Which physical curve fits?**
   - **Entering / exiting / UI feedback (default):** Strong `ease-out` -> `cubic-bezier(0.23, 1, 0.32, 1)` (starts immediately, decelerates smoothly—feels snappy).
   - **Moving or morphing on screen:** Strong `ease-in-out` -> `cubic-bezier(0.77, 0, 0.175, 1)`.
   - **Drawers / bottom sheets (iOS-like):** `cubic-bezier(0.32, 0.72, 0, 1)`.
   - **Opacity / subtle color shifts:** `ease`.
   - **Constant progress / marquee:** `linear`.
   - **Avoid `ease-in` on UI controls:** It delays initial motion and makes interfaces feel sluggish.
4. **Duration — How fast should it finish?**
   - Button press / tactile tap: `100-150ms`
   - Tooltips & small popovers: `125-180ms`
   - Dropdowns, selects, menus: `150-220ms`
   - Modals, drawers, sheets: `200-300ms`
   - **Hard UI ceiling:** Keep interactive UI transitions **`<= 300ms`**.

## 2. High-Craft Micro-Interaction Mechanics

- **Specify exact compositor properties:** Animate `transform`, `opacity`, and `clip-path` only. Never write `transition: all` (triggers layout recalculation and unintended animation glitches) and avoid animating `width`, `height`, `top`, `left`, or multi-layer `box-shadow`.
- **Natural scale entrances:** Animate popovers and dialogs from `opacity: 0; transform: scale(0.96)` (never `scale(0)`—physical objects do not materialize from zero volume).
- **Trigger-anchored origin:** Set `transform-origin` on dropdowns and popovers toward their trigger button (centered modals stay `transform-origin: center`).
- **Tactile button press:** Apply subtle `transform: scale(0.97)` on `:active` (`140ms ease-out`) for physical responsiveness.
- **Hover device guard:** Wrap pointer-only hover lifts/reveals inside `@media (hover: hover) and (pointer: fine)` so touch devices never suffer sticky hover states.
- **Interruptibility first:** Prefer CSS transitions or physics springs over CSS `@keyframes` for user-triggered elements so rapid open/close toggles reverse smoothly mid-flight instead of snapping back to frame zero.
- **Instant peer tooltips:** Delay the *first* tooltip (`~300-400ms`) to avoid accidental hovers, then drop delay to `0ms` while moving across sibling toolbar buttons.
- **Modern CSS entry transitions:** Use Baseline `@starting-style` with `transition-behavior: allow-discrete` to animate native `<dialog>` and `[popover]` entrances cleanly in CSS without JavaScript mount hacks.
- **Spring physics (when using Motion / Framer Motion):** Reserve springs for drag momentum and interruptible gestures; use subtle bounce (`0.1-0.25`) or critically damped settings (`duration: 0.45, bounce: 0.15`), and apply boundary damping plus pointer capture on draggable drawers.

## 3. Accessibility & Performance Guardrails

- **Mandatory `prefers-reduced-motion`:** Always include a `@media (prefers-reduced-motion: reduce)` rule that replaces spatial translation/scale motion with instant state switches or gentle `<150ms` opacity crossfades, and disables autoplaying/scroll-driven motion.
- **Keep SVG transforms cross-browser safe:** Animate `<g>` wrappers with `transform-box: fill-box; transform-origin: center;`.
- **Avoid text jitter:** Animate outer container wrappers rather than raw text nodes when scaling so subpixel anti-aliasing stays crisp.
