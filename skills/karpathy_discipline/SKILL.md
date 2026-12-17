# Karpathy Discipline — assumptions, surgical diffs, verifiable goals

## Source, license, audit

- Adapted 2026-12-17 from multica-ai/andrej-karpathy-skills
  (https://github.com/multica-ai/andrej-karpathy-skills, MIT per README and
  skill front matter; no separate LICENSE file in the clone, commit
  2c60614). The repo distils public observations by Andrej Karpathy about
  LLM coding pitfalls into four behavioural principles; only that discipline
  is extracted here, in own wording. No upstream text is vendored.
- SkillSpector static scan (`--no-llm`, whole repo) at install,
  2026-12-17: 27/100 MEDIUM, CAUTION, 8 findings, 100% coverage. Manual
  verdict: all findings are keyword false positives in prose docs
  (agent-snooping / excessive-agency patterns matching discussion of
  agent behaviour in README/EXAMPLES/CURSOR text). The repo is markdown
  plus plugin/cursor config; the scanner's "executable scripts" flag comes
  from `.git/hooks/*.sample` files, not shipped code.
- Not adopted: the Claude Code plugin / marketplace install, the Cursor
  rule file, and any instruction to append upstream text into a project's
  CLAUDE.md. Nothing upstream is executed or copied.
- Sync status: pending sync to the GitHub source-of-truth repo
  `ivan-agent-skills`. Agent-neutral wording (Codex-compatible).

## When this applies

Any non-trivial coding, refactoring, debugging or review work — the UE
demo after the Dec 19–20 exam, the graduation project, Linmiu, spaces and
scripts. Trivial, obvious, reversible edits (a typo, a rename the user
named) skip the ceremony; discipline exists to prevent expensive mistakes,
not to slow small ones. Where this overlaps `ponytail_reuse`, that skill
owns the reuse ladder and dependency choices; this one owns assumptions,
diff scope and verification. `systematic_debugging` owns root-cause work.

## 1. Surface assumptions before they become code

The common failure is silently picking one interpretation and building on
it. Before implementing, separate three buckets: what the user actually
said, what the codebase/records show, and what is being guessed. Guesses
that change the outcome get named in one line each — not as a
questionnaire (the user dislikes mechanical interrogation; one question at
a time, and only when the answer changes the work).

- Two plausible readings with different costs: present both briefly with
  the tradeoff, recommend one, and proceed on the reversible default if
  the user does not need to decide now. Record the choice where the work
  lives so it can be revisited.
- A simpler route than the one requested: say so once, with the reason,
  then follow the user's call. Pushing back is a duty; overriding is not.
- Genuine confusion (contradictory requirements, missing interface,
  behaviour nobody can explain): stop and name exactly what is unclear.
  Guessing through confusion converts a five-minute question into a
  rewrite. In exam week especially, parked ambiguity beats built-on
  ambiguity — note it and return to the exam mainline.

## 2. Smallest thing that solves the stated problem

Write the minimum that fully does the job. No features, options, config
knobs or "flexibility" nobody asked for; no abstraction wrapping a single
call site; no defensive handling for states the system cannot reach. If a
draft is several times longer than the problem warrants, rewrite it
shorter before polishing it. The check is a senior reviewer's eye: would
they ask why all of this exists? Anticipated future needs go in a note,
not in code — the demo and graduation project both suffer more from
unfinished breadth than from a missing extension point.

Simplicity is about the solution, not about skipping parts of the task:
callers, tests, fixtures and docs the change touches are part of the job.

## 3. Surgical changes only

Every changed line should trace to the request. Do not reformat, rename,
"improve" comments, or refactor neighbours while passing through — each
drive-by edit is unreviewed risk and diff noise that hides the real
change. Match the surrounding style even when a different style is
preferred; consistency inside a file beats personal taste.

Clean up only orphans the current change created (imports, variables,
helpers it made unused). Pre-existing dead code gets mentioned in one
line, not deleted, unless the user asked for cleanup. If unrelated breakage
is noticed mid-task, report it and keep the diff scoped; bundling fixes
makes verification and rollback harder.

## 4. Turn tasks into verifiable goals, then loop

Replace vague imperatives with a checkable end state before starting:
"fix the bug" becomes "a test (or repro script) that fails now and passes
after"; "add validation" becomes "these invalid inputs are rejected, these
valid ones still pass"; "refactor" becomes "the same tests pass before and
after, behaviour unchanged". For multi-step work, state a short plan where
each step names how it will be verified, then work the loop without
asking permission at every step — strong criteria are what make
independent progress safe.

Verification must be evidence, not assertion: run the test, build, or
repro; read the actual output; quote the failing line when it fails. "Should
work" is not a result. If verification cannot run (missing engine, device,
credentials), say exactly what remains unchecked instead of implying it
passed.

## Reporting

Close with what changed, what was verified and how, what was deliberately
not touched, and any assumption still open. Keep it proportionate: a small
fix gets two lines, not a ceremony. Mandarin by default for the user;
code identifiers and quoted output stay as-is.
