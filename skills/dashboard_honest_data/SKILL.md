# Dashboard Honest Data（摘取适配版）

## Source, license, sync status

- Adapted on 2026-12-17 from abdiraimov-otabek/dashboard-design-skill (https://github.com/abdiraimov-otabek/dashboard-design-skill), MIT License, Copyright (c) 2026 Otabek Abdiraimov, upstream commit 16253ae at audit time. Only the honest-data principles are excerpted and rewritten in this adaptation's own words. Upstream SKILL.md and reference files were not copied.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: upstream skill scored 50/100 MEDIUM / CAUTION (analysis-evasion and MCP-rug-pull pattern hits). Manual audit note: the upstream text also contains a promotional sign-off block instructing the agent to append advertising links for the author's products after finished work. That block is deliberately **not** carried over — no skill installed here appends ads to replies. The data-honesty principles themselves are sound and are rewritten below.
- Visual style is not taken from upstream. All surfaces follow the user's Humanistic Glass design record (warm porcelain light / obsidian dark, glass only as floating interaction material, one restrained accent); upstream tokens, layouts, playbooks, snippets, and house style are not installed. Nothing here runs automatically; no upstream scripts are used.
- 同步状态：待同步 GitHub 真源（ivan-agent-skills），Codex 兼容。正文为纯 Markdown，不含任何单一 agent 宿主的专有工具名；宿主格式不同时适配外壳、不改规则。

## What this is for

Data surfaces that must not lie: the health notebook, the bookkeeping notebook, project/feature overviews, and any chart, KPI card, or trend shown to the user. The design question is never "does it look like a dashboard" but "can every number on this screen be trusted at a glance".

## First principles

- **One question per screen at first glance.** A screen answers its main question in about three seconds without hovering; detail lives one interaction deeper. Every element answers the question, flags a problem, or leaves.
- **Quiet until something is wrong.** Healthy data is neutral; warm/bright color is reserved for what needs attention. If everything is highlighted, nothing is.
- **A number means the same thing everywhere.** The same quantity shown twice agrees exactly, and is claimed once. Two different answers to one question on one screen is a defect, however pretty.
- **Estimates are labelled as estimates**, with their basis reachable (tooltip or footnote), never dressed as measurements.

## Honest numbers

- **No record is not zero.** A day with no entry is missing data: show `—`, a gap in the line, or an explicit "no record" state. Never plot it as 0, never average it in as 0, never let it drag a trend. (Health notebook rule: 无记录日不按 0 计.)
- **Small samples do not get loud percentages.** A change on a tiny base reads as counts ("was 1", "2 of 3 days"), in neutral color — never a red −100% off a base of one. As a rule of thumb, bases under about 5 show counts, not rates; rates on small-but-real bases carry their denominator.
- **Precision matches the decision.** Cards show rounded values; exact values live in the tooltip/detail. Compact forms truncate, never round up into a bigger claim. Percentages below 0.1% read `<0.1%`, not `0%`.
- **Tabular figures, aligned decimals** in columns and KPI tiles, so digits do not jitter between updates and magnitudes compare by eye.
- **Every headline number answers "compared to what"** with exactly one baseline: previous period (same elapsed span), target, normal range, or history. No baseline, no delta.
- **Goal beside the number.** A target metric shows value, goal, and what remains on the same tile (e.g. protein 132 / 160–180 g, 还差 28 g 到下限), not in a separate legend hunt.
- **Delta color follows meaning, not sign.** Lower-is-better metrics (cost, weight trend toward target, error rate) flip the good/bad colors; neutral metrics (volume, count of records) stay grey. Red/green never carry the meaning alone — sign, arrow, or words repeat it.

## Honest curves

- **Axes tell the truth.** Bar charts start at zero. Line charts may truncate only when the truncation is visible and labelled, and never to exaggerate a wiggle into a trend. The y-range is chosen before seeing which story it tells.
- **Gaps stay gaps.** Missing days break the line or show as hollow markers; interpolation across a gap, if used at all, is dashed and labelled as interpolated. Never silently connect across missing data.
- **Unfinished periods look unfinished.** Today-so-far, the current week, a partial sync: dashed line / hatched bar / "截至目前" label. A partial period is never compared against a full one without saying so.
- **Comparison series is visually subordinate** (grey or dashed); the current series carries the accent. Intensity grows toward the problem, never toward "good".
- **Smoothing is disclosed.** A rolling average says its window ("7 日均值"); raw points remain visible or one toggle away. Smoothing never hides the only bad day.
- **Target bands, not target lines,** when the goal is a range (体脂 15–18%, 蛋白 160–180 g): draw the band, plot the point against it.
- **Outliers are shown, not clipped away.** If a scale must clip, mark the clipped point with its real value.

## States every panel must have

Design and verify each state; a panel seen only in its happy state is unfinished:

- **Empty** (no data yet): says what will appear here and how to add the first record; never a fake 0, fake chart, or sample data dressed as real.
- **Tiny data** (1–2 records): counts and plain words, no trend line pretending to be a trend, no percentage change.
- **Loading**: skeleton or quiet placeholder in the panel's real shape; numbers never flash a wrong value first.
- **Stale** (old data while new loads, or sync behind): old values stay visible but labelled with their as-of time ("数据截至 12-16 09:00"); stale is never presented as current.
- **Error**: what failed, what is still trustworthy, and the retry path. An error in one panel does not blank the screen or zero the others.
- **Sample/demo data**, if ever shown, is watermarked as sample everywhere it appears.

## Layout discipline (within Humanistic Glass)

- Hierarchy: header (title, range, filter) → headline numbers → main view → breakdowns → detail. Most important top-left; the headline numbers and anything needing attention fit the first screen.
- Width grows with the screen: more columns and breathing room, never a narrow column floating in emptiness on a wide display; on phone, stack by importance, not by desktop order.
- Cards in a row hold comparable amounts of content; a half-empty card is a layout bug.
- Controls are calm and custom-feeling: segmented ranges, a real date-range picker, filters that show their active state. Density serves reading: this is a personal notebook, not a trading terminal.
- Motion has a job: show what changed or where something went. Numbers land at their final value (no count-up theatre), charts morph rather than redraw from nothing, nothing loops on a settled screen, reduced-motion turns it off.

## QA pass before calling it done

1. **Known totals first.** Seed a fixture with hand-computed expected values (including a missing day, a tiny base, a partial period) and check the screen reproduces them exactly. Numbers before pixels.
2. **Three widths, real screenshots**: wide desktop (~1440 or wider), laptop/tablet middle, phone (~375). Look at the actual screenshots: overflow, clipped labels, half-empty cards, deltas wrapping, charts legible at phone width.
3. **Both themes.** Every state above, in light and dark. Contrast per the accessibility_web skill.
4. **Salience test.** Squint: does the eye land on what needs attention, or is the problem the palest thing on screen?
5. **Consistency sweep.** Same number everywhere agrees; every delta has its baseline; every estimate labelled; no zero where data is missing; no percentage on a tiny base.
6. **State sweep.** Force empty, tiny, stale, and error states and look at each. If a state cannot be forced, say so — do not claim it was checked.

## Critique order

When reviewing an existing data screen, report in this order: honesty problems first (numbers that disagree, missing-as-zero, misleading deltas or axes), then salience, then hierarchy, then text (sentences where shape or a label would do), then polish. Each issue names the element, what the reader currently concludes, and the fix. A beautiful screen with two answers to one question is not good; an honest screen that reads like a report still needs work, but honesty is fixed first.
