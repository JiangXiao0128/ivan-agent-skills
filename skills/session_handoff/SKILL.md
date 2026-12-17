# Session Handoff

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: productivity/handoff), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 0/100 LOW SAFE, no executable scripts. 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

Work must travel: a new harness, a new directory or repo, a colleague, or a side task forked mid-phase without derailing the main thread. Portability is the only thing a handoff buys — if nothing is travelling, continuing or compacting is cheaper (see the phase-boundary routing in `engineering_skill_router`). If the user says what the next session is for, tailor the document to that purpose.

## Writing the document

- Save it where the receiving side will actually find it: the OS temp directory for a same-machine fresh session, or the workspace/project location the user names for anything meant to persist or be shared. Say the path plainly when done.
- Open with the date and time of writing, and a standing warning: every claim was true then and may have moved on — check branches, PRs, issues, and file state before acting on any of it.
- Content, in order: what the work is and why; current state (done, in flight, blocked, with evidence pointers); decisions already made and their reasons, so they are not re-litigated; open questions and who owns them; the next concrete step; traps and dead ends already explored.
- **Point, do not duplicate.** Specs, plans, ADRs, issues, commits, and diffs are referenced by path or URL, never pasted in. The handoff is an index plus the connective tissue that exists nowhere else: intent, sequencing, and judgement calls.
- Include a **suggested skills** section naming which installed skills the next agent should load for the upcoming work, and why.
- Mark uncertainty honestly: distinguish verified fact, user statement, and inference. A handoff that flattens those three misleads the next session with confidence it did not earn.

## Red lines

- Redact sensitive information without exception: no API keys, passwords, tokens, one-time codes, or personal data beyond what the receiving side needs and is authorised to have. Reference where a credential is stored by name, never its value.
- Do not present stale state as current; the date line and check-before-acting warning are mandatory, not decoration.
- A handoff is not a memory dump: if it is longer than the work it describes, it has failed.
