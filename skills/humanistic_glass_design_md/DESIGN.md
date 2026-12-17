---
version: alpha
name: Humanistic Glass
description: >-
  Warm porcelain light / obsidian dark, following the system theme by default.
  Editorial serif reading with quiet sans UI and mono numerals; glass is an
  interaction material for floating chrome only, content sits on solid
  surfaces. One accent at a time. Hex values below are CANDIDATE starting
  points (contrast-checked 2026-12-17), not settled canon: the settled record
  is the user's Notion design log; replace values there first, then here.
colors:
  primary: "#7A1E2B"
  on-primary: "#FFFFFF"
  accent-gold: "#7D6228"
  accent-violet: "#5B4A6E"
  light:
    surface: "#F7F3EC"
    surface-container: "#FFFFFF"
    on-surface: "#2B2620"
    on-surface-muted: "#5C554B"
    outline: "#D8D0C2"
  dark:
    surface: "#1C1A17"
    surface-container: "#262320"
    on-surface: "#EDE8DF"
    on-surface-muted: "#B8B0A4"
    outline: "#3A362F"
    primary: "#D98A94"
    on-primary: "#1C1A17"
    accent-gold: "#C9A959"
    accent-violet: "#B3A3C7"
typography:
  headline-lg:
    fontFamily: "Iowan Old Style, Palatino Linotype, Palatino, Georgia, Songti SC, STSong, serif"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
  headline-md:
    fontFamily: "Iowan Old Style, Palatino Linotype, Palatino, Georgia, Songti SC, STSong, serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.3
  body-reading:
    fontFamily: "Iowan Old Style, Palatino Linotype, Palatino, Georgia, Songti SC, STSong, serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.7
  body-ui:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
  label-md:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
  numeral:
    fontFamily: "SF Mono, ui-monospace, Menlo, Consolas, monospace"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: "tnum"
rounded:
  sm: 8px
  md: 12px
  lg: 18px
  xl: 20px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  gutter: 20px
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
  surface-exit:
    duration: 140ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.3, 0, 1, 1)"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 10px
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 10px
  card:
    backgroundColor: "{colors.light.surface-container}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.lg}"
    padding: 20px
  card-dark:
    backgroundColor: "{colors.dark.surface-container}"
    textColor: "{colors.dark.on-surface}"
    rounded: "{rounded.lg}"
    padding: 20px
  floating-toolbar:
    backgroundColor: "{colors.light.surface-container}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.xl}"
    padding: 8px
---

# Humanistic Glass

## Overview

A humanist editorial surface with optical restraint: warm porcelain in light
mode, obsidian grey in dark mode, following the system theme unless the user
pins one. Content is solid and calm; glass appears only where a surface
floats above content to be operated. Density is balanced, detail is revealed
progressively, and every screen separates its jobs instead of merging them.

## Colors

One accent at a time. Burgundy wine red is the default accent; dark gold is
a highlight only, never a second accent beside burgundy; dusk violet is an
alternative theme, not an addition. Neutrals are warm in both modes — no
blue-grey SaaS neutrals, no black-purple gradients, no glow. Dividers are
thin warm-grey lines (`outline`), shadows are barely-there. Candidate hex
values in the token block were contrast-checked on 2026-12-17 (body text
13.6:1 light / 14.2:1 dark; muted 6.7:1 / 8.1:1; burgundy on porcelain
9.3:1; white on burgundy 10.3:1) and stay candidates until the user's design
log settles them.

## Typography

Serif for titles and reading, sans for UI chrome, mono with tabular figures
for numbers, IDs and indices. Chinese text uses Songti-class serif for
reading and PingFang-class sans for UI. Do not set long reading text in the
UI sans, and do not set controls in serif.

## Layout

Balanced density: 16–24px rhythm, one job per surface, progressive
disclosure over showing everything. Related items group by proximity and a
thin divider before reaching for another card.

## Elevation & Depth

Depth comes from tonal layering and hairline dividers first, a very light
shadow second. Glass (translucency, blur, refraction) is reserved for
interaction overlays: floating toolbar, command palette, drawer, menu,
segmented control, temporary status. Main content, tables and long text are
always solid. Never whole-page glass, never a wall of glass cards, never
glass nested in glass beyond one level. Text on glass must keep AA contrast
against the worst-case backdrop, or the surface goes solid.

## Shapes

Soft medium radii: controls 8–12px, cards and panels 18px, floating overlays
18–20px. Capsule only where the control truly is a capsule. No oversized
radii; inner radius follows outer radius minus inset.

## Motion & Micro-interaction

Quick, interruptible, and quiet: state changes ~120ms, surfaces enter
~220ms decelerating and exit ~140ms accelerating. High-frequency actions get
little or no motion. Nothing loops for decoration, nothing glows, and
`prefers-reduced-motion` replaces travel with instant state change or a
restrained fade.

## Components

Primary button carries the single accent; secondary actions are quiet
surface buttons with a hairline outline. Cards are solid with a hairline
border and near-invisible shadow. The floating toolbar is the one place
glass material is expected; its solid fallback is the design baseline.

## Do's and Don'ts

- Do follow the system light/dark theme by default, in both modes warm.
- Do keep one accent per screen; gold highlights, violet is a theme swap.
- Do put glass only on floating interaction chrome over solid content.
- Don't use black-purple gradients, glow, or neon of any kind.
- Don't build walls of large-radius cards or whole-page transparent glass.
- Don't drift into generic SaaS styling: blue-grey neutrals, equal card
  grids for everything, decoration without a job.
- Don't treat a passing aesthetic remark as settled; the written design log
  governs, and this file mirrors it.
