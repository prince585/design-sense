# Contributing to design-sense

Thank you for helping improve `design-sense`. This skill follows the [Agent Skills open standard](https://agentskills.io/specification).

## Core Guidelines

1. **Teach principles, not presets.**
   Contributions to `references/design-principles.md` must explain *why* a visual decision works (hierarchy, contrast physics, rhythm, cognitive load, or motion pacing) alongside concrete structural ranges rather than hardcoded theme presets or single-look recipes.
2. **Prevent convergence across projects.**
   Avoid defaults that push unrelated domains toward identical typography, desaturated stone palettes, or repetitive layout skeletons. New guidance should widen visual range rather than narrow it.
3. **Zero third-party copying.**
   Never include copied CSS, verbatim brand palettes, copyrighted copy, or third-party assets. Inspiration must be distilled into original, transferable design principles.
4. **Keep `SKILL.md` focused and portable.**
   Keep workflow rules in `SKILL.md` concise so agent context remains light, and place deep reference guidance in `references/`. Never include local machine paths, personal API keys, environment variables, or local MCP configs.

## Testing Changes

Before opening a pull request:

1. Verify `SKILL.md` frontmatter remains valid YAML with `name: design-sense`, `description` starting with `Use when`, `license`, and `metadata`.
2. Test the updated skill on at least two contrasting prompts (for example, an expressive editorial campaign and a dense telemetry interface) to confirm it produces genuinely distinct directions and avoids generic AI defaults.
3. If you add or update an HTML comparison under `examples/`, keep it self-contained (no external asset URLs that could break offline) and verify there are no unclosed HTML tags or JavaScript runtime errors.
