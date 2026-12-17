# Issue Triage

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: engineering/triage (+ its agent-brief and out-of-scope notes)), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 0/100 LOW SAFE, no executable scripts. 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

Moving **incoming** issues — bug reports and feature requests the user did not create — through a small state machine. If the repo treats external PRs as a request surface, they triage too: a PR is an issue with code attached, same roles, with deltas noted below. Tickets the user created via `spec_and_tickets` are already agent-ready; never triage them.

Every comment or issue posted during triage starts with an AI-generation disclaimer line, so readers always know a machine wrote it. Posting, labelling, and closing on a shared tracker are outward actions: confirm with the maintainer before applying, unless they have explicitly delegated the sweep.

## Roles

Two categories: `bug` (something broken), `enhancement` (new or improved behaviour). Five states: `needs-triage` (maintainer to evaluate), `needs-info` (waiting on reporter), `ready-for-agent` (fully specified, an unattended agent can take it), `ready-for-human` (needs human implementation), `wontfix` (will not be actioned). For a PR, ready-for-agent means a brief is attached and an agent takes the next step on the diff; ready-for-human means ready for a human to merge. Every triaged item carries exactly one category and one state; conflicting states get flagged to the maintainer before anything else happens. These are canonical role names — map them to the tracker's actual labels, and if no mapping exists, agree one with the user instead of running an upstream setup.

Transitions: unlabelled → needs-triage → one of needs-info / ready-for-agent / ready-for-human / wontfix; needs-info returns to needs-triage when the reporter replies. The maintainer may override at any time; unusual transitions get flagged and confirmed first.

## Showing what needs attention

Three buckets, oldest first, with counts and one-line summaries: unlabelled; needs-triage; needs-info with reporter activity since the last triage notes. Include external PRs (tagged as such) when in scope; discovery surfaces only external PRs, but an explicitly named PR is always triaged. Let the maintainer pick what to open.

## Triaging one item

1. **Gather context**: full body, comments, labels, author, dates (diff too, for a PR); parse prior triage notes so resolved questions are not re-asked. Explore the codebase in glossary vocabulary, respecting ADRs. Run two checks: **redundancy** — search for an existing implementation of the requested behaviour by domain concept, not the request's wording, and report where you looked; **prior rejection** — search the out-of-scope records (below) for anything resembling this request.
2. **Recommend** category and state with reasoning, plus a brief codebase summary including whether it is already implemented. Wait for direction.
3. **Verify the claim** before any grilling: reproduce a bug from the reporter's steps; for a PR, check the diff does what it claims and run the relevant tests. Report confirmed (with code path), failed, or insufficient detail — the last being a strong needs-info signal. A verified claim makes a far stronger brief.
4. **Grill if needed** (`grill_interview` + `domain_modeling`) to flesh the request into shape, updating glossary/ADRs as decisions land.
5. **Apply the outcome**:
   - ready-for-agent → post an agent brief (below).
   - ready-for-human → same brief structure, plus why it cannot be delegated (judgement, external access, design decisions, manual testing).
   - needs-info → triage notes: what is established so far, and specific actionable questions still needed — never a bare "please provide more info".
   - wontfix → close with the comment matching the reason: already implemented (point to where it lives; do not file an out-of-scope record), rejected bug (polite explanation), rejected enhancement (write the out-of-scope record, link it, then close).
   - needs-triage → apply the role; comment only if there is partial progress to record.

Quick override: "move #42 to ready-for-agent" is trusted and applied directly after confirming the exact changes; skip grilling, but ask whether an agent brief is wanted when none exists.

## Agent briefs (the contract an unattended agent works from)

The brief, not the original thread, is authoritative — so write it to survive time and refactoring:
- **Durable over precise**: describe interfaces, types, and behavioural contracts; name types/signatures/config shapes to look for. No file paths, no line numbers, no assumptions about current structure.
- **Behavioural, not procedural**: what the system should do, never step-by-step how. The agent explores fresh and makes its own implementation decisions.
- **Complete acceptance criteria**: concrete, independently verifiable, each checkable by a command or observation.
- **Explicit scope boundaries**: what is out of scope, stated, to prevent gold-plating.
- Structure: category, one-line summary, current behaviour, desired behaviour, key interfaces, acceptance criteria, out of scope. For a PR, the brief describes what remains to do to the existing diff.

## Out-of-scope records

A repo-local folder (conventionally `.out-of-scope/`) holding one file per rejected **concept**, not per issue: what was requested, why it is out of scope, and prior requests that match. It is institutional memory and a deduplication device — a repeat request gets surfaced against the prior decision instead of re-litigated. Already-implemented requests never go here; this is for rejections.

## Red lines

- Never close, label, or comment on someone else's issue without maintainer confirmation of the exact action.
- Verification before advocacy: an unreproduced bug is not yet a confirmed bug.
- Resuming prior triage: read the notes, check for reporter answers, present the updated picture; do not re-ask settled questions.
