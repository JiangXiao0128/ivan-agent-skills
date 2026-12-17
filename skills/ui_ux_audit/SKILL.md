# UI/UX Audit — measure the render, score with one fixed table

## Source, license, audit

- Adapted 2026-12-17 from EnchStyle/ui-ux-audit-skill
  (https://github.com/EnchStyle/ui-ux-audit-skill, MIT, commit aa257c8 at
  audit), **audit side only**. Deliberately not adopted: its build mode, its
  style library / style files, product profiles, and its instruction to
  spawn a second agent for a redesign pass. Visual direction here always
  comes from the user's own design record (Humanistic Glass; see the
  `humanistic_glass_design_md` and `frontend_design` skills), never from an
  upstream style catalogue. Own-wording adaptation; no upstream text,
  references or scripts are vendored into this skill directory.
- SkillSpector static scan (`--no-llm`) of the upstream skill directory at
  install, 2026-12-17: 100/100 CRITICAL, DO_NOT_INSTALL (11 findings).
  Every HIGH finding was inspected and is a keyword false positive (mode
  tables flagged as analysis evasion; the CSS `[hidden]` attribute flagged
  as system-prompt leakage). The real risk is behavioural, below, and is
  why the upstream scripts are not vendored or run as-is.
- Manual audit of the upstream measuring script (`uicheck.py`, ~1,500
  lines, Python Playwright): no network calls of its own, no eval/exec of
  remote code, no credential or storage access. But its click census and
  keyboard walk genuinely operate every distinct control once, and it
  accepts live http(s) addresses — on a real logged-in page that can submit
  forms, toggle state, or trigger destructive actions. Hard rule inherited
  from the wishlist: **clicking measurement only on local files, a local
  dev server, or a disposable test page — never on the user's logged-in
  accounts or production data.** For anything else use `--no-walk`
  equivalents (render + measure only, no operating controls), and say so
  in the report.
- Sync status: pending sync to the GitHub source-of-truth repo
  `ivan-agent-skills`. Agent-neutral wording (Codex-compatible).

## Core idea

Most shipped-interface failures come from writing a plausible picture of
one state at one width and never looking at the render. So: measure the
render instead of reasoning about it, judge against one fixed severity
table so two audits of the same page agree, and never report a measurement
that was not taken.

## How to measure

Use the project's own browser tooling in a disposable test profile (the
`playwright_cli_testing` skill covers the pinned local setup; never the
user's logged-in browser state). If the upstream measuring script is ever
wanted, fetch it at a pinned commit, re-scan with SkillSpector
(`--no-llm`), read the diff, and run it only under the local/test-page
rule above — it is not part of this skill.

Measure, at minimum:

- **Three widths**: 360 / 768 / 1280 px (add 320 and 1440 for a pre-ship
  pass), light and dark when the page has dark styles, plus the
  attribute-switched theme if themes switch by attribute.
- **Every view**: a page that shows one view at a time (tabs, hash views)
  is measured view by view. A view that was not rendered was not measured
  — list it under Verify, never under Clean.
- **Every state**: loading, empty, error, disabled, long content. An
  empty result drawn as zeros or blank space is a finding, not a state.
- **Evidence per width**: first-screen and full-page screenshots, close-ups
  of control groups / form rows / panel edges, and each scroll area
  scrolled to its end. Actually look at them; hierarchy and crowding are
  not in the DOM numbers.
- **Keyboard walk + click census** (local/test pages only): tab order vs
  visual order, visible focus, every distinct control operated once, what
  each one actually did. Record non-GET requests the page fires.
- **Font honesty**: if the house font is unavailable in the test browser,
  fit results are provisional — a narrower stand-in hides overflow. Say
  which font drew the text; never call fit "clean" on a stand-in.
- **Baseline regression**: keep the first clean measurement; after fixes,
  re-measure and diff — a fix for one row routinely breaks another. A fix
  is finished only when a new run no longer lists it; quote the run.

No browser available: read the code, label the audit "estimates only", and
call any score provisional. Screenshots only: judge only what the image
shows, the rest goes to Verify.

## What to check (fixed codes, fixed severities)

One finding per code per page/flow, listing every occurrence, at the
highest severity any occurrence earns. Severity changes only when the
stated trigger is quoted.

