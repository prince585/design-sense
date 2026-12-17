# Design Principles Reference

First-principles guidance for **frontends, websites, landing pages, dashboards, and motion videos**. All ratios, colour mechanics, structures, and timings below explain *why* visual choices work—use them to design bold, colourful, emotionally specific systems rather than retreating into timid monochrome or repeating one formula across projects.

> **Originality Rule:** Never copy or closely imitate any third-party site's palette, font stack, layout, copy, imagery, or signature gimmick. Every decision must belong authentically to this project.

---

## 1. Killing Both Generic Slop AND Timid Minimalism

AI designs fail in two opposite ways:
1. **Generic SaaS boilerplate:** default dark/white slabs + `Inter` + purple gradient blobs + centered hero + 3 identical icon cards.
2. **Timid "safe minimalism":** draining all colour out of every project into pale beige/grey stone + thin black rules + one tiny muted accent speck, making a bakery, an outdoor app, and a software company look like siblings.

**Great design uses bold, intentional contrast across all five axes:**

1. **Colour World & Drama** — Rich colour-blocked bands, saturated atmospheric canvases, warm sunlit papers, or deep jewel/midnight darks (only use austere muted grey when an ops console or dense document genuinely demands it).
2. **Type Voice & Scale Drama** — Expressive optical serifs, playful rounded geometric faces, ultra-wide grotesks, or tight sculptural condensed display at unapologetic scale jumps.
3. **Section Cadence & Tension** — Contrast wide full-bleed colour bands against tight structured spec blocks, oversized pull quotes, overlapping plates, or varied-ratio modular grids.
4. **Surface Materiality** — Crisp flat colour blocks, sculptural pill/capsule shapes, deep layered dark cards, tactile textured surfaces, or razor-sharp editorial rules depending on the brand's physical world.
5. **Motion Personality** — Tone-matched deceleration, elastic spring accents, or dramatic video beat choreography.

### Six Creative Visual Worlds (Contrast Polarities, Not Presets)

| Visual World | Suited Domains | Colour Drama & Harmony | Type Voice & Scale | Surface & Border Style | Layout & Signature Potential |
|---|---|---|---|---|---|
| **Vibrant Colour-Block Editorial** | Food/artisan craft, culture, magazines, creative studios, playful commerce | Bold full-bleed section shifts (e.g., golden saffron hero -> deep forest band -> warm cream reading block -> brick-red footer) with 2–3 harmonious accents | Expressive high-contrast serif + crisp clean sans (`3.8x–4.8x` jump); italicized focal words | Borderless colour transitions, bold ink outlines, sculptural oval/pill buttons or sharp stamps | **Full-bleed colour-blocked bands** with asymmetrical split moments & bold editorial pull-quotes |
| **Electric Dark Showcase** | Creative apps, audio/music tools, alpine/spatial tech, developer platforms, launch reels | Deep saturated night bases (midnight indigo `#11163A`, deep pine `#0B1F19`, obsidian plum `#1B1026`) lit by vivid luminous primary/secondary accents (electric lime, glacier cyan, coral, tangerine) | Wide or geometric display (`4.0x–5.5x` jump) + crisp tabular mono | Translucent tinted panels, crisp glowing/high-contrast focus borders, deep layered depth without murky blur soup | **Full-width interactive specimen stage** with staggered asymmetrical showcase bands |
| **Tactile Print / Poster** | Events, campaigns, apparel, hardware launches, narrative videos | High-chroma primary ground (cobalt, ochre, emerald, vermilion, or bone) paired with stark ink polarity and sharp graphic color pops | Oversized condensed or monumental grotesk (`5.0x–8.0x` jump), tight `-0.035em` leading | Zero clutter, edge-pinned minimal nav, bold oversized numerals or cropped graphic frames | **Full-viewport typographic/graphic poster** -> kinetic sequential scroll sections |
| **Warm Botanical / Earthy Play** | Wellness, sustainability, cafes, lifestyle apps, education, community tools | Sunlit cream/butter/sage canvases paired with rich secondary bands (terracotta, teal, olive, marigold) | Friendly rounded/open-aperture sans or playful serif+sans pairing (`3.0x` jump) | Soft tactile containers (`14px–24px` radii), solid chromatic category blocks, playful badges | **Varied-Ratio Asymmetric Bento** (`2×2` visual hero + `1×1` live metric + `2×1` story strip) |
| **Operational Workbench** | Dashboards, telemetry, monitoring consoles, dense admin tools | Low-glare slate or matte stone baseline keeping nominal data calm so bright semantic hues (coral breach, amber drift, cyan phase) pop unmistakably | Neutral high-legibility UI sans (`1.3x–1.7x` tight jump) + tabular monospace figures | Tight `4px` grid, `100dvh` bounded workspace, crisp hairline borders | Command bar + conditional alert strip + priority-sorted matrix + live inspector |
| **Archival Broadsheet** | Long-form essays, catalogues, libraries, research journals | Tinted warm/cool rag paper paired with inverted deep ink footer/plates and one saturated literary ink hue (Prussian blue, oxblood, moss) | Optical book serif (`3.5x` jump) + clean micro-metadata (`60ch` measure) | Hairline borders, flat matte surfaces, zero decorative shadow | Narrow reading column with pulled marginalia or filterable expandable ledger |

