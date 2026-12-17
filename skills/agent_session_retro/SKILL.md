# Agent Session Retro

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: engineering/retro), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 0/100 LOW SAFE, no executable scripts. 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

After a build — above all one that went sideways — or when the same class of agent mistake recurs. The subject is the agent's **environment**, not the code: what change to pointers, checks, standards, steering files, or tooling makes the next run start from a better place? Mechanical mistakes should become deterministic checks; judgement calls become coding standards for the reviewer.

Run it in the session being examined, before context is cleared; afterwards, point it at that session's log. Division of labour: memory-claim fact-checking is `memory_claim_audit`; writing or fixing a skill itself is `skill_creator`; this skill finds environment improvements and ranks them.

## Process

1. Read the primary sources for the session in question (the live conversation, or its log/records). Default to the current session when none is named. Work from what actually happened, not from a summary of a summary.
2. Hunt candidates in these categories:
   - **Navigation**: how hard was finding the right files? Hidden dependencies? Would a pointer (index line, README link, map) have shortened the search? Trigger: long hunts for information that exists somewhere.
   - **Automated checks**: could lint/type/test/structure checks have caught the errors made? Read the repo's existing check command and CI first — a check that exists but sits unwired or silently broken is the finding, not a reinvention. A repo with no guardrail at all (nothing running its checks) is itself a finding, not a neutral default.
   - **Coding standards**: should the reviewer enforce a new rule, or drop/clarify an old one? Classify first: a mechanical violation (fixed pattern, banned API, import shape, file-location rule) gets a deterministic check — linter rule, hook, or CI job, whichever the repo makes cheapest. Reserve written standards for genuine judgement calls no check can substitute for. Default to building the check over writing the rule.
   - **Steering-file weight**: instructions that belong in standards or checks instead of always-loaded files; oversized steering files tax every session.
   - **Tool economy**: expensive or token-hungry tool calls that a cheaper path, a script, or a pointer would streamline.
   - **No-ops**: steering instructions that demonstrably do not change behaviour; candidates for deletion.
   - **Information access**: facts the agent needed and could not reach; what read access, log, or document would have supplied them.
3. Present candidates ordered by severity, each with: the observed incident (evidence), the proposed environment change, and its cost. Separate "do now, cheap" from "worth scheduling".

## Reference: implementation vs review load

Implementation carries the most context pressure (exploration, writing, debugging); review carries the least (a diff, no exploration). That asymmetry is why coding standards belong to the reviewer rather than the implementer, and why always-loaded steering files should stay sparing — mostly navigation pointers — while standards files are read at review time and docs are pointed at, not pasted in.

## Red lines

- Propose, do not silently apply: steering files, hooks, CI, and standards change only with the user's go-ahead, one change at a time, each verifiable.
- No blame theatre: candidates cite incidents and mechanisms, not character.
- A retro that produces only "try harder" has failed; every candidate must be an environment change or an explicit decision to accept the cost.
