# Unslop — redesign pass for AI-template-looking UI

## Source, license, audit
- Adapted from heydamir/unslop by Damir Sokolovsky (@heydamir),
  CC BY 4.0 — credit and link required in any adaptation:
  https://github.com/heydamir/unslop. Own-wording extraction;
  upstream text, examples and scripts not vendored or executed.
  SkillSpector static scan (`--no-llm`) 2026-12-17: 45/100
  MEDIUM CAUTION (executable snapshot script present upstream;
  not adopted).

## Method (own wording)
Treat a generated screen like a design-director redline, in passes,
structure before decoration:
1. **Character brief first.** What world does this product live in,
   who is it for, what should it feel like in one sentence? No
   brief, no redesign — otherwise you swap one template for another.
2. **Find the tells.** Purple/blue gradients, glow, emoji labels,
   uneven spacing, generic hero + three cards, stock icon rows,
   grey small text, identical radius everywhere. List them with
   locations before touching anything.
3. **Structure pass.** Hierarchy, grouping, alignment, one primary
   action. Most slop is layout, not colour.
4. **Type and spacing pass.** Real type scale, line length caps,
   consistent spacing rhythm, tabular numbers where data lives.
5. **Surface pass last.** Colour, radius, shadow, imagery — under
   Humanistic Glass tokens for 小帆's surfaces (warm porcelain /
   obsidian, one accent, glass only as overlay). Unslop never
   overrides the written design record; it removes template tells
   within it.
6. **Before/after evidence.** Screenshot both, name what changed
   and why. A redesign that cannot explain itself is redecoration.

## Boundaries
- Showcase/marketing surfaces: pair with `taste_calibration`.
  Tools/dashboards: restraint wins, `dashboard_honest_data` governs.
- Do not import upstream example layouts or its prescribed hero
  patterns; the point is a character of its own.
