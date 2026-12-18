# Design Sense (v2.0)

A lightweight (<45 KB), open-spec Agent Skill that equips AI coding agents with brief-driven art direction, dual-verified (WCAG 2.2 + APCA-W3) OKLCH color systems, surface-mode discipline (*Persuade, Operate, Read, Experience*), persistent `DESIGN.md` memory, and bounded visual QA.

## Why Design Sense

- **Progressive disclosure by design:** Compact ~95-line `SKILL.md` router loads only the specific reference files required for the active surface.
- **Mathematically verified contrast:** Zero-dependency `scripts/contrast.mjs` checks sRGB gamut, WCAG 2.2 AA/AAA, and polarity-aware APCA-W3 (`0.0.98G-4g`) locally—catching dark-mode grays that pass WCAG while failing perceptual legibility.
- **Security-first & auditable:** Pure MIT license, zero third-party bundles, zero network calls, zero opaque binaries.
- **Portable open standard:** Strict `agentskills.io` frontmatter verified across Claude Code, `claude.ai`, OpenAI Codex, Cursor, Gemini CLI, GitHub Copilot, and OpenCode.

## Installation

- **Universal CLI:** `npx skills add <your-github-user>/design-sense --skill design-sense`
- **Claude Code:** Copy `skills/design-sense/` into `.claude/skills/design-sense/` (project) or `~/.claude/skills/design-sense/` (user).
- **Codex / Cursor / Gemini CLI / OpenCode:** Copy `skills/design-sense/` into `.agents/skills/design-sense/` (project) or `~/.agents/skills/design-sense/` (user), then restart or run `/skills reload`.
- **Claude.ai (Web / Desktop):** Zip `skills/design-sense/` (so `design-sense/SKILL.md` sits at the archive root) and upload under **Settings -> Capabilities -> Skills**.

## Live Before / After Showcase (`showcase/`)

Open any pair locally in your browser to compare identical briefs built with and without Design Sense:

1. `showcase/01-solstice-grain-mill-{with,without}.html` — Artisanal Food & Craft (*Persuade*)
2. `showcase/02-cairn-alpine-{with,without}.html` — Technical Outdoor Hardware (*Persuade / Experience*)
3. `showcase/03-sunburst-press-{with,without}.html` — Independent Print & Publishing (*Experience*)
4. *(Planned v2.1)* `showcase/04-meridian-ledger-{with,without}.html` — Dark-Mode Financial SaaS (*Operate*)
5. *(Planned v2.1)* `showcase/05-cobalt-cli-docs-{with,without}.html` — Developer CLI Docs (*Read*)
