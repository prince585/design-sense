# Visual Craft, Anti-Card Composition, Typography & Materiality

Load this reference when crafting high-impact **Persuade** or **Experience** surfaces, zero-asset poster sites, bespoke textures, or non-Latin (RTL/CJK) layouts.

## 1. Anti-Card Compositional Patterns (Ready-to-Adapt CSS Grammar)

Replace uniform 3-column card grids with structural layouts derived from Swiss editorial design and contemporary studio practice:

- **Asymmetric Editorial Split (60/40 or 65/35):**
  ```css
  .editorial-split {
    display: grid;
    grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
    gap: clamp(2rem, 5vw, 5.5rem);
    align-items: end;
  }
  @media (max-width: 820px) {
    .editorial-split { grid-template-columns: 1fr; }
  }
  ```
- **Exposed Swiss Hairline Grid (Zero Shadows, Zero Nested Boxes):**
  ```css
  .hairline-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
    gap: 1px;
    background: color-mix(in oklch, var(--ink-primary) 11%, transparent);
    border-block: 1px solid color-mix(in oklch, var(--ink-primary) 11%, transparent);
  }
  .hairline-grid > * {
    background: var(--surface-0);
    padding: clamp(1.5rem, 3vw, 2.5rem);
  }
  ```
- **Marginalia Essay & Documentation Rail:**
  ```css
  .marginalia {
    display: grid;
    grid-template-columns: minmax(0, 66ch) minmax(12rem, 15rem);
    gap: clamp(2rem, 4vw, 4rem);
    align-items: start;
  }
  ```
- **Bimodal Section Rhythm:** Alternate section cadence intentionally across the scroll: full-bleed edge-to-edge hero with quiet minimal top nav; wide open editorial statement or asymmetric single-artifact showcase (`padding-block: clamp(5rem, 11vw, 9.5rem)`); dense, crisp hairline specification table or index list (`gap: 1px`, tabular numerals); committed or drenched color-field proof chapter shifting ground luminance dramatically; calm single-screen closing footer with one clear next action.

## 2. Fresh Open-Licensed Variable Typeface Pairings (Google Fonts)

Avoid Fontshare families (`Satoshi`, `Switzer`, `Clash Display`, `General Sans`, `Cabinet Grotesk`) in open-source builds because the ITF Free Font License forbids subsetting/conversion. Pair 1-2 open-licensed Google Fonts (SIL OFL / Apache 2.0) with real structural contrast:

| Visual World | Display / Structural Lead | Body / Interface Companion | Mono / Index Accent |
| :--- | :--- | :--- | :--- |
| **Architectural / Industrial Studio** | `Host Grotesk` (700, `-0.04em`, leading `0.95`) | `Host Grotesk` (400/500, uni-width stability) | `Azeret Mono` |
| **Nordic / Editorial Tech** | `Schibsted Grotesk` (800, `-0.035em`) | `Rethink Sans` (built-in tabular figures) | `Recursive` (MONO 1) |
| **Fashion / Luxury / Cultural Archive** | `Bodoni Moda` (`opsz` 72-96, tight `-0.03em`) | `Hanken Grotesk` or `Spectral` | `Azeret Mono` |
| **Craft / Food / Independent Press** | `Young Serif` or `Piazzolla` (display scale) | `Onest` or `Golos Text` | `Recursive` |
| **Swiss Poster / Brutalist / Events** | `Archivo` (variable width) or `Big Shoulders` | `Familjen Grotesk` (ink-trap clarity) | `Azeret Mono` |
| **Editorial Journalism / Long-Form** | `Besley` (Clarendon slab) or `Literata` | `Literata` or `Bitter` (`1.6` line-height) | `Azeret Mono` |
| **Playful Consumer / Creative Brand** | `Funnel Display` or `Bricolage Grotesque` | `Funnel Sans` or `Gabarito` | `Recursive` (CASL 0.6) |

## 3. Photography, Real UI Previews, Materiality & Zero-Asset Craft

- **Hero Scene Composition:** Place the decisive physical subject offset to one side, reserve calm open space on the opposite side for the headline, and let real product UI rise gently from the bottom edge when showcasing software.
- **Eliminate Hard Image Rectangles:** Match image backgrounds to `--surface-0`, or blend edges naturally using `mask-image: linear-gradient(to bottom, #000 72%, transparent)` or `radial-gradient(closest-side, #000 74%, transparent)`.
- **Real Product UI in Code (Single Proving Moment):** Build one concrete slice of the actual software (one live invoice, one diff comment, one scheduled week) using real semantic HTML/CSS and coherent data; never whole-screen shrunken screenshots, fake browser traffic-light bars, or floating annotation chips.
- **Tactile Paper & Film Grain (`feTurbulence` Zero-Network Data URI):** Breaks smooth gradient banding and gives flat color fields printed warmth. Keep subtle (`opacity: 0.035-0.055`, `pointer-events: none`) and never bake grain via image-generator prompts:
  ```css
  .surface-grain {
    position: relative;
    isolation: isolate;
  }
  .surface-grain::after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0.045;
    mix-blend-mode: overlay;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }
  ```
- **Code-Rendered Art Treatments (Use Only on One Hero Focal Element):** *Duotone Print* pairs a grayscale photograph with a `mix-blend-mode: color` accent overlay mapping shadows to deepest ink and highlights to surface/accent; *Monochrome Print Linework* draws bespoke illustrations as crisp SVG strokes with clipped hatching patterns rather than flat pastel clip art; *Domain Glyph / Halftone Canvas* pre-reads pixel brightness once on load, draws `6-10px` cells using domain-native characters or halftone circles (`r = light * cell / 2`), steps slowly (`8-12 fps`), caps `devicePixelRatio` at `2`, and pauses off-screen with `IntersectionObserver`.

## 4. Non-Latin Script Craft (RTL & CJK)

When the site runs in Arabic, Persian, Urdu, Hebrew, Korean, Japanese, or Chinese, these rules override Latin defaults:

- **RTL (`ar`, `fa`, `ur`, `he`):** Set `dir="rtl"` and `lang` on `<html>`; mirror layouts strictly with CSS logical properties (`margin-inline`, `padding-inline`, `inset-inline`, `text-align: start`). Keep Arabic `letter-spacing: 0` (tracking breaks ligatures), use `1.6-1.8` body line-height so dots and vowel marks never clip, choose one numeral set (`Intl.NumberFormat`), and align RTL table columns to the logical end (left edge). Never use faux italics in Hebrew; use gender-neutral nouns/infinitives on Hebrew buttons.
- **CJK (`ko`, `ja`, `zh-Hans`, `zh-Hant`):** Load a real script-native webfont (`Pretendard` / `Noto Sans KR`, `Noto Sans JP` / `Zen Kaku Gothic New`, `Noto Sans SC` / `Noto Sans TC`) and set exact `lang` on `<html>`. Never use italics (browsers slant glyphs awkwardly); use weight (`400 / 500 / 700`) or color. Set `line-height: 1.55-1.7`, `letter-spacing: 0` on body, `word-break: keep-all; overflow-wrap: anywhere` for Korean, and `line-break: strict` for Japanese/Chinese.
