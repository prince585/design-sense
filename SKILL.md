---
name: design-sense
description: >-
  Use when designing, building, redesigning, styling, or storyboarding any frontend, web app, website, landing page, dashboard, or video/motion piece, when output looks generic or template-bound, or when a reference brand is cited as inspiration.
license: MIT
metadata:
  author: prince585
  version: "1.0.0"
---

# Design Sense

Create bold, deliberate, memorable frontends, websites, landing pages, dashboards, and videos grounded in design principles rather than sterile AI defaults, desaturated templates, or third-party imitations.

## When to Use

Activate before writing layout code, design tokens, component styles, or video storyboards for:
- **Websites & landing pages** (launches, editorial sites, portfolios, food/craft/brand sites, marketing flows)
- **Frontends & web apps** (workspaces, interactive tools, onboarding, empty states, settings)
- **Dashboards** (analytics, operational monitoring, telemetry consoles, dense data views)
- **Videos & motion pieces** (Remotion reels, launch teasers, explainers, scroll/story sequences)
- **Reference-inspired or bland briefs** ("make it look like X", generic UI rescue)

**Skip for:** backend APIs, migrations, pure logic, test suites, or fixes inside an existing codebase whose visual system is strictly locked and unchanged.

## Originality & Non-Reproduction Mandate

**Never copy, clone, or closely imitate third-party sites, templates, layouts, colour palettes, font pairings, copy, imagery, or signature motifs.**

- When a user names a brand ("make it look like X") or provides a screenshot, extract only the *problem it solved*, then invent an **original, distinct solution** from [references/design-principles.md](references/design-principles.md).
- Every finished output must be traceable to design principles and this project's constraints—never reproducible from any single external source.

## Mandatory Two-Stage Gate (Before Visuals or Code)

**Hard rule:** Never emit colours, fonts, spacing tokens, layout code, or video storyboards until Stage 1 and Stage 2 are written. Under deadline pressure ("skip planning", "launch in 15 minutes"), keep both gates crisp (8–12 lines total), never omit them.

### Stage 1: Understand the Project First

State these four facts before making any visual choice (if critical context is missing, declare explicit assumptions or ask):

1. **Purpose:** What exact job must a visitor, operator, or viewer accomplish, decide, or feel?
2. **Audience & Context:** Who are they, what is their domain fluency, and what environment are they in (daylight desk, dim 3 AM ops room, mobile feed, outdoor glare)?
3. **Emotional Tone:** One concrete emotional posture derived from the subject itself (e.g., *sun-baked harvest warmth*, *electric alpine urgency*, *velvet late-night theatre*, *crisp clinical poise*). Ban vague filler ("clean", "modern", "sleek").
4. **Constraints:** Surface (`frontend`, `website`, `landing page`, `dashboard`, `video`), content density, platform/viewport/aspect ratio, contrast/luminance limits, motion/performance budget, and existing stack.

### Stage 2: Commit to One Expressive Design Direction

Read [references/design-principles.md](references/design-principles.md). Choose **one** specific, memorable direction tailored to Stage 1. **Never play it safe with desaturated beige/grey defaults unless the task strictly calls for clinical quiet—embrace full-bleed colour, bold scale jumps, and unmistakable character where the project invites it:**

```markdown
## Design Direction
- **Chosen Direction:** <Specific name rooted in this project's world>
- **Why It Fits:** <2–3 sentences linking this choice directly to Purpose, Audience, Tone, and Constraints>
- **Mood & Surface Feel:** <Atmosphere, temperature, materiality, and surface drama>
- **Type Approach:** <Typeface voice contrast, bold display-to-body jump, case/tracking discipline, numeric rules>
- **Spacing Rhythm:** <Micro/macro unit progression, density tier, negative space vs full-bleed tension>
- **Colour Strategy:** <Primary colour-field or ground polarity, cohesive palette harmony (2–4 intentional hues), and contrast discipline>
- **Layout / Frame Structure:** <Distinctive opening composition, varied section rhythm, and ONE inventive signature motif>
```

## Anti-Default Red Flags

Stop and revise if you catch any of these traps:

| Trap / Excuse | Why It Fails | Principle-Based Fix |
|---|---|---|
| "Skip planning—we launch in 20 minutes." | Coding blind falls back on safe AI templates. | Write crisp Stage 1 + Stage 2 notes in 8 lines; then build. |
| Repeating timid desaturated palettes (grey-stone/beige + black + tiny speck of red) on every brief. | Makes distinct brands look drained, sterile, and identical. | Use rich saturated grounds, bold section colour-blocking, or deep immersive darks with intentional multi-hue harmony. |
| Repeating `Inter`/`IBM Plex` OR repeating one safe layout (`40/60` split + `01/02/03` hairline table). | Swaps one predictable template for another. | Vary opening geometry (full-bleed poster, bold editorial bands, asymmetric bento, specimen canvas, or workbench). |
| Generic SaaS slop: purple-pink mesh blurs, 3 identical rounded icon cards, pure `#000`/`#FFF`. | Looks auto-generated and lacks hierarchy. | Pair intentional hue contrast with real typographic scale and clear visual proof. |
| Video slop: 500ms slide-fades, tilted 3D app card, frosted pill captions, blurred end screen. | Reads as a boilerplate preset. | Choreograph Hook -> Stagger -> Beat -> Clean Hold with bold frame composition and a spatial anchor. |
| "User asked for [Brand A] meets [Brand B]." | Produces knockoffs or incoherent mashups. | Translate functional intent into original colour, typography, and layout inventions. |

## Pre-Delivery Verification

Verify before finishing:
- **Creative Specificity:** Look at the colour palette, display type, section cadence, and signature motif—does this feel unmistakably made for *this* brand/product, and completely distinct from unrelated projects?
- **Traceability:** Every colour pairing, scale jump, layout choice, and motion curve traces to Stage 1 + [references/design-principles.md](references/design-principles.md), not habit or third-party copying.
- **Contrast & Accessibility:** Body `>= 4.5:1` (`>= 7:1` in dense low-light ops UI), interactive borders/focus `>= 3:1`, `tabular-nums` on dynamic metrics, `prefers-reduced-motion` preserved, non-colour cues on statuses.
- **Video / Motion Integrity:** Deterministic frame math for rendered video (no random jitter or CSS transition drift), safe zones respected (`>= 6–8%`), and motionless holds (`>= 1.2s`) on key end claims.
