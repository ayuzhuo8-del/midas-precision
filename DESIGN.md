---
version: alpha
name: IIK × Huizhou Midas Precision Design System
description: Swiss/Linear industrial precision design language governed by ibelick UI Skills (baseline-ui, fixing-motion-performance, fixing-accessibility, fixing-metadata).
colors:
  obsidian-bg: "#09090b"
  obsidian-surface: "#111114"
  obsidian-elevated: "#18181b"
  obsidian-foreground: "#f4f4f5"
  obsidian-muted: "#a1a1aa"
  paper-bg: "#ffffff"
  paper-subtle: "#fafafa"
  paper-foreground: "#09090b"
  paper-muted: "#52525b"
  hairline-light: "#e4e4e7"
  accent-brass: "#c9a65d"
  accent-brass-dark: "#8f6b29"
typography:
  sans:
    fontFamily: "Plus Jakarta Sans, Noto Sans SC, sans-serif"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
rounded:
  base: "6px"
---

## Overview

IIK × Huizhou Midas (`https://www.iikunm.online/`) is a factory-direct precision CNC machining and 500T hydraulic deep-drawing portal for global OEM buyers. Its visual language pairs matte obsidian and Swiss alabaster surfaces with 1px structural hairlines, real unretouched shop-floor photography, and one restrained machined-brass accent.

## Colors

- Limit brand accent usage to a single machined-brass ramp (`{colors.accent-brass}` on dark surfaces, `{colors.accent-brass-dark}` on light surfaces).
- Alternate dark matte obsidian (`{colors.obsidian-bg}` / `{colors.obsidian-surface}`) and light studio surfaces (`{colors.paper-bg}` / `{colors.paper-subtle}`) separated by 1px borders.
- Never introduce competing secondary brand hues, purple/multicolor gradients, or glowing status rings.

## Typography

- Apply `text-wrap: balance` to all headings (`h1`–`h4`) and `text-wrap: pretty` to body paragraphs.
- Apply `font-variant-numeric: tabular-nums` to all KPI counters, tolerance cells, machine counts, and lead-time metrics.
- Reserve `{typography.mono.fontFamily}` for engineering specs, tolerances, machine IDs, and tab controls.

## Layout

- Use `100dvh` instead of `100vh` for full-height hero sections.
- Respect `env(safe-area-inset-bottom)` on fixed mobile bars.
- Use a fixed z-index scale (`--z-base: 1`, `--z-sticky: 40`, `--z-bar: 50`, `--z-modal: 60`).

## Shapes

- Use `{rounded.base}` (`6px`) for primary buttons, inputs, tabs, and framed stage cards.
- Use crisp 1px structural borders and subtle top-edge inner highlights instead of heavy drop shadows or large `backdrop-filter` glass blurs.

## Motion & Accessibility

- Keep interaction feedback strictly within `140ms–180ms ease-out`, animating only `transform`, `opacity`, and small local border/color states.
- Never animate `filter`, `width`, `height`, or layout properties; honor `@media (prefers-reduced-motion: reduce)`.
- Provide a skip link, visible `:focus-visible` outlines, and modal focus-entry + focus-restore on Lightbox and Legal dialogs.
- All imagery across the homepage must be 100% real unretouched Huizhou shop-floor photography or production video.
