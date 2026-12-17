# Memory Compression

- Source: adapted in own wording from thedotmack/claude-mem (Apache-2.0), SkillSpector 77/100 HIGH. NOT installed: hooks/telemetry/cloud; borrow mechanism only, telemetry must stay off.
- 待同步 GitHub 真源（ivan-agent-skills），Codex/dsh/WorkBuddy 兼容；上游原文/脚本未抄未跑。

## Method
- Capture decisions/facts with source+date, not raw chat dump; atomic claims, supersede not overwrite
- Compress to layered summary: identity/preferences > active projects > recent events; keep receipts
- Retrieve by relevance to current task, show uncertainty, never present inference as memory
- Privacy: local first, no telemetry/cloud sync without explicit approval; sensitive minimal
- Existing MEMORY.md/Notion governance wins on conflict; audit with memory_claim_audit
- Session end: handoff note - done, pending, next step, open questions

## Available connectors
- Use muse.skill_search for related skills; no connector required.
