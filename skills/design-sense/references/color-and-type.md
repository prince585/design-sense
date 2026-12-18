# Color Systems, Typography Scales, and Physical Shadows

Load this reference when creating a new visual world, building a token system, choosing typefaces, or designing light/dark themes.

## 1. OKLCH Color Architecture Rules

Define every palette in perceptual `oklch(L C H)` space so lightness and contrast stay predictable across hue shifts:

- **Tint neutrals intentionally:** Give canvas and ink tokens a subtle chroma (`C = 0.002-0.016`) harmonized to your brand hue instead of sterile pure gray (`#808080`), while keeping base tokens strictly inside the sRGB gamut.
- **60 / 30 / 10 restraint:** Allocate ~60% of visual area to dominant neutral surfaces (`surface-0`, `surface-1`), ~30% to ink hierarchy and structural chrome, and <=10% to a single committed accent hue reserved for primary actions, active states, and focal punctuation.
- **Wide-gamut P3 guard:** Define sRGB-safe values as defaults; layer vivid P3 overrides strictly inside `@media (color-gamut: p3)` to avoid inconsistent browser gamut clipping.
- **Relative state derivation:** Use CSS Color 5 relative syntax for interactive states: `oklch(from var(--accent) calc(l - 0.06) c h)` (light hover) or `calc(l + 0.06)` (dark hover), verifying that contrast stays above threshold.
- **Dark mode is a separate visual system, never an inversion:**
  - Anchor dark canvases at `L = 0.145-0.160` (never pure `#000000`, which triggers optical halation for users with astigmatism and OLED smearing).
  - Cap primary ink at `L = 0.930-0.935` (never `#FFFFFF`), and raise dark secondary/muted inks to `L >= 0.850` / `L >= 0.770` so they clear APCA-W3 `|Lc| >= 75` / `>= 60`.
  - Replace dark drop shadows with **tonal surface elevation** (`+0.04` lightness per tier) and translucent hairline borders (`oklch(1 0 0 / 0.09)`).
  - Compensate dark-mode irradiation with `+0.015em` letter-spacing (or `font-variation-settings: "GRAD" -20` when supported).
  - Declare `color-scheme: light dark` on `:root` and inline a tiny synchronous theme-init script in `<head>` to eliminate pre-hydration white flash.

## 2. Seven Verified OKLCH Starting Palettes (100% sRGB + WCAG 2.2 + APCA-W3)

Use these mathematically verified baselines as structural calibration—then adapt hue (`H`) to the client's physical subject matter and verify your final tokens with `scripts/contrast.mjs`. Never copy a palette blindly across unrelated industries.

