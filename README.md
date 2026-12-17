# design-sense

An installable [Agent Skill](https://agentskills.io/home) built to stop AI-generated websites, landing pages, apps, dashboards, and videos from defaulting to generic templates, recycled layouts, and sterile palettes.

## Why This Exists

Without visual direction, coding agents tend to generate the same dark SaaS gradient or safe pale-stone layout regardless of whether the product is an artisan flour mill, an alpine telemetry rig, or a printmaking studio.

`design-sense` forces a deliberate two-stage workflow before any markup, styling, or motion code is written:

1. **Stage 1 — Project Diagnosis:** Identify the project's concrete purpose, audience & viewing environment, emotional tone, and real constraints (density, platform, latency/readability needs).
2. **Stage 2 — Committed Design Direction:** Read [`references/design-principles.md`](references/design-principles.md) and commit in writing to a cohesive direction covering mood & surface feel, typographic approach, spacing rhythm, colour strategy, and layout/frame structure—without imitating third-party brands or copying external designs.

## Repository Structure

```text
design-sense/
├── SKILL.md                        # Skill definition, trigger rules, and workflow gate
├── references/
│   └── design-principles.md        # First-principles rules for colour, type, rhythm, layout, and motion
├── examples/                       # Side-by-side single-file HTML comparisons (with vs. without skill)
│   ├── 01-solstice-grain-mill-without.html
│   ├── 01-solstice-grain-mill-with.html
│   ├── 02-cairn-alpine-without.html
│   ├── 02-cairn-alpine-with.html
│   ├── 03-sunburst-press-without.html
│   └── 03-sunburst-press-with.html
├── CONTRIBUTING.md
├── LICENSE
└── .gitignore
```

## Installation

### Using the Agent Skills CLI

```bash
npx skills add prince585/design-sense
```

### Manual Installation

Clone this repository directly into your agent's skills directory:

```bash
# Global (cross-tool) skills directory
git clone https://github.com/prince585/design-sense.git ~/.agents/skills/design-sense

# Or project-local skills directory
git clone https://github.com/prince585/design-sense.git .agents/skills/design-sense
```

Depending on your tool, you can also clone into `.claude/skills/design-sense` (Claude Code) or `.gemini/skills/design-sense` (Gemini CLI / Antigravity).

## Examples

The [`examples/`](examples/) folder contains three self-contained, single-file HTML A/B pairs generated under identical prompts—one **without** the skill and one **with** `design-sense`:

| Domain | Without Skill | With `design-sense` |
| --- | --- | --- |
| Heritage stone-milled flour & baking craft | [`01-solstice-grain-mill-without.html`](examples/01-solstice-grain-mill-without.html) | [`01-solstice-grain-mill-with.html`](examples/01-solstice-grain-mill-with.html) |
| Alpine telemetry & route instrumentation | [`02-cairn-alpine-without.html`](examples/02-cairn-alpine-without.html) | [`02-cairn-alpine-with.html`](examples/02-cairn-alpine-with.html) |
| Risograph & multi-ink print studio | [`03-sunburst-press-without.html`](examples/03-sunburst-press-without.html) | [`03-sunburst-press-with.html`](examples/03-sunburst-press-with.html) |

Open any file directly in a browser to inspect the visual difference.

## Contributing

Contributions are welcome. Please read [`CONTRIBUTING.md`](CONTRIBUTING.md) first so additions remain principle-based, portable, and original.

## License

MIT License — see [`LICENSE`](LICENSE).
