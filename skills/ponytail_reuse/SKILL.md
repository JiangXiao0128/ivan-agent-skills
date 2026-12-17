# Ponytail Reuse — smallest complete change, reuse before writing

## Source, license, audit

- Adapted 2026-12-17 from DietrichGebert/ponytail
  (https://github.com/DietrichGebert/ponytail, MIT, commit c018488).
  Own-wording extraction of the core skill plus its review/audit ordering;
  no upstream text, code or assets are vendored here.
- SkillSpector static scan (`--no-llm`, whole repo) at install,
  2026-12-17: 100/100 CRITICAL, DO_NOT_INSTALL, 119 findings, 79.8%
  coverage (partial). Manual verdict: the score describes the whole
  distribution, not the extracted guidance — findings concentrate in
  benchmarks (57, incl. the one CRITICAL data-flow hit in its judge),
  tests (18), hook/plugin configs and install docs, i.e. the executable
  surface listed below as not adopted. The `skills/` markdown this
  extraction is based on produced zero findings. Per the high-score
  rule, nothing upstream is copied or run; ideas only, own wording.
- Not adopted: the hook suite (activation, mode tracking, statusline,
  subagent injection, per-agent hook configs), the npm package and
  installers, build/publish/uninstall scripts, benchmarks, the
  task-to-pr automation, and the always-on session mode. This skill is
  guidance an agent applies when relevant, not a mode that hijacks a
  session until switched off.
- Sync status: pending sync to the GitHub source-of-truth repo
  `ivan-agent-skills`. Agent-neutral wording (Codex-compatible).

## The stance

Solve the whole problem with the least new code. "Least" is measured
after scope is understood, never before: first read the task and the code
it touches, list every place the change must reach (callers, tests,
fixtures, config, exports), and note what it could break for users — data
destroyed or exposed, callers that stop working. That list is the scope.
Extra features are not scope. Laziness applies to the solution, never to
finishing the change: every caller and test the change breaks gets fixed
in the same pass.

Companion boundaries: `karpathy_discipline` owns assumptions and diff
scope, `codebase_architecture` owns module seams when a real seam is
needed, `spec_standards_review` owns formal diff review. This skill owns
the reuse decision and the lean check.

## The reuse ladder

Take the first rung that fully works; do not skip down for novelty.

1. **Does it need to exist?** Unrequested features, options and
   flexibility get skipped and named in one line. A vague request gets
   the smallest version that does the core job, with the cut list stated.
2. **Already in this codebase?** A helper, component, service or pattern
   that exists gets used the way surrounding code uses it. Search before
   writing; a second implementation of the same rule is a future bug
   where the two disagree.
3. **Standard library or platform?** Native date/number formatting,
   built-in collections, browser/UE/engine facilities — unless the
   project already has its own house version, which wins for consistency.
4. **Already-installed dependency?** Use it. Never add a dependency for
   a few lines of code; every dependency is install weight, update risk
   and audit surface (the user already gates new skills/tools on this).
5. **One clear line?** If a reader gets it at a glance, one line. A
   one-liner that needs decoding is not short, it is compressed.
6. **Otherwise, the minimum code that works**, in the structure the
   codebase already has — its layers, interfaces and conventions, not a
   new architecture for one feature.

Deletion beats addition. No wrapper, type conversion, config option or
boilerplate nobody asked for; keep values in the form the platform gives
them. Comment only the why the code cannot show, in one line. Between
equal-size options, take the one correct on edge cases.

## Never cut these

Small is not an excuse to drop: validation at trust boundaries, error
handling that prevents data loss, security checks, accessibility, the
calibration real hardware needs, or anything the user explicitly asked
for. A shortcut with a known limit is acceptable only when labelled in
code with its limit and the condition that forces an upgrade, so the next
reader inherits a decision instead of a trap.

New non-trivial logic — a branch, loop, parser, money/security path, a
whole new script — leaves one small test or assert-based self-check that
fails when it breaks. Trivial changes need none; coverage theatre helps
nobody. Bug fixes: find every caller of the touched function first, then
fix the root cause once in the shared code rather than patching each
symptom. Moved or merged code keeps its error handling and validation.

## Intensity, chosen explicitly

- **Lite:** build what was asked; name the smaller option in one line and
  let the user pick. Good when the user is exploring or the demo needs
  visible breadth.
- **Full (default):** the ladder above.
- **Ultra:** also question the request itself before building — push back
  on any part the underlying need does not justify. Reserve for when the
  user asks for that challenge or the cost of building the wrong thing is
  high; never as a default attitude toward the user's ideas.

## Lean review of a change or repo

When asked to review or audit, order findings: correct, safe, holds
under real load, tested, fast, lean. Read the connected code, not only
the diff: callers, callees, tests, and where data enters, is stored and
leaves. Judge scale against the expected load found in the repo (one
person's script vs many concurrent users) and state the assumption.

Lean findings are concrete: delete (dead code, unused options,
speculative features), reuse (name the existing helper's path), stdlib or
native instead of a new dependency, single-implementation abstraction,
near-copies that must change together, or one function doing several
unrelated jobs (split by job, never by line count). Every finding needs a
concrete case — this input leads to this wrong result — verified by
re-reading the lines; no case, no finding. A labelled shortcut is a
decision, not a finding, unless expected load already crosses its limit.

Report in plain Mandarin, numbered so the user can say "fix 2 and 5",
grouped must-fix / should-fix / nice-to-have, ending with a ship-or-fix
verdict, how many lines/dependencies could go, and one honest line about
what was not checked. Reviewing changes no code.
