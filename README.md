# Design Sense (v3.0)

A lightweight (53.6 KiB), clean-slate Agent Skill built for one job: turning generic, vibe-coded websites into genuinely creative, art-directed human-grade web design, both for greenfield sites and radical visual makeovers of existing AI-built pages.

## What Changed in v3.0

- **Zero-hop creative core (`SKILL.md` 13.3 KiB):** Delivers complete art direction, cardless editorial layouts, fresh open-licensed variable typography, procedural 360-degree OKLCH color freedom, and both greenfield + makeover workflows even if an agent reads zero secondary files.
- **Zero corporate swatch anchoring:** Hardcoded blue/slate SaaS palette tables are gone, replaced by four page-scale color strategies (*Restrained, Committed, Full Palette, Drenched*) backed by hue-universal lightness envelopes verified across all 12 hues.
- **Built-in 7-pass vibe-coded makeover track:** Triages existing AI-built screens (*Heavy Slop / Light Slop / Already Strong*) and upgrades structure, spacing, color mood, copy, typography, visual media, and motion without breaking live functionality.
- **Decoupled silent safeguards:** Zero-dependency Node scripts (`contrast.mjs` + `audit.mjs`) verify WCAG 2.2 + APCA-W3 contrast, visual craft telemetry, and layout/a11y floors quietly after art direction, never throttling creativity.

## Install

- **Claude Code:** Copy `skills/design-sense` into `~/.claude/skills/design-sense` (global) or `.claude/skills/design-sense` (project).
- **Codex / Cursor / GitHub Copilot / OpenCode:** Copy `skills/design-sense` into `.agents/skills/design-sense` (invoke in Codex via `$design-sense`).
- **Gemini CLI:** Copy `skills/design-sense` into `~/.gemini/skills/design-sense`.
- **Claude.ai (Web/Desktop):** Zip *only* the inner `skills/design-sense` directory so `design-sense/SKILL.md` sits at the archive root, then upload under **Settings -> Capabilities -> Skills**.

## Verify Locally

```bash
skills-ref validate ./skills/design-sense
node ./skills/design-sense/scripts/contrast.mjs --mode display "oklch(0.955 0.008 25)" "oklch(0.280 0.095 25)"
```

## Live Showcase (`showcase/`)

Five before/after pairs (10 HTML files total) live in `showcase/`, with the two newest v3.0 pairs featured on the [live site](https://prince585.github.io/design-sense/):

1. `showcase/01-solstice-grain-mill-{without,with}.html` — Artisanal Food & Craft (*Persuade*)
2. `showcase/02-cairn-alpine-{without,with}.html` — Technical Outdoor Hardware (*Persuade / Experience*)
3. `showcase/03-sunburst-press-{without,with}.html` — Independent Print & Publishing (*Experience*)
4. `showcase/04-meridian-ledger-{without,with}.html` — Treasury & Cashflow Console (*Operate*) — **featured on site**
5. `showcase/05-cobalt-cli-docs-{without,with}.html` — Developer CLI Documentation (*Read*) — **featured on site**
