# UI/UX Pro Max — design database as reference, not as taste

## Source, license, audit
- Upstream: nextlevelbuilder/ui-ux-pro-max-skill, MIT (basic open
  edition; a paid premium tier exists — not adopted, not promoted).
  Own-wording extraction of the method only; its style/palette/font
  databases, Python search scripts and sibling skills are NOT
  vendored or executed. SkillSpector static scan (`--no-llm`)
  2026-12-17 on upstream SKILL.md: 0/100 LOW SAFE. Full repo
  (32MB, Python scripts) not scanned/executed.

## What is actually useful here
The method, not the catalogue: before building, settle in writing
(1) product type and audience, (2) layout pattern, (3) palette and
type pairing, (4) chart/component choices, (5) explicit anti-patterns
for this surface — then build to that brief and check against it.
A searchable database of styles/palettes is a brainstorming aid for
step 2–4 when starting from zero (new IP page, 毕设 frontend).

## Precedence — hard rule
小帆's Humanistic Glass record governs every personal surface
(spaces, Linmiu, notebooks): warm porcelain/obsidian, glass only as
interaction overlay, serif reading/sans UI/mono numerals, one accent.
Pro Max suggestions that conflict (glassmorphism everywhere, purple
gradients, card walls, SaaS dashboards) are rejected by default and
the rejection is stated, not silently blended. For 命典/game/IP
surfaces, world canon governs; Pro Max may only supply layout
mechanics. `ui_ux_audit` owns measured auditing; `taste_calibration`
owns showcase judgement; this skill only feeds the pre-build brief.

## Anti-patterns to keep from it (own wording)
- Decide pattern/palette/type before code; changing all three
  mid-build is how AI-slop happens.
- Match chart type to data question; never decorate with charts.
- Touch targets, contrast, focus states are requirements with
  numbers, checked in `accessibility_web`, not vibes.
- One primary action per view; hierarchy by size/weight/space
  before colour.