---

## 2. Colour Logic: Boldness, Multi-Hue Harmony & Contrast Discipline

### Principle 2.1: Use Colour as Architecture (Not Just a Tiny Accent)
- **Stop draining every site into beige/grey minimalism.** On websites, landing pages, showcases, and narrative videos, **full-bleed chromatic grounds, split colour planes, and sequential colour-blocked bands** give a project unmistakable soul and eliminate borders/boxes.
- **Four Expressive Palette Architectures (Choose by Project Energy):**
  1. **Sequential Colour-Block Bands:** Stack edge-to-edge saturated bands down the page (e.g., vibrant sunflower/citrus hero -> sky-blue & deep-emerald split metrics -> warm blush story block -> deep charcoal footer). *Why:* Hue transitions separate sections naturally so you need zero card shadows or border clutter.
  2. **Split-Plane Colour Field:** Divide a viewport horizontally or vertically into two bold contrasting grounds (e.g., warm coral upper plane over plum lower plane, or stark obsidian left column beside an electric cobalt right stage) behind a clean focal graphic or headline. *Why:* Creates graphic tension and instant visual depth with flat CSS alone.
  3. **Deep Saturated Night + Luminous Pop:** Anchor on rich dark chroma (deep cosmic indigo, forest pine, espresso plum, night slate) illuminated by crisp luminous ink and 1–2 electric accents (cyan, marigold, lime, coral). *Why:* Feels cinematic and authoritative while keeping bright accents razor sharp.
  4. **Sunlit Daylight + Rich Earth / Botanical Contrast:** Pair warm oat, butter, or chalk light planes with saturated secondary feature blocks (deep moss, cobalt, terracotta, saffron). *Why:* Balances comfortable reading contrast below the fold with joyful colour punch.
- **Harmonize Multi-Hue Palettes Deliberately (2–4 Active Hues):**
  - Build palettes from **complementary** (high-energy split stats/CTAs), **split-complementary** (bold hero + two supporting section colours), or **analogous** (fluid tonal shifts across chapters) relationships rather than random mismatched pastels.
  - **Exception — High-Density Operational Dashboards:** Where operators scan alerts for hours, keep nominal baselines quiet and neutral so semantic warning/breach hues (coral, amber, cyan) register immediately without alarm fatigue.

### Principle 2.2: Ban Raw `#000000` & `#FFFFFF` Extremes + Protect Readability
- Shift deepest darks slightly toward your palette's temperature (`#131A16`, `#11152B`, `#211712`) and lightest creams toward warm or cool paper (`#FAF6EC`, `#F3F6FA`) so ink sits *inside* the colour world instead of looking harsh.
- Enforce contrast across **every** colourful band (`>= 4.5:1` body text, `>= 3:1` large display/UI borders/focus rings): pair deep dark ink on bright citrus/mint/peach blocks, and crisp warm/cool off-white ink on deep indigo/pine/burgundy blocks. Never set pale text directly onto mid-tone colour without checking contrast.

---

## 3. Typography Scale Logic & Voice Contrast

Typography carries personality before any illustration renders.

### Principle 3.1: Match Scale Drama to Surface Job
- **Dashboards & Dense Utilities (`1.3x–1.75x` range):** `11px` micro-label -> `13px` dense row -> `15px` panel head -> `22px` KPI. *Why:* Keeps simultaneous metrics aligned without wasting screen height.
- **Websites & Apps (`3.0x–4.5x` range):** `16px–17px` body -> `28px` section head -> `56px–72px` display headline. *Why:* Gives bold graphic impact above the fold while preserving comfortable multi-paragraph reading below.
- **Posters, Editorial Statements & Video (`5.0x–8.5x` range):** `14px–18px` metadata -> `84px–136px` title statement. *Why:* Stops attention in `< 1 second`.

### Principle 3.2: Inverse Coupling of Size, Tracking, and Leading
- **Display (`>= 44px`):** Tighten tracking (`-0.025em` to `-0.045em`) and line-height (`0.95` to `1.10`) so big words lock together like poster lettering.
- **Body prose (`15px–18px`):** Neutral tracking (`0em` to `0.005em`), generous leading (`1.52` to `1.65`), `52ch–68ch` max measure for effortless scanning.
- **Micro-labels / caps tags (`10px–12px`):** Wide tracking (`+0.07em` to `+0.12em`), `500–600` weight so all-caps labels stay razor crisp.