| Palette Archetype | `surface-0` / `surface-1` | `ink-primary` / `ink-secondary` / `ink-muted` | `accent` / `accent-ink` | Verified Contrast Floor (Primary / Secondary / Accent) |
| :--- | :--- | :--- | :--- | :--- |
| **1. Technical SaaS (Light, H=255)** | `oklch(0.985 0.004 255)` `#f8fafd` / `oklch(0.958 0.006 255)` `#eef1f5` | `oklch(0.195 0.015 255)` `#10151c` / `oklch(0.425 0.015 255)` `#494f57` / `oklch(0.510 0.012 255)` `#62676d` | `oklch(0.495 0.145 255)` `#1a61b2` / `oklch(0.985 0.004 255)` `#f8fafd` | WCAG `17.5:1` / `7.9:1` / `5.9:1`; APCA `Lc 102` / `86` / `77` |
| **2. Technical SaaS (Dark, H=255)** | `oklch(0.155 0.010 255)` `#090c10` / `oklch(0.195 0.012 255)` `#11151a` | `oklch(0.935 0.006 255)` `#e7eaed` / `oklch(0.850 0.010 255)` `#c9ced4` / `oklch(0.770 0.012 255)` `#afb5bc` | `oklch(0.765 0.115 250)` `#78b8f9` / `oklch(0.145 0.012 255)` `#070a0f` | WCAG `16.2:1` / `12.4:1` / `9.3:1`; APCA `Lc -94` / `-76` / `-61` |
| **3. Swiss FinTech (Light, H=235)** | `oklch(0.990 0.002 235)` `#fafcfd` / `oklch(0.955 0.005 235)` `#edf1f3` | `oklch(0.160 0.010 235)` `#090e11` / `oklch(0.420 0.012 235)` `#474e53` / `oklch(0.505 0.010 235)` `#5f666a` | `oklch(0.440 0.095 240)` `#0e5881` / `oklch(0.990 0.002 235)` `#fafcfd` | WCAG `18.9:1` / `8.2:1` / `7.5:1`; APCA `Lc 104` / `87` / `84` |
| **4. Warm Print / Editorial (Light, H=85+255)** | `oklch(0.975 0.008 85)` `#f9f6f1` / `oklch(0.942 0.012 85)` `#efebe3` | `oklch(0.200 0.012 75)` `#191510` / `oklch(0.430 0.012 75)` `#544f49` / `oklch(0.510 0.010 75)` `#696560` | `oklch(0.440 0.130 255)` `#135298` / `oklch(0.985 0.005 85)` `#fcfaf6` | WCAG `16.9:1` / `7.6:1` / `7.3:1`; APCA `Lc 100` / `83` / `82` |
| **5. Civic / Botanical / Health (Light, H=175)** | `oklch(0.985 0.005 175)` `#f7fbfa` / `oklch(0.952 0.009 175)` `#e9f1ef` | `oklch(0.200 0.016 175)` `#0e1816` / `oklch(0.425 0.016 175)` `#46514e` / `oklch(0.505 0.014 175)` `#5d6764` | `oklch(0.455 0.080 175)` `#126554` / `oklch(0.985 0.005 175)` `#f7fbfa` | WCAG `17.3:1` / `7.9:1` / `6.7:1`; APCA `Lc 102` / `86` / `81` |
| **6. Dark Studio / Pro Tool (Dark, H=275)** | `oklch(0.150 0.006 275)` `#0a0b0e` / `oklch(0.190 0.008 275)` `#131417` | `oklch(0.930 0.004 275)` `#e7e8ea` / `oklch(0.850 0.008 275)` `#cccdd3` / `oklch(0.770 0.008 275)` `#b2b4b9` | `oklch(0.785 0.135 165)` `#52d4a3` / `oklch(0.145 0.010 165)` `#070b09` | WCAG `16.0:1` / `12.4:1` / `10.6:1`; APCA `Lc -93` / `-76` / `-68` |
| **7. Expressive Poster / Culture (Light, H=60+32)** | `oklch(0.988 0.004 60)` `#fdfaf8` / `oklch(0.950 0.008 60)` `#f3ede9` | `oklch(0.165 0.008 60)` `#110e0b` / `oklch(0.415 0.010 60)` `#504b46` / `oklch(0.500 0.008 60)` `#67625f` | `oklch(0.515 0.185 32)` `#ba280f` / `oklch(0.990 0.004 60)` `#fefbf9` | WCAG `18.6:1` / `8.4:1` / `6.0:1`; APCA `Lc 103` / `87` / `77` |

Semantic status pair defaults (sRGB + WCAG verified):
- **Light:** `--danger: oklch(0.510 0.180 25)` (`#b7262b`), `--success: oklch(0.490 0.115 155)` (`#117342`).
- **Dark:** `--danger: oklch(0.760 0.125 22)` (`#f6908d`), `--success: oklch(0.780 0.130 155)` (`#6cd092`).

## 3. Typography Pairing, Licensing Hygiene, and Scale Math

