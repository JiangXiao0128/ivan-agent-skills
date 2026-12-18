# Humanistic Glass DESIGN.md — token source of truth, lint and diff

## Source, license, audit

- Adapted 2026-12-17, adopting the DESIGN.md format from
  google-labs-code/design.md (https://github.com/google-labs-code/design.md,
  Apache-2.0, commit 326ec86 at audit): a design system as one plain-text
  file — machine-readable YAML tokens plus markdown rationale — with a CLI
  (`@google/design.md` on npm) offering `lint`, `diff`, `export` and `spec`.
  Thin adaptation only: the format and checks are upstream's; the Humanistic
  Glass values and rules are the user's own, written here in own wording.
  No upstream code or spec text is vendored into this skill directory.
- SkillSpector static scan (`--no-llm`) at install, 2026-12-17: whole-repo
  scan 100/100 CRITICAL, DO_NOT_INSTALL (51 findings) — but that scan covers
  the entire monorepo including the CLI source, its tests, CI workflows and
  unrelated bundled agent skills, none of which this skill installs. Every
  HIGH finding was inspected and is a keyword false positive (a
  path-traversal test fixture, a `secret.json` test filename, "without
  warning" spec prose, a `rules[0]` type check); the MEDIUM/LOW bulk is
  npx-install and unpinned-dependency supply-chain noise, neutralised by
  the pinning rule below. Per the high-score rule, nothing upstream is
  copied: format adopted, wording and template are own.
- Manual audit notes: the format is data, not code — YAML front matter /
  fenced YAML blocks merged into one token tree, `{path.to.token}`
  references, `@path#fragment` external references resolved from the
  DESIGN.md directory (a path escaping that directory is an error). The CLI
  is a normal npm package; treat it like any dev dependency: pin an exact
  version in the project, review the lockfile diff, never run a floating
  `npx` fetch in a context that holds credentials. `export` succeeds even
  when lint findings exist — gate on `lint` separately. Spec version is
  `alpha`; expect schema movement and re-check `spec --rules` after upgrades.
- Sync status: synced to the GitHub source-of-truth repo
  `ivan-agent-skills` (user's standing rule); aligned 2026-12-18 with
  `personal_aesthetic`. Written to be agent-neutral (Codex-compatible):
  no vendor-specific tool names in the body.

## What this skill is for

Companion to the design skills, not a replacement: `personal_aesthetic`
governs preference and adjudication (P1 Humanistic Glass main body, P2
small-element补入， grilled 2026-12-18), frontend design works inside that
boundary, liquid glass decides the floating material, this skill holds the
token values so the decisions do not drift. On any accent conflict,
`personal_aesthetic` wins and this file gets updated to match. One `DESIGN.md` per project/space
family holds the tokens (normative values) and the rationale (why), so every
later session and every agent reads the same source instead of re-deriving
the look from memory or from a passing remark.

## The template

`DESIGN.md` beside this file is the Humanistic Glass starting template:
warm porcelain light / obsidian dark following the system, glass only as
interaction overlay material over solid content, serif titles and reading /
sans UI / mono tabular numerals, one accent per mode — **wine red is the
Light (daytime) accent, Klein blue is the Dark (night) accent**
(2026-12-18 grill decision in `personal_aesthetic`; dark gold is demoted to
baroque ornament gold, dusk violet is a superseded historical candidate and
is not enabled, ink green is eliminated),
soft medium radii (controls 8–12px, panels 18px, overlays 18–20px), thin
warm-grey dividers, near-invisible shadow, balanced density with
progressive disclosure. Forbidden everywhere: black-purple gradients, glow,
large-radius card walls, whole-page glass, generic SaaS styling.

Status of the values: the rules above are settled, including the accent
roles (red by day, Klein blue by night); the hex values in the template are
contrast-checked candidates, not canon — the dark Klein blue in particular
is a lifted variant candidate (#002FA7 itself is only 1.62:1 on obsidian,
far under AA) that must pass screenshot review before freezing. The user's
written design log (Notion, Humanistic Glass v0.1 — the P1 body, originally
scoped to LT) plus the 2026-12-18 `personal_aesthetic` grill govern. When
record and template disagree, the record wins and the template gets updated;
never the reverse. Mark any value copied from a proposal rather than a
decision as candidate in the file, exactly as the template does.

## Format rules that matter in practice

- Tokens live in YAML front matter and/or fenced ```yaml blocks inside
  their sections; all blocks merge into one tree and each top-level key
  (`colors`, `typography`, `rounded`, `spacing`, `motion`, `components`)
  may be defined only once in the whole file.
- Reference other tokens with `{colors.light.surface}` syntax; references
  must resolve to a primitive value, except inside `components`, where
  composite references like `{typography.label-md}` are allowed.
- Group tokens by mode (`colors.light.*`, `colors.dark.*`) for
  theme-dependent surfaces and text; keep brand/semantic roles at top
  level. Do not mix flat hyphenated keys and nested groups that flatten to
  the same name — the linter rejects the collision.
- Sections, when present, follow the canonical order: Overview, Colors,
  Typography, Layout, Elevation & Depth, Shapes, Motion &
  Micro-interaction, Voice & Content Strategy, Components, Do's and
  Don'ts. Omit a section deliberately via the `omitted` list with a reason
  instead of leaving it silently absent.
- External references use backticked `@path#fragment` and always resolve
  from the DESIGN.md directory; keep component sticker sheets and guides
  inside that tree.

## Workflow

1. **Start a project/space family**: copy the template `DESIGN.md` into the
   project root, then adjust only what the project genuinely differs in —
   and record why in the prose, not just the token.
2. **Before building or restyling UI**: read the project's `DESIGN.md`
   first; component values come from tokens, not from memory. If a needed
   token does not exist, add it to DESIGN.md (with rationale) before using
   it in code, so the file stays the source of truth.
3. **Lint after every edit** (pinned CLI, see audit note):
   `designmd lint DESIGN.md` — the rules that catch real drift are
   `broken-ref` (unresolved token or `@`-references, error),
   `contrast-ratio` (component background/text pairs under WCAG AA 4.5:1),
   `orphaned-tokens` (colors nothing references), `missing-primary`,
   `missing-typography`, `section-order`, `unknown-key` /
   `token-like-ignored` (typos that silently drop tokens). Fix errors;
   warnings need a fix or a written reason in the file.
4. **Diff before accepting a design change**:
   `designmd diff DESIGN.md DESIGN-v2.md` reports token-level changes and
   exits non-zero when the new file has more lint errors/warnings — treat
   that as a regression gate, and read the token diff itself: a changed
   accent or radius is a design decision, not a refactor.
5. **Export when a stack needs it**: `export --format css-tailwind` (CSS
   custom properties), `json-tailwind`, or `dtcg` (W3C token JSON).
   Generated files are build artifacts; never hand-edit them back into
   being a second source of truth.
6. **Contrast beyond components**: the linter checks component pairs only.
   Muted text, text on glass over the worst-case backdrop, and both themes
   still need a manual check (compute the ratio; 4.5:1 normal text, 3:1
   large text and control edges).

## Guardrails

- A casual aesthetic remark never overwrites this file. Settled changes go
  through the user's design log first, then land here with the reason.
- One accent per mode is a token discipline too: Light `primary` is wine
  red, Dark `primary` is Klein blue (lifted candidate), and the other
  colour does not join in the same mode. Ornament gold/silver are baroque
  edge decoration tokens, never a second accent. Dusk violet and ink green
  are superseded/eliminated — do not re-enable them from old candidates;
  changing accent roles means re-grilling in `personal_aesthetic` first.
- Keep the file honest about status: candidate values labelled candidate,
  omitted sections listed with reasons, proposals not dressed as decisions.
