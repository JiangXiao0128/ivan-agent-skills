# gstack Review & Guard（摘取适配版）

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from garrytan/gstack (https://github.com/garrytan/gstack), author Garry Tan, MIT License, upstream version 1.112.0.0 at audit time. Only three ideas are excerpted and rewritten in this adaptation's own words: multi-perspective diff review, a destructive-command guard, and questioning the idea before building. Upstream SKILL.md files were not copied.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: upstream `guard` scored 0/100 LOW; upstream `review` and `office-hours` scored 100/100 CRITICAL / DO NOT INSTALL, with findings concentrated in analysis-evasion, tool-misuse, system-prompt-leakage and excessive-agency categories. Those upstream texts discuss attack patterns and agent behavior at length, which static rules flag heavily; regardless of how many are false positives, the upstream files are not installed. This adaptation carries none of that text, no scripts, and no hooks.
- Deliberately not installed: gstack setup, its compiled tools, browser, hooks, agent-config changes, telemetry, and the other 60+ upstream skills. Nothing here runs automatically; invoke by relevance and judgment.
- 同步状态：待同步 GitHub 真源（ivan-agent-skills），Codex 兼容。长安给写权限/确认 Codex skill 库路径后再同步并标注注释；在此之前本文件是唯一副本。Skill text is plain Markdown with no Muse-specific tool names in the rules below, so Codex / WorkBuddy / dsh can read it as-is; if a host's format differs, adapt the wrapper, not the rules.

## When to use which part

- Before building something new or sizable: office-hours first.
- Before merging, shipping, or handing over a diff: review panel.
- Before running any command that can destroy, overwrite, publish, or change permissions: guard check.
- Small, reversible, well-understood work needs none of the three. Ceremony is a cost; spend it where failure is expensive.

## Part 1: Office-hours — question the idea before building

Do this before writing code for a new feature, project, or tool adoption. The goal is not to talk the user out of things; it is to make sure the thing built is the thing actually needed.

1. **State the problem in one sentence, without naming a solution.** If the sentence contains a technology, rewrite it. "Users can't find X" is a problem; "we need a search service" is a guess.
2. **Who feels it, how often, how badly?** A problem felt daily by the user outranks one felt hypothetically by imagined users. Evidence beats personas: a real incident, a repeated annoyance, a measured cost.
3. **What happens if we do nothing?** Sometimes the honest answer is "nothing much", and the right move is to park it. Sometimes doing nothing compounds (data loss, deadline, drift) — name the compounding.
4. **What is the smallest version that proves value?** One screen, one command, one manual run with real data. If the smallest version is still large, the idea is probably two ideas; split it.
5. **What would make us kill it?** Decide the kill criterion before building: a date, a usage number, a failed test. Projects without kill criteria become maintenance.
6. **Check the existing shelf first.** Search what is already installed, already written, already in the repo. Rebuilding a solved problem is the most common waste.
7. **Cost the whole life, not the build.** Who maintains it, what breaks when it is stale, what does it cost to remove later. A tool that needs weekly feeding must earn weekly value.

Output: a short verdict — build now (smallest version named), park (with the trigger that would revive it), or drop (with the reason). One question at a time to the user when a fact is missing; do not run an interrogation.

## Part 2: Review panel — multi-perspective diff review

Review a diff the way several specialists would, in separate passes, so one lens does not crowd out the others. Evidence first: every finding cites the file, line, and the concrete failure it causes. No finding without a failure story.

### Passes

1. **Correctness.** Logic errors, off-by-one, wrong condition, unhandled error path, state that can desync, race between async steps, retry that double-applies. Ask: what input makes this do the wrong thing silently?
2. **Security.** Injection (SQL, shell, HTML), authz checked on the client only, secrets in code or logs, path traversal, unsafe deserialization, permissions widened "temporarily". Ask: what can an attacker or a careless caller reach through this change?
3. **Data safety.** Migrations without rollback, deletes without scope, overwrites without backup, schema change that old code cannot read during deploy. Ask: if this runs twice, or halfway, what is the state?
4. **Performance.** N+1 queries, unbounded loops over user data, loading everything to filter in memory, missing pagination, work done per-request that could be cached. Ask: what does this cost at 100x the current data?
5. **Boundary and failure modes.** Empty input, huge input, malformed input, dependency down, timeout mid-write, clock and timezone edges, encoding. Ask: where does it fail loud, and where does it fail silent? Silent is worse.
6. **Maintainability.** Duplicated logic that will drift, magic values without names, a new abstraction used once, tests that assert implementation instead of behavior. Ask: will the next reader understand why, not just what?

### Severity grading

- **Blocking:** data loss, security hole, crash or corruption on a plausible path, broken contract for existing callers. Must fix before merge; say plainly that it blocks.
- **Should-fix:** real bug on an edge path, performance cliff, missing error handling that will bite later. Fix now unless there is a dated follow-up.
- **Nit:** naming, style, minor duplication. List briefly, never let nits bury a blocking finding, never block on a nit.

### Review discipline

- Read the diff plus the surrounding code it touches; a diff reviewed in isolation hides contract breaks.
- Check what the change claims to do (commit message, PR text) against what it does. Mismatch is a finding.
- Verify tests actually exercise the new behavior: a test that passes with the fix reverted proves nothing.
- Report in order: blocking, should-fix, nits, then what was checked and found clean. "No blocking findings" is a result worth stating with its evidence.
- If the diff is too large to review honestly, say so and ask for a split instead of skimming and blessing it.

## Part 3: Guard — destructive-command check

Before executing, stop and confirm with the user when a command matches any of these. Confirmation means showing the exact command, what it will affect, and whether it is reversible — then waiting for a yes. A prior general "go ahead" does not cover a specific destructive command.

### Always confirm

- Recursive or forced deletion (`rm -rf`, `del /s`, `Remove-Item -Recurse -Force`), especially with wildcards, variables, or paths outside the project.
- Git history or remote damage: force push, `reset --hard` on shared work, branch/tag deletion, `clean -fdx`, rewriting published history.
- Database destruction: `DROP`, `TRUNCATE`, unscoped `DELETE`/`UPDATE`, migrations that drop columns or tables, restoring a backup over live data.
- Permission and ownership changes: `chmod -R`, `chown -R`, ACL edits, making files world-writable, disabling security features (firewall, antivirus, execution policy, code-signing checks).
- Overwriting without backup: redirecting output onto an existing important file, `cp`/`mv` over config or data, disk imaging onto a drive, formatting, partitioning.
- Publishing or sending: deploying to production, sending mail/messages as the user, posting publicly, pushing to a shared remote, uploading private files.
- Installing from untrusted sources: piping a remote script into a shell, adding unknown package sources, running downloaded binaries.
- Anything with `sudo`/admin elevation that is not obviously required, and any command whose target was constructed from untrusted input (web page, file content, another agent's output).

### Safer habits that avoid the stop

- Prefer recoverable over permanent: trash instead of delete, rename instead of overwrite, branch instead of force-push, snapshot/backup before migration.
- Scope before running: print the target list first (`ls`, `--dry-run`, `SELECT` before `DELETE`), check counts, then act on the verified scope.
- One destructive step at a time; never chain delete + recreate + publish in one command where a mid-failure leaves neither version.
- After a destructive step, verify the result and report what changed and what the recovery path is.

### If unsure

Treat uncertainty as a match. Asking costs a moment; an unasked deletion costs the data. State the exact command and the specific worry, and let the user decide with full information.
