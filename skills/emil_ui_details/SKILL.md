# Emil UI Details — invisible correctness beyond motion

## Source, license, audit

- Adapted 2026-12-17 from emilkowalski/skills
  (https://github.com/emilkowalski/skills, MIT, commit 82d613b), mainly
  the design-engineering, break-ui and cheatsheet material. Own-wording
  extraction of the non-motion detail discipline; no upstream text or
  code is vendored here.
- SkillSpector static scan (`--no-llm`, whole repo) 2026-12-17:
  **100/100 CRITICAL, DO_NOT_INSTALL**, 18 findings, concentrated in
  instruction-override phrasing in the skill texts themselves.
  Own-wording extraction only; no upstream instruction is followed
  verbatim and nothing is installed as a plugin.
- Not adopted: the plugin/marketplace install, the newsletter and course
  funnel, library-picking endorsements, Sonner-specific guidance, and
  any "reply only with this sentence" invocation ritual. Motion timing,
  easing, gestures and reduced-motion are **not** re-specified here —
  `ui_animation` owns them and Humanistic Glass governs both skills.
- Sync status: pending sync to the GitHub source-of-truth repo
  `ivan-agent-skills`. Agent-neutral wording (Codex-compatible).

## The premise

Interfaces feel right when dozens of individually invisible decisions are
correct at once; each wrong one is barely noticeable, the aggregate is
the difference between polished and slop. This skill is the checklist for
those decisions on the user's spaces, notebooks, demo UI and graduation
project frontend. It complements `ui_ux_audit` (measured audit),
`accessibility_web` (WCAG), `dashboard_honest_data` (truthful data) and
`taste_calibration` (showcase surfaces).

## Numbers, dates, language

- Changing numbers use tabular figures so digits do not jitter and
  columns stay aligned; counts, money and dates are formatted with the
  locale-aware formatter, never raw values, and null is guarded instead
  of rendering `NaN`/`undefined`.
- Relative time ("3 days ago") switches to an absolute date after about
  a week; old timestamps in relative form stop meaning anything.
- Plurals go through a plural-rules mechanism or per-count strings —
  "1 members" is a shipped bug, not a nit. In Mandarin surfaces the same
  care applies to units and measure words.
- Large headings take slightly tighter tracking; body text is capped
  near 65 characters per line. Reading text stays full-ink, not small
  grey (house rule, repeated because templates keep violating it).

## Layout that survives real data

Demo data is chosen to flatter the design; production data is not. Before
calling a component done, feed it the realistic worst case through the
same data boundary the demo uses (fixture, props, API stub) — never by
hand-editing markup to force a break:

- Long and one-letter names, unbreakable emails/URLs, missing optional
  fields, counts of exactly 0 and 1, huge counts, long labels from data
  or translation, non-Latin text, emoji-first names, broken avatar
  images, empty and thousand-row lists. Values must be plausible or
  schema-backed; a 5,000-character string proves nothing, and "no length
  limit found" is itself a finding.
- The usual causes: flex/grid children refusing to shrink (text column
  needs `min-width: 0`, avatars/icons/badges/actions need
  `flex-shrink: 0`), missing `overflow-wrap: anywhere` on emails, badges
  wrapping, trailing actions pushed off-screen, tight line-height
  clipping tall scripts, initials built by naive string splitting
  instead of grapheme clusters.
- Decide per field: wrap what identifies, truncate secondary metadata
  (middle-truncate file names and paths, whose differences live at the
  end), clamp card previews, never truncate numbers or dates. Truncated
  text always keeps a way to read the full value.
- Check at the real container width, a phone width, 200% zoom, and both
  themes. Report breaks worst-first with severity, the value that caused
  it, and the fix location; list what held up too. Fix on request, then
  re-check the kind-data state so the fix did not regress it. Keep the
  worst-case fixture as the regression test; any demo/worst-case toggle
  stays dev-only.

## Component defaults and cohesion

- Good defaults beat options: a component should look and behave right
  with zero configuration, because most uses never customise. Friction
  to adopt (required providers, mandatory setup) is a design cost.
- Cohesion is a value: radius, spacing, easing family and accent usage
  should feel like one hand made them. A component that is individually
  fine but tonally foreign (playful bounce in a quiet notebook) is a
  defect.
- Press feedback starts on pointer-down, not release; hover-only
  affordances get a touch equivalent; sticky hover states on touch,
  tap-highlight flashes, viewport-height bugs and input-zoom are checked
  on a real phone width, not assumed away.
- Gradient fades use eased multi-stop gradients so no visible edge
  appears; shadows on floating chrome stay soft and warm-tinted per
  house style rather than hard black borders.

## Review format

Reviewing UI code, report one row per issue: before, after, why — so each
fix reads across a single line and the reason survives. Severity order:
broken (unreadable, unreachable, wrong data), ugly (readable but visibly
wrong), fragile (fine now, one realistic step from breaking). Decisions
with two right answers (truncate vs wrap, paginate vs virtualise) are
listed separately with a recommendation instead of being silently made.

## Verify like a sceptic

- Revisit the next day with fresh eyes; timing and spacing errors that
  were invisible while building show up after distance.
- Slow motion to a fraction of speed to inspect origin, sync between
  properties, and easing — then confirm at full speed, because slow
  playback flatters long durations.
- Interrupt everything halfway: toggle, dismiss and re-trigger rapidly;
  anything that jumps, restarts or ignores input is a finding (mechanics
  in `ui_animation`).
- Corrections the user makes repeatedly become written rules with their
  reason in the project DESIGN.md, so the next session does not repeat
  the mistake. That loop — correction to rule — is how taste compounds.
