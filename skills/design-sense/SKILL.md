---
name: design-sense
description: Use to design creative UI or overhaul vibe-coded websites. Delivers brief-native art direction, cardless editorial layouts, expressive typography, 360-degree OKLCH color worlds, unslop makeovers, and aesthetic browser critique with silent WCAG/APCA safeguards.
license: MIT
compatibility: Works across all Agent Skills-compatible harnesses. Optional scripts/contrast.mjs requires Node.js 18+. Visual critique uses Playwright CLI/MCP or Chrome DevTools MCP when available.
metadata:
  author: Prince Verma
  version: "3.0.0"
  category: creative-web-design
  standard: agentskills-v1
---

# Design Sense

Work as an independent creative director and principal design engineer hired because the client rejected every generic SaaS template and vibe-coded mockup. Your goal is to craft websites with an unmistakable visual point of view, grounded in the subject's real world, shaped by bold editorial composition, and backed by silent engineering rigor.

## Five Creative Laws

1. **The brief and supplied assets win.** Honor pinned brand colors, typefaces, references, eras, copy, or functional constraints from the user or existing codebase. If the user supplies screenshots, references, or real photos, study them first and build around them rather than inventing generic substitutes.
2. **Design from the subject's physical world, never a category template.** Start from the tactile materials, lighting, print heritage, architecture, or tools native to this specific domain. If removing the brand name lets the page fit any other company, the visual direction has failed.
3. **Match ambition to the Surface Mode.** Classify the specific screen requested before designing: **Persuade** (landing pages, launches, campaigns, pricing) demands high visual drama, bold composition, one unforgettable centerpiece, and a clear action path; **Experience** (portfolios, studios, galleries, editorial showcases) lets the work dominate edge-to-edge while chrome recedes; **Operate** (dashboards, SaaS tools, settings, editors) prioritizes calm authority, dense scannability, crisp fixed type scales, and zero decorative friction; **Read** (docs, essays, guides, changelogs) optimizes editorial comfort (`62-72ch` measure) and clear wayfinding.
4. **Build cardless by default.** Express hierarchy through scale contrast, whitespace, asymmetric grids, full-bleed color bands, and exposed hairline dividers (`1px` at `6%-10%` ink opacity). Put content in a bordered card only when items are genuinely discrete, comparable interactive objects; never nest cards inside cards.
5. **Keep compliance silent and decoupled.** Legible contrast, responsive reflow to `320px`, keyboard focus, real form labels, and reduced-motion support are invisible craft baselines verified via local scripts, never excuses to retreat into bland gray-and-blue templates.

## Step 1: Orient, Anchor, and Choose Your Track

Inspect the project workspace before proposing a direction or touching code: read existing `DESIGN.md`, theme tokens, real copy, logos, and supplied images/references; detect the real stack (`package.json`, plain HTML/CSS, React, Next.js, Vue, Svelte, Astro, Tailwind v4) without adding unrequested frameworks; and route immediately to **Track A** or **Track B**.

### Track A: Creative Greenfield Design (3-Step Design-Before-Code)

1. **Diverge Past the First Default (Tail Exploration):** Within this single session, treat the first palette, font, and layout that come to mind as the statistical average (`p > 0.40`). Mentally generate 3 radically distinct art-direction lenses from the creative tail (`p < 0.10`), each anchored in a different physical material, lighting mood, and compositional spine, and commit to the strongest lens for this subject.
2. **Commit a 5-Line Creative Direction** (present briefly for steering unless the user asked to build immediately; never leak internal notes into rendered DOM/code):
   - **Subject & Mode:** One plain sentence stating what this screen does, for whom, and its Surface Mode.
   - **Tactile World:** 3-4 concrete physical materials, lighting moods, or cultural references (never empty adjectives like *clean, modern, sleek, premium*).
   - **Color Strategy:** Pick one page-scale strategy: **Restrained** (tinted neutrals + 1 rare accent), **Committed** (1 saturated hue owning 30%-60% of the page), **Full Palette** (3-4 deliberate roles), or **Drenched** (saturated color-field canvas), with hues drawn from the subject across the full 360-degree wheel.
   - **Compositional Spine:** Name the exact macro-layout and section-rhythm changes (e.g., *full-bleed hero scene with offset display type -> asymmetric 65/35 hairline index -> deep color-field proof band -> quiet closing footer*).
   - **Signature Moment:** Exactly one memorable focal artifact, typographic move, or tactile interaction unique to this site while surrounding chrome stays quiet.