### Principle 3.3: Mix Expressive Type Voices Across Projects
Never reuse the same font recipe across unrelated briefs:
- **Food / Hospitality / Editorial:** High-contrast serif with expressive italics (`Georgia` / `Fraunces` / `Playfair` / `Newsreader` / `Spectral` vibes) paired with a crisp humanist sans; use italic emphasis inside headlines for voice and rhythm.
- **Alpine / Spatial / Hardware / Sport:** Wide or sharp geometric grotesk (`Syne` / `Space Grotesk` / `Plus Jakarta` / `Outfit` / `Bahnschrift` vibes) + crisp tabular mono telemetry.
- **Playful / Consumer / Music:** Rounded display or sculptural variable sans with dramatic weight swings (`300` vs `800`).
- **Tabular figures (`font-variant-numeric: tabular-nums`):** Mandatory on prices, coordinates, metrics, tables, and video counters.

---

## 4. Spacing Rhythm & Layout Invention

### Principle 4.1: Dual Progression & Gestalt Proximity (`1 : 1.5 : 3+`)
- **Micro-scale (`4px` step):** `4, 8, 12, 16, 20, 24, 32px` inside buttons, pills, tables, and cards.
- **Macro-scale (`8px` / fluid `clamp`):** `56, 72, 96, 128, 160px` between sections.
- Keep `inner gap` (`8–12px`) tighter than `container padding` (`20–32px`), and `container padding` much tighter than `section rhythm` (`72–136px`).

### Principle 4.2: Never Repeat the Same Page Architecture Twice
Break out of BOTH the AI "3-card SaaS template" AND the "40/60 left-text + right-SVG + 01–03 ledger" pattern:
- **Full-Bleed Chromatic Hero + Banded Chapters:** Saturated edge-to-edge opening colour band with expressive oversized typography overlapping or framing the subject, flowing through alternating colourful chapters.
- **Zero-Card Split Stat / Comparison Blocks:** Replace 3 rounded pricing or metric cards with two full-bleed contrasting colour planes divided by a crisp `2px` ink rule—delivers bold comparison with zero box clutter.
- **Type-as-Image / Stacked Specimen Bands:** Stack full-width saturated colour stripes where massive contrasting typography (`72px–120px`) *is* the visual composition instead of decorative filler graphics.
- **Full-Width Interactive Specimen Stage:** Put the live interactive tool (map, canvas, audio synth, live configurator) center-stage (`65%–80%` width) framed by crisp perimeter controls.
- **Edge-Breaking / Overlapping Composition:** Let a focal illustration, graphic element, or tilted stamp cross the seam between the hero and next section (or nav bar) to create tactile energy without cheap drop shadows.
- **Varied-Ratio Asymmetric Mosaic / Bento:** Combine mismatched visual blocks (`2×2` interactive card + `1×1` saturated stat tile + `2×1` quote/story card) where colours and densities deliberately vary between adjacent cells.
- **Long-Column Manifesto / Index-First Workbench:** Narrow `60ch` editorial lane with bold visual plates for essays, OR tight `100dvh` / filterable tabular ledger strictly for catalogues, docs, and real-time operational consoles.

**Invent ONE Memorable Signature per Project:** E.g., a two-tone inline headline inflection (italic serif or vivid highlight block behind one key phrase), stacked chromatic specimen bands, an interactive telemetry bar, or a bold split-seam visual—never stack competing gimmicks.

---

## 5. Motion & Video Design Principles

### Principle 5.1: Interactive UI vs. Video Regimes
- **Interactive UI (`90ms–300ms`):** Tactile `:active` detents (`90ms–140ms`, `scale(0.97)`), trigger-anchored menus (`125ms–180ms` from `scale(0.93)`), panels/drawers (`210ms–300ms` enter, **~70%** exit duration). Live data swaps and keyboard triggers run at **`0ms`**.
- **Narrative Videos (`350ms–750ms` per beat):** Pace around human reading cadence, not click speeds.

### Principle 5.2: Tone-Matched Curves (Vary Physics)
- **Taut operational / alpine:** `cubic-bezier(0.16, 1, 0.3, 1)`
- **Warm editorial / sensory glide:** `cubic-bezier(0.25, 0.9, 0.3, 1)`
- **Playful / energetic bounce:** `cubic-bezier(0.34, 1.35, 0.64, 1)` (`<= 6%` overshoot on badges/stamps only)
- **Camera pan / colour wipe:** `cubic-bezier(0.76, 0, 0.24, 1)`

### Principle 5.3: Video Choreography & Determinism
- **Four-Beat Scene Grammar:** `Hook (0ms)` -> `Sibling Stagger (50–90ms, cap <=350ms)` -> `Cognitive Beat (350–750ms pause)` -> `Clean Motionless Hold (1200–1800ms)` so viewers absorb every claim cleanly.
- **Spatial Continuity & Safe Zones:** Anchor cuts with one persistent rail/counter/baseline; protect `>= 7%–8%` outer margins (plus mobile social HUD clearance on `9:16`). Drive frame-rendered video (`Remotion`, Canvas) deterministically from frame math—never CSS transitions or unseeded `Math.random()`.

### Principle 5.4: Performance & Reduced Motion
- Animate `transform`, `opacity`, and `clip-path` only (never `width/height/top/left` or `transition: all`).
- Respect `prefers-reduced-motion: reduce` with instant swaps or brief opacity fades while keeping all state meaning intact.
