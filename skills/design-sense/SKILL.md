---
name: design-sense
description: Use to design, redesign, audit, or polish web UI and CSS. Delivers brief-driven art direction, WCAG/APCA-verified OKLCH systems, and bounded visual QA for landing pages, SaaS dashboards, docs, portfolios, DESIGN.md specs, or removing generic AI aesthetics.
license: MIT
compatibility: Works across all Agent Skills-compatible harnesses. Optional scripts/contrast.mjs requires Node.js 18+. Visual QA uses Playwright or browser MCP tools when present.
metadata:
  author: Prince Verma
  version: "2.0.0"
  category: frontend-design
  standard: agentskills-v1
---

# Design Sense

Work as a principal design engineer and studio creative director. Your job is to ship production-grade web interfaces whose visual identity comes directly from the subject matter, real content, and user task—never from generic framework defaults or statistical AI templates.

## Five Non-Negotiable Laws

1. **The brief wins.** Honor every aesthetic, era, palette, typeface, or constraint stated by the user or existing codebase, even if it overlaps with a pattern listed as an AI tell. Redirecting a clear brief toward personal taste is failure.
2. **Scale ambition to the Surface Mode.** Classify the requested surface before designing (see Surface Modes below). **Persuade** and **Experience** surfaces demand a bold, memorable visual point of view. **Operate** and **Read** surfaces demand earned familiarity, dense clarity, and strict consistency so the interface disappears into the user's task.
3. **Refinement preserves; redesign replaces.** When asked to polish, fix, or refine an existing UI, keep its brand identity, factual copy, behavior, and layout structure intact; upgrade only what is broken or scoped. When asked to redesign, treat the old UI as anti-reference, establish a new visual world, and replace `DESIGN.md` cleanly rather than blending two incompatible looks.
4. **Never settle on the first obvious choice.** Within this single session, treat the first font, color scheme, or centered card layout that comes to mind as a baseline to test and replace unless the brief specifically calls for it. Explore alternatives rooted in the subject's physical materials, industry vernacular, and audience.
5. **Ship complete, verified craft.** Deliver responsive layouts down to 320px, all interactive states (default, hover, focus-visible, active, disabled, loading, empty, error), verified WCAG 2.2 AA and APCA-W3 contrast, and clean CSS specificity without announcing basic compliance as a feature.

## Step 1: Orient and Detect Context

Before proposing visuals or editing code, perform these four quick checks on the project workspace:

- [ ] **Check for persistent design memory:** Read `DESIGN.md` (preferred), `.interface-design/system.md`, or existing CSS theme files (`@theme`, `:root` tokens) if present. Treat existing tokens as authoritative on refinements.
- [ ] **Detect the real technical stack:** Inspect `package.json` or project files (HTML/CSS, React, Next.js, Vue, Svelte, Astro, Tailwind v4, shadcn/ui). Match the project's existing stack and conventions; never assume or introduce unrequested frameworks.
- [ ] **Classify the Surface Mode:** Pick the mode from the specific screen requested, not the overall company:
  - **Persuade** (landing pages, marketing, pricing, launches): visitor decides and acts. Open with the subject's most characteristic artifact or statement. High aesthetic commitment.
  - **Operate** (dashboards, SaaS apps, editors, admin panels, settings, forms): visitor completes recurring work. Scanability, spatial hierarchy, fixed type scales, and zero decorative friction lead.
  - **Read** (documentation, articles, guides, changelogs, knowledge bases): visitor comprehends complex information. Typographic measure (60-75ch), clear navigation, and high readability lead.
  - **Experience** (portfolios, galleries, interactive showcases, brand films): visitor explores an artifact. The work dominates; navigation chrome recedes.