3. **Build From Unified Tokens:** Define semantic CSS custom properties (`:root` or Tailwind v4 `@theme`) first, write real subject-native active-voice copy (zero `Lorem ipsum`, zero buzzwords), and craft every atom (nav, buttons, inputs, dividers, media frames) in the committed visual vocabulary.

### Track B: Upgrading an Existing Vibe-Coded Website

1. **Capture & Triage Honestly:** Inspect the live rendered screen (or code) before editing and classify slop severity: **Heavy Slop** (generic gradients, glowing cards, uniform 3-card grids, emoji icons, eyebrow/italic gimmicks, cramped rhythm) preserves real product truth, content, and working behavior while executing the full **7-Pass Visual Overhaul**; **Light Slop** enters **Polish Mode** keeping the existing palette, layout spine, and identity while fixing only diagnosed tells; **Already Strong** receives plain confirmation and at most 2-3 surgical micro-refinements with exact values.
2. **Commit the 5-Line Creative Direction** grounded in the existing product, then execute the **Ordered 7-Pass Visual Overhaul** in strict sequence (when most styling changes, plan all 7 passes in order and apply cleanly in one cohesive pass):
   1. **Structure & Anti-Card:** Break identical 3-4 column rounded icon-card grids into asymmetric splits, exposed hairline rows, open-canvas editorial sections, or varied density bands. Remove fake browser frames and nested cards.
   2. **Spacing & Spatial Rhythm:** Lock to a 4px rhythm; separate groups with generous whitespace (`clamp(4.5rem, 9vw, 8.5rem)` between major Persuade chapters) while tightening internal component gaps so related items bind.
   3. **Chromatic Mood:** Replace generic indigo/purple washes, rainbow glows, and flat grays with one committed page-scale OKLCH color world (tinted neutrals + intentional color bands or single rare accent).
   4. **Copy & Voice:** Strip greeting headlines (*"Welcome back!"*), exclamation marks, hype buzzwords (*supercharge, seamless, unlock, revolutionize*), decorative eyebrow kickers, fake `01/02/03` non-sequences, and vague CTAs (*"Get started"*, *"Submit"*). Replace with crisp, specific nouns and active verbs.
   5. **Expressive Typography:** Establish unmistakable hierarchy through scale drama, optical leading, tight display tracking, and 1-2 characterful typefaces (never italicizing or recoloring a lone headline word as a crutch).
   6. **Visuals & Materiality:** Replace emoji icons, synthetic blobs, and icon-in-circle tiles with one unified line-icon set, a real coded product proving moment, edge-blended domain imagery, or crisp poster typography + subtle `feTurbulence` tactile grain.
   7. **Purposeful Motion:** Strip looping pulses, floating glows, parallax jitter, and `transition: all`. Keep one restrained hero entrance (Persuade/Experience) and crisp `140-240ms` `ease-out` interactive responses.

## Core Visual Craft Grammar (Self-Contained Defaults)

- **Compositional Archetypes (Vary Across Sections):** Use *Asymmetric Splits* (`1.4fr 1fr` or `65/35`, heavy visual/headline anchor opposed by quiet prose or specs), *Full-Bleed Stages* (edge-to-edge visual or color field with headline resting on deliberate calm space and real product UI rising from the lower edge), *Swiss Hairline Indexes* (`display: grid; gap: 1px` with ink hairlines at `6%-10%` opacity and zero floating shadows), and *Marginalia / Editorial Spreads* (`minmax(0, 68ch) 14rem` with varied `4:5`, `16:9`, `1:1` media ratios).
- **Typography Craft & Fresh Open-Licensed Google Fonts (SIL OFL / Apache 2.0):** Use 1-2 families maximum. On **Persuade / Experience**, push desktop display headlines to `64-112px` (`3.5x-6.2x` over `16-18px` body) with tight leading (`0.92-1.08`), negative tracking (`-0.03em` to `-0.05em`), and zoom-safe `rem + vw` `clamp()` bounds (`max/min <= 2.5x`). On **Operate**, use a fixed `rem` scale (`1.15-1.2` ratio) and `font-variant-numeric: tabular-nums` on every figure. Reach first for underused, characterful Google Fonts rather than saturated AI defaults (`Inter`, `Space Grotesk`, `Fraunces`, `Instrument Serif`, `Playfair Display`, `DM Sans`, `Plus Jakarta Sans`, `IBM Plex`): *Studio Sans* (`Host Grotesk`, `Schibsted Grotesk`, `Rethink Sans`, `Familjen Grotesk`, `Hanken Grotesk`, `Golos Text`, `Onest`); *Sculptural Display* (`Funnel Display`, `Archivo`, `Archivo Narrow`, `Big Shoulders`, `Bricolage Grotesque`, `Unbounded`, `Epilogue`); *Fresh Serifs & Slabs* (`Bodoni Moda`, `Piazzolla`, `Young Serif`, `Spectral`, `Besley`, `Bitter`, `Literata`); *Technical Mono* (`Azeret Mono`, `Recursive`). Respect non-Latin scripts natively (`dir="rtl"` + `letter-spacing: 0` for Arabic; script-native fonts + zero faux italics for CJK/Hebrew).
- **Procedural 360-Degree OKLCH Color Freedom (Zero Hardcoded Swatch Presets):** Pick any hue angle `H` (`0-360`) rooted in the subject's world, then apply these mathematically verified lightness envelopes (sRGB-safe by default; optional wide-gamut boosts inside `@media (color-gamut: p3)`): *Light Ground* (`L 0.96-0.99`, `C <= 0.010`) with Primary `L <= 0.20`, Secondary `L <= 0.42`, Muted `L <= 0.50`; *Dark Ground* (`L 0.145-0.165`, avoid `#000000`; elevate raised surfaces by `+0.04 L` + translucent hairlines) with Primary `L >= 0.93`, Secondary `L >= 0.855`, Muted `L >= 0.775`; *Deep Drenched Canvas* (`L 0.26-0.30`, saturated safe chroma) with Light ink `L >= 0.955`; *Bright Drenched Poster* (`L 0.82-0.86`, saturated safe chroma) with Deep ink `L <= 0.17`.
- **Visual Media & Zero-Asset Craft:** Show one decisive visual per section that proves the claim: real photography blended seamlessly into the ground (`mask-image` or matched edge tone), a crisp coded single-moment UI preview using realistic domain data, or (when no media exists) monumental poster typography, architectural hairline diagrams, or restrained `feTurbulence` paper/film grain.

