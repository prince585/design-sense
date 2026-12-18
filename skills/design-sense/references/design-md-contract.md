# Persistent Design System Contract (`DESIGN.md`)

Load this reference when initializing, updating, or exporting a project's persistent visual identity. This contract follows Google Labs' open `DESIGN.md` specification so any coding agent can read, lint, diff, and export the project's visual system deterministically across sessions.

## 1. Canonical `DESIGN.md` Structure

Combine normative YAML frontmatter tokens with concise Markdown prose explaining *why* choices exist and *how* to apply them. Keep sections in this exact canonical order (omit unused optional sections cleanly):

1. `## Overview`
2. `## Colors`
3. `## Typography`
4. `## Layout`
5. `## Elevation & Depth`
6. `## Shapes`
7. `## Motion & Micro-interaction`
8. `## Voice & Content Strategy`
9. `## Components`
10. `## Do's and Don'ts`

## 2. Spec-Valid `DESIGN.md` Starter Template

```markdown
---
version: "alpha"
name: "<Project or Brand Name>"
description: "<One-sentence visual identity and Surface Mode summary>"
colors:
  light:
    surface-0: "oklch(0.985 0.004 255)"
    surface-1: "oklch(0.958 0.006 255)"
    primary: "oklch(0.195 0.015 255)"
    secondary: "oklch(0.425 0.015 255)"
    muted: "oklch(0.510 0.012 255)"
    accent: "oklch(0.495 0.145 255)"
    accent-ink: "oklch(0.985 0.004 255)"
  dark:
    surface-0: "oklch(0.155 0.010 255)"
    surface-1: "oklch(0.195 0.012 255)"
    primary: "oklch(0.935 0.006 255)"
    secondary: "oklch(0.850 0.010 255)"
    muted: "oklch(0.770 0.012 255)"
    accent: "oklch(0.765 0.115 250)"
    accent-ink: "oklch(0.145 0.012 255)"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  body:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "32px"
  xl: "64px"
motion:
  ui-fast:
    duration: "160ms"
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  panel-enter:
    duration: "240ms"
    timingFunction: "cubic-bezier(0.32, 0.72, 0, 1)"
components:
  button-primary:
    backgroundColor: "{colors.light.accent}"
    textColor: "{colors.light.accent-ink}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
---

## Overview
- **Surface Mode:** Operate / Persuade / Read / Experience
- **Domain World:** <3-5 concrete physical or cultural references>
- **Signature Element:** <The one visual/interaction touch unique to this product>

## Colors
Explain the emotional intent of each color role and strict usage rules (60/30/10, dark tonal elevation, WCAG 2.2 AA + APCA-W3 verified).

## Typography
State display vs. body roles, fixed vs. fluid scaling choice, and tabular-nums usage.

## Layout
Document container max-widths, grid proportions, sidebar width, and section density contrast.

## Elevation & Depth
Document light-mode hue-matched layered shadows vs. dark-mode tonal surface steps.

## Shapes
Document concentric radius hierarchy (`child <= parent - padding`).

## Motion & Micro-interaction
Document frequency limits (`<= 300ms`), easing curves, and reduced-motion behavior.

## Voice & Content Strategy
State brand tone, CTA verb conventions, and error/empty-state rules.

## Components
Record measured canonical patterns used 2+ times (height, padding, radius, states).

## Do's and Don'ts
List 3-5 project-specific positive choices and 3-5 anti-patterns to reject on future PRs.
```

## 3. CLI Validation & Toolchain Export

When Node.js / `npx` is available in the user's project, validate and export `DESIGN.md` cleanly:

- **Lint tokens, references, and WCAG contrast:** `npx @google/design.md lint DESIGN.md` (or `npx -p @google/design.md designmd lint DESIGN.md` on Windows PowerShell).
- **Detect regressions across edits:** `npx @google/design.md diff DESIGN.md DESIGN-v2.md`.
- **Export directly to Tailwind v4 `@theme`:** `npx @google/design.md export --format css-tailwind DESIGN.md > theme.css`.
- **Export to W3C DTCG JSON:** `npx @google/design.md export --format dtcg DESIGN.md > tokens.json`.

## 4. Tailwind v4 & shadcn/ui Mapping Convention

When working in Tailwind v4 + shadcn/ui projects, map your verified OKLCH tokens into semantic surface/foreground pairs inside `:root` and `.dark`, then expose utility classes via `@theme inline`:

```css
:root {
  --radius: 0.5rem;
  --background: oklch(0.985 0.004 255);
  --foreground: oklch(0.195 0.015 255);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.195 0.015 255);
  --primary: oklch(0.495 0.145 255);
  --primary-foreground: oklch(0.985 0.004 255);
  --muted: oklch(0.958 0.006 255);
  --muted-foreground: oklch(0.425 0.015 255);
  --border: oklch(0.880 0.008 255);
}
```
