# Vibe-Coded Website Makeover Playbook

Load this reference when upgrading, redesigning, or "unslopping" an existing AI-built website, landing page, portfolio, or web app.

## 1. Honest Triage Before Touching Code

Capture a full-page desktop (`1440x900`) and mobile (`390x844`) view of the current site (or inspect the live files), inventory every real feature, route, form, and factual claim that must survive, then classify the site honestly:

- **Heavy Vibe-Coded Slop:** Multiple tells across layout (uniform icon-card grids, glowing boxes), color (generic purple/indigo wash or unmotivated cream+terracotta), typography (flat scale, eyebrow pills, italic-word headline gimmicks), icons (emojis/sparkles), and hype copy. Commit a fresh 5-Line Creative Direction from the product's world and execute all **7 Ordered Passes** below.
- **Light Slop (Coherent Core Identity):** The site already has a real brand direction and sensible layout, with only isolated rough edges (inconsistent spacing, weak contrast, leftover buzzwords, sloppy card shadows). Enter **Polish Mode**: preserve the existing palette, font identity, and section order, fixing only the diagnosed defects.
- **Already Well-Designed:** State plainly that the visual craft is already strong and propose at most 2-3 surgical micro-refinements with exact token values. Never change a strong interface just to look busy.

## 2. Diagnostic Substitution Matrix (Gen-1 & Gen-2 AI Tells -> Creative Craft)

Use this paired map to replace vibe-coded reflexes with constructive visual solutions:

| Vibe-Coded Tell Found on Page | Constructive Art-Directed Replacement |
| :--- | :--- |
| Purple-to-blue gradient hero, gradient headline text, neon glows, blurred floating blobs | One committed page-scale OKLCH world derived from the product's physical environment; crisp flat/grained grounds and a single decisive accent role. |
| Warm cream `#F4F1EA` + terracotta `#D97757` + `Fraunces`/`Instrument Serif` cliche | Re-anchor in the actual domain's material palette (mineral stone, cobalt ink, deep botanical, studio charcoal, poster ochre) and a fresh open-licensed font family. |
| Tracked ALL-CAPS eyebrow badge or `"NEW"` pill above every heading | Let the headline speak directly with strong scale contrast; keep a quiet metadata label only when it conveys real structural information the heading omits. |
| Single italicized or color-highlighted word inside every bold headline | Create emphasis through tight sculptural typography, clean line breaks (`text-wrap: balance`), or generous surrounding negative space. |
| 3-4 identical rounded cards with circular icon badges and vague 2-line blurbs | Collapse into a cardless asymmetric feature split, an exposed Swiss hairline index, or one deep visual product proof paired with concrete copy. |
| Nested cards inside cards (`box-shadow` + `border` stacking) | Use whitespace and a single subtle tonal ground step (`surface-1`) or hairline rule to group related content cleanly. |
| Screenshots trapped in fake macOS browser windows with floating callout pills | Present crisp coded product UI moments or unframed real media anchored directly into the page canvas or rising cleanly from the hero bottom edge. |
| Emoji icons or multi-colored icons at mixed stroke widths | Remove decorative icons entirely; where functional icons help scanning, use one unified `16-18px` (`1.5px` stroke) icon family tinted to secondary/muted ink inside fixed-width boxes. |
| Greeting headlines (`"Welcome back!"`), `!!`, buzzwords (*supercharge, seamless, unlock*), vague `"Get started"` CTAs | Plain contextual titles (`"October 2026"`, exact product promise), concrete nouns, metrics with explicit baselines (`+12% vs last month`), and active-verb CTAs (`"Create invoice"`). |
| Fake `01 / 02 / 03` markers on non-sequential grids, `A · B · C` middot chains, `->` glued to every button | Reserve numbering strictly for real step sequences; separate metadata cleanly by alignment or whitespace; keep button labels clean and direct. |
| Looping `animate-pulse`, floating parallax, scroll slide-up on every section, `transition: all` | Static structural composure with one restrained opening entrance (Persuade/Experience) and crisp `140-220ms` `ease-out` interaction transitions. |

## 3. The Ordered 7-Pass Visual Overhaul Sequence

Execute (or plan) these passes in exact order: structural rhythm and copy length determine typography and layout, while visuals and motion must enhance a page that already works statically:

1. **Pass 1 - Structure & Anti-Card Surgery:** Strip generic hero badges, flatten nested containers, convert monotonous 3-4 card icon rows into varied section archetypes (asymmetric split, Swiss hairline grid, full-bleed chapter band, editorial list), and verify zero features or routes are lost.
2. **Pass 2 - Spacing & Cadence:** Snap every margin, padding, and gap onto a 4px rhythm (`2px` micro-nudges inside compact controls only). Make internal group spacing visibly tighter than outer separation, and give Persuade/Experience sections generous breathing room (`clamp(4.5rem, 9vw, 8.5rem)`).
3. **Pass 3 - Chromatic Mood & Surface Depth:** Define one tokenized OKLCH system (`surface-0`, `surface-1`, `ink-primary`, `ink-secondary`, `ink-muted`, `accent`, `accent-ink`, plus optional committed/drenched band tokens). Replace harsh gray shadows with hue-matched layered light shadows or dark tonal elevation + translucent hairlines (`6%-10%` opacity).
4. **Pass 4 - Copy Tightening:** Rewrite headlines, subheads, metrics, labels, empty states, and buttons before sizing type so real line lengths govern the layout. Remove unverified claims (`"Loved by 10,000+"`) and filler punctuation.
5. **Pass 5 - Expressive Typography:** Swap default/cliche fonts for 1-2 fresh open-licensed families, open desktop display scale to `3.5x-6x` body size (Persuade/Experience) or tight fixed `rem` scale (Operate), enforce `45-75ch` prose measure, and add `tabular-nums` on every figure.
6. **Pass 6 - Visual Media & Craft Details:** Upgrade visual anchors (edge-blended scenes, coded single-moment UI previews, subtle `feTurbulence` grain, concentric nested radii `inner = max(4px, outer - padding)`, keycaps for shortcuts, and quiet charts highlighting one focal series).
7. **Pass 7 - Purposeful Motion & Verification:** Strip sloppy loops/parallax, apply one unified easing curve per mode with `prefers-reduced-motion` support, capture desktop (`1440x900`) and mobile (`390x844`) screenshots, run `scripts/audit.mjs` + `scripts/contrast.mjs`, and apply one surgical fix pass for any remaining visual or P0/P1 defect.