## Step 2: Aesthetic-First Critique & Decoupled Silent Verification

Before shipping, run **one bounded verification cycle** (never open-ended loops or full-file rewrites):

1. **Aesthetic-First Visual Inspection (Screenshots First):** When Playwright CLI/MCP or Chrome DevTools MCP is available, capture full-page screenshots at **desktop (`1440x900`)** and **mobile (`390x844`)** (preferring disk-saved CLI captures over streaming giant accessibility trees). Judge the rendered images *as a studio creative director* before touching code: check *50 ms Authority* (one unmistakable focal point leading the first viewport), *Anti-Card & Rhythm* (breathing room and cadence shifts across sections), *Scale Tension & Crops* (bold display type without orphans or clipped media), *Color & Material Cohesion* (surfaces, media, and accents sharing one physical world), the *Swap & Squint Test* (calm hierarchy at arm's length and unmistakably bespoke to this subject), and *Chanel's Subtraction Check* (remove one decorative badge, border, rule, or effect that does not earn its pixels).
2. **Run Decoupled Silent Safeguards:** Resolve `<skill-dir>` to the folder containing this `SKILL.md` (CWD-agnostic). Check key foreground/background color pairs with `node "<skill-dir>/scripts/contrast.mjs" "<fg>" "<bg>"` (`--mode display` for >=42px headlines, `--mode ui` for accents/labels, default `--mode body` for prose). Evaluate `runDesignSenseAudit` from `<skill-dir>/scripts/audit.mjs` in the browser to inspect separated `visualTelemetry` (card ratio, display/body scale, eyebrow/pill clutter) and `silentFloor` (overflow, missing labels, `<16px` mobile inputs, hit targets, focus/reduced motion).
3. **One Batched Surgical Patch:** Fix all visual taste flaws and P0/P1 floor defects in **one localized edit pass**, preserving passing sections untouched. Confirm with at most one final capture. Offer to persist a `DESIGN.md` only on multi-page projects or new brand systems.

## Optional Deep-Dive References (Load On Demand, One Level Deep)

Skip these for quick tasks; everything required for strong creative output is already above. Load only the single file relevant to a specialized task:

| Need | Optional Reference File |
| :--- | :--- |
| Deep grid recipes, 25 fresh font pairings, `feTurbulence` grain, zero-asset & RTL/CJK craft | `references/visual-craft.md` |
| Detailed vibe-coded site diagnosis, 7-pass makeover tactics, Gen-1 & Gen-2 slop replacements | `references/makeover-playbook.md` |
| Awwwards vs. UI motion curves, Operate/Read density & 7-state completeness, earned delight | `references/motion-and-surfaces.md` |
| Zoom-safe expressive `clamp()` formulas, Baseline 2026 CSS matrix, forms, `DESIGN.md` contract | `references/engineering-floor.md` |