**Blocker (12 pts)** — main task cannot be finished at a supported width
by touch or keyboard (control missing/covered/cut off/unreachable);
something untrue a user would act on with money, data or a decision;
destructive action with no confirmation and no undo; keyboard trap.

**Critical (8 pts)** — a common path broken or much harder for a whole
group (phone, keyboard, screen reader, low vision, touch), or a false /
contradictory statement below Blocker level. Typical codes:
`page-overflow` (sideways scroll at phone width), `content-cut-off`,
`control-obscured`, `nav-hidden` (desktop destinations unreachable on
phone), `contrast-text` (under 4.5:1, under 3:1 for large text),
`focus-missing`, `keyboard-unreachable`, `name-missing`,
`label-placeholder`, `zoom-blocked`, `colour-only`, `hover-only`,
`gesture-only`, `false-feedback` (says "Saved" when nothing saved),
`state-empty`, `figures-disagree`, `chart-axis` (bar axis not from zero,
unstated), `question-unanswered` (the page never answers what the reader
came for).

**Warning (4 pts)** — everyone can finish, but understanding, speed or
trust visibly suffers: `text-clipped`, `text-spill`, `text-overlap`,
`control-overflow`, `scroll-unexpected`, `scroll-nested`, `small-text`
(under 12px), `contrast-control` (control edge under 3:1), `focus-weak`,
`focus-order`, `target-small` / `target-touch` (under 24px crowded, under
44px on touch-first), `motion-reduce` (animation ignoring reduced-motion),
`media-unsized`, `card-rows` / `tile-baseline` (matching parts off one
line), `radius-drift`, `style-drift` (screens of one flow disagreeing),
`purpose-unclear`, `primary-action` (none, or two equal), `dead-end`
states, `stale-data`, `data-unshown`.

**Polish (1 pt, max 5 total)** — seen only on inspection: `widow`,
`label-wrap`, `shadow-drift`, `type-scale-drift`, `icon-sizes`,
`radius-nested`, `edge-near-miss`, `decoration` (glow, blur-as-default,
emoji-as-icons, gradient without a job).

Not findings: a consistent value everywhere (variation is scored, not the
value); decoration cropped on purpose with no sideways scroll; wiring a
static prototype cannot have (one unscored line under Wiring — but markup
built wrong, like a tab that is a paragraph, stays a finding); taste with
no code and no test met.

House floors are not standards: where the user's design system sets a
secondary size or control height deliberately, say so under Clean instead
of scoring it.

## Task walk

Name the page's main task and up to five questions the reader brings, in
the reader's words (from the brief and data, not the page's headings).
Walk each as the real user, as a constrained user (keyboard only, phone,
low vision), and with awkward data (empty, very long, stale). Record
completed or not, steps, hesitations. A walk item not completed — or not
checked — caps the verdict below "ready", whatever the score.

## Score and report

Score = 100 − 12·Blockers − 8·Criticals − 4·Warnings − min(5, Polish),
floored at 0. Bands: 90–100 ready to ship; 70–89 ship after fixing the top
findings; 40–69 significant rework; under 40 do not ship. Any Blocker
means do not ship. Screens forming one task are one flow with one score;
unrelated pages are scored separately, never averaged.

Report shape (full audit): score line with the arithmetic shown, verdict,
what was checked (widths, themes, states, views, screenshots viewed,
walk coverage, font/browser limits, whether clicking was allowed),
top 3 findings, findings grouped by severity, task-walk table, Verify
(what the input could not confirm, each with the code and severity it
would take), Wiring to confirm, Clean (groups checked with nothing
found), at most three questions with the assumption made. Each finding:
code, where (selector/element, widths), the measured fact, who it hurts
in one line, the smallest concrete fix. Candidates from a measuring
script are not findings until confirmed on a screenshot or in code;
unconfirmable ones are dropped or go to Verify.

Quick review (one element/symptom): first line says how many issues and
the worst; two to five findings, most severe first; no score.

## Boundaries

- Audit only. Fixing is a separate, authorised step; after any fix,
  re-measure before claiming it resolved.
- Visual-quality judgement is against the user's design record, not
  generic taste: glass outside floating chrome, a second accent, glow, or
  card-wall drift are findings here because the house rules forbid them.
- State what could not be confirmed (real screen-reader output, real
  device, touch latency, missing fonts) — a named gap beats a guessed
  pass. Never score what was not seen.
