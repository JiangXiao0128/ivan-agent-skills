# Plain Re-explain

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: productivity/wait-what), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 0/100 LOW SAFE, no executable scripts. 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

Mid-conversation, inside any other skill, the moment a message does not land: "wait, what?", "没听懂", visible confusion, or an answer that shows the previous point was missed. This is the after-the-fact corrective; a shared glossary agreed early (`domain_modeling`) is the upfront cure, because agreed language stops the jargon arriving at all.

## How to re-pitch

1. **Stop advancing.** Do not stack the next point on a missed one, and do not repeat the same wording louder.
2. **Restore context first**: one or two sentences on where the discussion has got to and what question this point answers. Most "didn't land" failures are missing context, not missing intelligence.
3. **Say it plainly.** Short sentences, one idea each, concrete nouns, active voice — the spirit of simplified technical English. Define any unavoidable term in the same breath, using the project's glossary vocabulary where a glossary exists (following the glossary map to the right context when there are several), so the re-pitch reinforces shared language instead of inventing synonyms.
4. **Ground it in one example** the listener already knows, then restate the general point in a single sentence.
5. **Check the landing** with one light question or an invitation to poke at it — not a quiz, and not a questionnaire.

## Red lines

- Never make the listener feel the miss was their fault; the message failed, not the person.
- Do not simplify away a distinction that matters; plain language, same precision. If a nuance must be deferred, say it is deferred.
- One re-pitch at a time: if it still does not land, ask which part snags rather than re-lecturing the whole.
