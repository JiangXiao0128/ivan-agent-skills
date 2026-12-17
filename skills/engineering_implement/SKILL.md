# Engineering Implement

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: engineering/implement + engineering/implement-spec), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: implement 0/100 LOW, implement-spec 0/100 LOW, no executable scripts. 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

Building what a spec or ticket already describes. Two modes; pick by scope, and say which you picked:
- **Single ticket / small spec**: implement here, in this context.
- **Whole spec with tickets**: orchestrate the task graph (below) when the user would rather supervise than drive each ticket.

Not this skill: deciding what to build (`grill_interview`, `spec_and_tickets`), diagnosing a broken thing (`systematic_debugging`), test-first discipline itself (`tdd_red_green`, which this skill calls), review (`spec_standards_review`).

## Single-ticket mode

1. If the user passed a ticket reference, fetch it (and its spec) from wherever tickets live and state its title before starting. Ambiguous reference: ask, do not guess.
2. Build test-first where possible, at seams agreed beforehand (`tdd_red_green`). Where test-first genuinely does not fit, say why and verify another way — never claim tests that did not run.
3. Run typechecking and the relevant single test files regularly during the work; run the full suite once at the end.
4. Commit to the current branch when done (only where committing is the repo's normal flow and the user has not said otherwise).
5. Close with `spec_standards_review` over the session's commits; commit fixes on top.

## Whole-spec mode: the task graph

Tickets are not a step list; blocking edges make a graph, and there is always a **frontier** of tickets whose blockers are done. Goal: the entire spec landed on one integration branch, every ticket resolved the way its tracker closes work.

1. Read the spec and tickets; understand the graph before touching code. If no tracker is known, ask where tickets live (or default to local files) — never run an upstream setup that rewrites repo config.
2. Optional exploration first: one fresh-context subagent gathers codebase/external facts the tickets need and saves notes where later implementers can read them, so implementers implement instead of exploring. Communicate through context pointers (spec, tickets, notes, commits), not duplicated summaries.
3. Create the integration branch. If the tracker closes work via PRs, or the user asks, open a draft PR after the first merge lands (an empty branch cannot open one), marked as closing the spec and tickets.
4. One fresh implementer subagent per ticket, each in its own worktree on its own branch. Each implementer: confirms its worktree is based on the integration branch (resets onto it if not), builds test-first, and merges the integration tip into its branch before reporting done. Run implementers in the background for concurrency where the host allows.
5. As each implementer finishes, merge its work to the integration branch (a dedicated merger subagent keeps conflicts out of the orchestrator's context).
6. Merges change the frontier: immediately start implementers on newly-unblocked tickets. Maximum safe concurrency, never two implementers on one ticket.
7. When all tickets are complete, run `spec_standards_review` over the integration branch; fix findings in one fresh implementer.
8. Finish the paperwork: rewrite the draft PR body keeping closing references, attach the review reports, mark ready — or resolve each ticket the tracker's way and report the integration branch. Clean up implementer worktrees.

## Red lines

- A ticket whose blockers are not done does not start, however tempting.
- Scope is the ticket/spec. Behaviour nobody asked for is a finding to report, not a bonus to ship.
- Destructive git operations (force push, hard reset on shared work, branch deletion) follow `gstack_review_guard`: confirm first, with the exact command shown.
- Report honestly: what ran, what passed, what was skipped and why. Unrun tests are unrun.