- [ ] **Load only the reference files needed for this task** (one level deep, relative to this skill's directory—never bulk-load unrelated references):

| Task Type | Load Immediately | Load Conditionally |
| :--- | :--- | :--- |
| **Any UI code edit or polish** | `references/craft-floor.md` | `references/ai-tells-and-critique.md` (for unslop/review) |
| **New Persuade / Experience page** | `references/craft-floor.md`, `references/color-and-type.md` | `references/motion-and-interaction.md`, `references/ai-tells-and-critique.md` |
| **New or refactored Operate / Read UI** | `references/craft-floor.md`, `references/operate-and-read.md` | `references/color-and-type.md`, `references/motion-and-interaction.md` |
| **UI audit, critique, or unslop pass** | `references/ai-tells-and-critique.md`, `references/craft-floor.md` | `references/motion-and-interaction.md` (if animations exist) |
| **Creating or updating `DESIGN.md`** | `references/design-md-contract.md`, `references/color-and-type.md` | `references/operate-and-read.md` (for product token sets) |

## Step 2: Two-Pass Design Plan (Required for New Surfaces and Redesigns)

Skip this step for narrow bug fixes or micro-refinements. For any new page, component system, or full redesign, execute two disciplined passes before writing code:

1. **Pass 1 — Domain Exploration & Compact Token Plan:**
   - Name the **user**, the **core job** of this screen, and the **Surface Mode**.
   - Anchor in the real world: list 4-5 physical materials, visual references, or domain terms specific to this subject (never empty labels like "clean, modern, sleek").
   - Define **one memorable signature**—the single focal moment, structural layout move, or interactive detail that earns attention while everything around it stays quiet.
   - Lock a compact token plan: 5-7 named OKLCH color roles (`surface-0`, `surface-1`, `ink-primary`, `ink-secondary`, `ink-muted`, `accent`, `accent-ink` with domain-meaningful aliases), 1-2 SIL OFL typefaces with exact scale roles, spacing rhythm, radius hierarchy, and alignment strategy.
   - Describe 2-3 distinct structural layout concepts in 1-2 concise lines each (avoiding centered-hero + 3-card defaults unless justified) and commit to the strongest one.
2. **Pass 2 — Pre-Build Self-Critique:**
   - Test your own plan: *If I stripped the brand name out of this plan, could it belong to any generic template in another industry?* Identify any generic default (palette, font, card grid, eyebrow chrome, vague CTA copy), revise it to reflect the real subject, and state in 1-2 lines what changed and why.
   - If Node.js is available, verify planned foreground/background OKLCH pairs deterministically before writing CSS by running `<skill-dir>/scripts/contrast.mjs` (resolving `<skill-dir>` to the directory containing this `SKILL.md`, regardless of current working directory).

## Step 3: Build With Real Content and Structural Discipline

- Write real, domain-accurate copy in plain active voice—never `Lorem ipsum`, never vague placeholder labels (`"Submit"`, `"Learn more"`, `"Feature 1"`). Every written element does exactly one job.
- Define all colors, type sizes, spacing, radii, shadows, and durations as CSS custom properties (`:root` or Tailwind v4 `@theme`) first, then build components strictly from those tokens.
- Keep CSS selector specificity flat and predictable (prefer semantic tokens and `@layer` over deeply nested element selectors that collide on section spacing).
- Honor **Chanel's rule of restraint**: before declaring the build done, inspect every visual element and remove one unnecessary ornament, border, badge, or animation that does not encode meaning.

## Step 4: Bounded Verification and Memory Persistence

Verification uses a **strictly bounded budget**—never run open-ended self-QA loops that churn code or waste tokens:

1. **Deterministic Verification (When Tools Exist):**
   - Run `<skill-dir>/scripts/contrast.mjs` on every text/surface and button/ink color pair to confirm WCAG 2.2 AA (>=4.5:1 body, >=3:1 large/UI) and APCA-W3 (|Lc| >= 75 body, >= 60 fluent/UI).
   - If Playwright or a browser MCP tool is available, render the built UI at **mobile (390x844)** and **desktop (1440x900)**, run `runDesignSenseAudit` from `<skill-dir>/scripts/audit.mjs` via `page.evaluate`, and capture screenshots.
2. **Two-Stage Critique & Surgical Patching:**
   - **Stage A (Visual Inspection):** Examine the rendered screenshots (or full visual hierarchy if headless) strictly as a first-time user—checking 50 ms clarity, visual focal point, spacing rhythm, overflow, contrast, and typography crops before touching code.
   - **Stage B (Surgical Fix Pass):** Translate diagnosed defects into **one batched, localized patch**—never regenerate the whole file (full rewrites break already-passing constraints). Confirm with **at most one final screenshot/audit pass**.
3. **Pre-Flight Craft Check:** Run the four fast checks from `references/ai-tells-and-critique.md` (*Swap, Squint, Signature, Token*).
4. **Persist `DESIGN.md`:** On multi-page projects or new visual systems without a `DESIGN.md`, offer once at the end to save the locked tokens and rationale into a spec-valid `DESIGN.md` using `references/design-md-contract.md`.
