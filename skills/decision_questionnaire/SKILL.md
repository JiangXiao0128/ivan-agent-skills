# Decision Questionnaire

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: productivity/to-questionnaire), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 17/100 LOW SAFE (an anti-refusal pattern hit on inviting 'I don't know' answers; text-only, no executable scripts). 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

The thing blocking progress is knowledge in someone else's head. This is the inverse of grilling the user about the subject: interview the user only about the **send** — who it goes to and what must come back — and aim the written questions at the gap between what the recipient knows and what the user needs. Answers become material for `grill_interview`, `spec_and_tickets`, or the decision at hand.

Not this skill: interviewing the user themselves (`grill_interview`), or messaging someone directly — sending is always the user's call, with exact recipient and wording confirmed first.

## Process

1. **Who is it going to?** One exchange: recipient's role, expertise, and relationship to the user. This fixes tone and how much context the document must carry. Done when it is clear who they are and what they know that the user does not.
2. **What must come back?** One exchange: the specific decisions or facts the user cannot resolve alone. Done when there is a concrete list of what the user must walk away able to do or decide.
3. **Write the questionnaire** to a Markdown file named for the topic, and report the path. Done when every item from step 2 is covered by a question. Async means possibly one pass only, so order most-important-first and group under theme headings once there are more than a handful.

## Document structure

Frame it as discovery: the user lacks context, the recipient holds it.
- Title; purpose and the decision riding on it; from/to; how answers will be used.
- **Context**: one paragraph orienting someone who was not in the user's head. Enough to answer well, not a page.
- **How to answer**: deadline and rough effort; partial answers and "I don't know" are explicitly useful — flag uncertainty rather than skipping.
- **Themed sections**: each question is one idea, never compound, with an answer stub directly beneath, and a one-line *why this matters* only where the question could be misread or invite a throwaway answer.
- **Anything else?** — a closing catch-all for what was not asked but should be known.

## Red lines

- One idea per question; a compound question earns a half-answer to both halves.
- Do not smuggle the user's preferred answer into the phrasing; leading questions manufacture agreement, not knowledge.
- Nothing is sent by this skill. The user reviews, chooses the channel, and sends.