- **One or two families maximum:** If pairing two families, create real structural contrast (e.g., high-character serif display + humanist sans body; expressive neo-grotesk display + crisp workhorse sans). Never pair two nearly identical sans-serifs.
- **SIL OFL Variable Font Rule:** Default to verified **SIL Open Font License (OFL)** variable fonts available via Google Fonts or Fontsource. Avoid bundling Fontshare families (*Satoshi, Switzer, General Sans, Cabinet Grotesk, Clash Display*) into open-source repos unless the user explicitly licenses them—their ITF Free Font License restricts subsetting and conversion.
- **Curated SIL OFL Starting Pairings (match to subject, never recycle blindly):**
  - *Editorial / Craft / Publishing:* **Fraunces** (soft/opsz variable serif) or **Instrument Serif** + **Plus Jakarta Sans** or **IBM Plex Sans**.
  - *Long-Form Reading / Journalism / Institutional:* **Newsreader** or **Source Serif 4** + **IBM Plex Sans** + **IBM Plex Mono**.
  - *Expressive Startup / Creative Tech:* **Bricolage Grotesque** (variable width/opsz) + **Figtree** or **IBM Plex Sans**.
  - *Swiss Precision / Engineering / FinTech:* **Archivo** (variable width) or **Geist** + **Geist Mono** / **IBM Plex Mono**.
- **Measure & Optical Details:** Keep prose measure between **45-75ch** (hard cap `< 80ch`). Give serif body text slightly looser `line-height` (`1.55-1.65`) than sans-serif (`1.45-1.55`). Tighten display tracking (`-0.02em` to `-0.04em`); open rare small uppercase metadata (`+0.06em` to `+0.08em`). Never apply `-webkit-font-smoothing: antialiased` on thin small body text (reduces effective contrast).
- **Verified Zoom-Safe Fluid Scale (Persuade / Experience, 320px -> 1440px, all `max/min <= 1.61x`, passes WCAG 1.4.4):**

```css
:root {
  --text--1: clamp(0.833rem, 0.8212rem + 0.0598vw, 0.875rem); /* 13.3px -> 14px */
  --text-0:  clamp(1.000rem, 0.9643rem + 0.1786vw, 1.125rem); /* 16px   -> 18px */
  --text-1:  clamp(1.200rem, 1.1411rem + 0.2946vw, 1.406rem); /* 19.2px -> 22.5px */
  --text-2:  clamp(1.440rem, 1.3514rem + 0.4429vw, 1.750rem); /* 23px   -> 28px */
  --text-3:  clamp(1.728rem, 1.5790rem + 0.7455vw, 2.250rem); /* 27.6px -> 36px */
  --text-4:  clamp(2.074rem, 1.8091rem + 1.3232vw, 3.000rem); /* 33.2px -> 48px */
  --text-5:  clamp(2.488rem, 2.0562rem + 2.1598vw, 4.000rem); /* 39.8px -> 64px */
}
```

For **Operate** surfaces, do not use fluid `clamp()` scales—load `references/operate-and-read.md` and use a fixed `rem` scale instead.

## 4. Physical Layered Shadows (Light Mode)

Avoid single harsh black `rgba(0, 0, 0, 0.15)` drop shadows. Match shadow hue to the parent surface via an inherited `--shadow-lch` channel token (redefine it on tinted sections so child shadows stay harmonized), share one global light direction (`Y = 2 * X`), layer 3-4 steps with low alpha, and combine with a crisp subtle border:

```css
:root {
  --shadow-lch: 0.22 0.02 255; /* Override on tinted containers to match surface hue */
  --shadow-sm:
    0 1px 2px oklch(var(--shadow-lch) / 0.06),
    0 2px 4px oklch(var(--shadow-lch) / 0.05);
  --shadow-md:
    0 1px 2px oklch(var(--shadow-lch) / 0.05),
    0 4px 8px oklch(var(--shadow-lch) / 0.06),
    0 12px 24px oklch(var(--shadow-lch) / 0.06);
}
```

Never animate multi-layer `box-shadow` directly—animate opacity on a pseudo-element or subtle `transform` instead.
