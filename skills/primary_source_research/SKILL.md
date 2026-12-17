# Primary Source Research

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: engineering/research), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 0/100 LOW SAFE, no executable scripts. 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

A question whose answer must rest on sources that own the facts — official documentation, source code, specifications, first-party APIs — rather than secondary write-ups of them. Typical triggers: "research X", gathering API/docs facts before a design decision, delegating reading legwork so the main thread keeps moving.

Division of labour: recent community sentiment and last-30-days signals are `last30days_research`; this skill is the opposite pole — primary sources, claim-by-claim citation, a durable file. Academic literature questions follow `academic_integrity_writing` evidence gates.

## Process

1. **Frame the question** before reading: what decision or build step waits on this, and what would count as settled. Vague scope produces a pile, not an answer.
2. **Delegate where possible.** A background agent with fresh context does the reading while the main session continues; inline research is fine for small questions. Either way the researcher works from the framed question, not from the main thread's half-formed conclusions.
3. **Follow every claim to its owner.** A blog summarising docs is a pointer, not a source; open the docs. Version matters: note which version/date the source describes, and flag when the installed/used version differs.
4. **Write one Markdown file**: the question, the answer up front, then findings with each claim cited to its source (link plus the specific section/line where feasible), open questions and contradictions named rather than smoothed over, and a short "what this means for the decision" close.
5. **Save it where the repo already keeps such notes**, matching the existing convention; if none exists, choose a sensible place and say where it went. Report the path back.

## Quality bar

- Every load-bearing claim traceable to a primary source a reader can re-open.
- Distinguish what the source says from what you infer; label inference as inference.
- Contradictory sources are reported as contradictions with dates/versions, not averaged.
- "Not found in primary sources" is a legitimate finding; say what was searched.

## Red lines

- No citation, no claim: never present remembered or second-hand facts as researched.
- Research feeds the thinking (grilling, spec, design); it does not replace the decision, and it does not silently expand into implementation.
- Respect source terms and access boundaries; no scraping past logins or paywalls the user has not authorised.
