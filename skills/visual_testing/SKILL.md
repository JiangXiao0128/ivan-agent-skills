# Visual Testing（摘取适配版）

## Source, license, sync status

- Adapted on 2026-12-17 from petrkindlmann/qa-skills, visual-testing skill (https://github.com/petrkindlmann/qa-skills), MIT License, Copyright (c) 2026 Petr Kindlmann, upstream commit 5087a34 at audit time. Only the local Playwright baseline method is excerpted and rewritten in this adaptation's own words. Upstream SKILL.md and recipes were not copied; the other ~49 upstream QA skills are not installed.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: upstream visual-testing scored 56/100 HIGH / DO NOT INSTALL (analysis-evasion and MCP-rug-pull pattern hits in its prose). Per install rules the upstream text is not installed; this adaptation carries none of it, no scripts, and no hooks.
- Deliberately excluded: hosted visual-testing services (Chromatic, Percy, Argos CI or similar) — screenshots of the user's spaces can contain personal data (health, bookkeeping, notes, names) and are never uploaded to a third-party service. All baselines and diffs stay local. Upstream scripts and CI templates are not used.
- 同步状态：待同步 GitHub 真源（ivan-agent-skills），Codex 兼容。正文为纯 Markdown，不含任何单一 agent 宿主的专有工具名；宿主格式不同时适配外壳、不改规则。

## What this is for

Catching silent style drift in the user's web surfaces (Muse spaces, Linmiu frontend, project pages): a token change, a merged stylesheet, or a "small cleanup" that shifts layout, breaks a theme, or clips content without anyone noticing. Functional checks pass on a button rendered 2px tall; a screenshot diff does not. This skill is the regression net under the design system, not a design tool — it answers "did it change", never "is it good".

## Core principles

1. **Baseline management is the hard part.** Taking screenshots is easy; deciding what may become the new baseline is the whole discipline. An unreviewed baseline update deletes the test's value.
2. **Dynamic content causes false positives.** Dates, timestamps, live numbers, avatars, randomized content, and animation produce diffs that are not regressions. A suite that cries wolf gets ignored within a month — mask or freeze everything dynamic before capturing.
3. **Thresholds are tuned per surface, with reasons.** Start strict, observe false positives, loosen only where a named cause (font rendering, sub-pixel antialiasing) demands it, and write down why.
4. **The diff image is the evidence.** A failure report shows expected / actual / diff side by side. "Visual diff detected" without images is not a report.
5. **Same environment, or no comparison.** Rendering differs across OS, browser version, fonts, and device scale factor. Baselines are only comparable when captured in the same environment; tag baseline sets by environment and never compare across them.

## Setup (local Playwright only)

- Use Playwright's built-in screenshot comparison (`toHaveScreenshot`) against the locally served page. No external service, no upload, no account.
- Fix the capture environment: viewport sizes, device scale factor, color scheme, locale, timezone, and fonts loaded before capture. Wait for fonts and images to settle (`document.fonts.ready`, network idle or explicit readiness signal) — a screenshot mid-load is a flake generator.
- Disable animations and transitions for capture (`animations: 'disabled'`), and freeze time-dependent UI: inject a fixed date or mask clock/date elements.
- Seed deterministic fixture data for data surfaces (health/bookkeeping panels) so numbers are identical run to run; never baseline against live personal data — it changes daily and leaks into stored images.
- Capture both themes (light and dark) for every surface; theme regressions are the most common silent drift.
- Capture at the widths that matter: phone (~375), laptop (~1280–1440), and wide if the layout uses it. Component-level captures for shared pieces (cards, toolbars, glass overlays); full-page only where page composition itself is the risk, since full-page diffs are noisy.

## Masking and freezing

- Mask (cover with a solid box in the capture) anything that legitimately changes: timestamps, "updated x minutes ago", live counters, user avatars/names, random IDs, ads or third-party widgets.
- Prefer freezing over masking when the element's layout matters: fixed fixture data keeps the box honest; masking hides layout shifts inside the masked region. Mask only what cannot be frozen.
- Scrollbar presence, caret blink, and hover states: capture in a defined state (no hover, no focus) unless the state itself is under test — then capture it deliberately as its own baseline (focus ring visible, modal open, empty state, error state).

## Baseline rules (the approval gate)

- **First capture is a proposal, not a baseline.** A new baseline becomes trusted only after a human has looked at the image and confirmed it shows the intended design.
- **Updating a baseline requires human confirmation, every time.** When a diff appears: show expected/actual/diff, state whether the change is intentional (design change) or a regression (fix the code). Only on explicit confirmation is the baseline replaced — never bulk-update (`--update-snapshots` on everything) to make red go green, and never update baselines in the same step that introduced an unreviewed visual change.
- Update narrowly: the specific surface/theme/width that intentionally changed, not the whole suite. A redesign that changes everything is re-baselined surface by surface with review, not in one sweep.
- Keep baselines versioned with the code they test, in a clearly named folder; large sets go to Git LFS or stay local-only if they contain anything personal. Note in the commit/PR description which baselines changed and why.
- Delete baselines for removed surfaces; orphaned baselines rot into false confidence.

## Privacy rules for screenshots

- Screenshots of personal surfaces (health, bookkeeping, notes, reminders, people) are personal data. They stay on this machine / in the user's own repos, are never uploaded to hosted diff services, image hosts, or issue trackers, and are shared only where the user asked.
- Before any screenshot leaves the machine for any reason, inspect it: names, numbers, note text, notifications. Redact or re-capture with fixture data instead. Fixture-data captures are the default precisely so this question rarely arises.
- Diff artifacts from failed runs get the same handling as baselines; clean up stale artifacts instead of letting them accumulate.

## Running and reporting

- Run the visual suite after changes that touch shared styles, tokens, layout, or themes — and before declaring a space redesign finished. It complements, and does not replace, the accessibility_web audit and the dashboard_honest_data QA pass: those judge correctness, this one detects change.
- Report: surfaces captured (width × theme), pass/fail per surface, and for each failure the diff image plus a one-line verdict — intentional change (propose baseline update, await confirmation), regression (name the likely cause), or flake (name the dynamic element to mask/freeze). Never report "all good" for surfaces that were not captured.
- A flake is a bug in the suite: fix the mask/freeze/threshold and record the reason; do not re-run until green and move on.

## Anti-patterns

- Full-page screenshots with unmasked dynamic content.
- Pixel-perfect zero tolerance on full pages across environments (antialiasing noise drowns real diffs); strict on components, reasoned tolerance on pages.
- Baseline updates without looking at the diff; bulk regeneration after a redesign.
- Visual-testing unstable or inherently random components instead of fixing their determinism or excluding them with a stated reason.
- Comparing screenshots captured in different environments and calling the diff a regression.
- Uploading personal-surface screenshots to a hosted service for convenience.
