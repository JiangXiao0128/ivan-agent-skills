# Reframe — learn the expert words for what you are building

## Source, license, audit

- Adapted 2026-12-18 from the official pstack `reframe` skill by
  Lauren Tan (@poteto, 土豆姐） in cursor/plugins
  (https://github.com/cursor/plugins, `pstack/skills/reframe/SKILL.md`,
  upstream file SHA 57a219851a939cfb1ee46ed74b20a5196a983539 at audit;
  added in PR #1324, refined in PR #1326, Nov 2026). Own-wording
  adaptation: the method is upstream's, the wording here is rewritten
  for this user's workflow; no upstream text is vendored verbatim.
  A Chinese community repackaging (Chee-0806/potato-skills, MIT) was
  used only to locate the official source, not copied.
- Manual audit: pure instruction skill, no scripts, hooks, network
  calls, or credential access. The only external action it asks for is
  opening cited links to verify them, which is done with normal
  read-only browsing/search and never with logged-in sessions.
- Sync: GitHub `ivan-agent-skills` is the source of truth; agent-neutral
  wording (Codex-compatible). Upstream runs only on explicit `/reframe`;
  here it may also be suggested when the user clearly cannot name what
  he wants, but the full procedure runs on his go-ahead.

## What this skill is for

You can only ask for what you can name. When the user knows the
experience he wants but not the professional vocabulary for it — a game
feel, an interface behaviour, a system property, a design material —
this skill teaches the expert words first, then rewrites his
description with them, so the next instruction to any agent is precise
instead of approximate. It pairs naturally with grill/interview work:
reframe supplies the words, grill settles the decisions.

## Procedure

Start from the user's own files, code, and description — not from a
summary of them. Read what he actually wrote or built before naming
anything.

0. **Disambiguate first.** If the description could name more than one
   problem, list the two or three problems it could be, each with the
   one term that names it and the sign that tells it apart from the
   others. Then teach the words for the most likely one and say why
   that one was picked. Never teach a whole vocabulary for the wrong
   problem.
1. **8–12 expert terms**, ranked by how much each would change what
   gets built. For each term give: the word, its meaning in one plain
   sentence, the part of the user's description it names, one real
   project/paper/system that uses it that way with a link, and what
   the word lets him ask an agent for that he could not ask before.
2. **2–3 neighbouring fields** that solved the same shape of problem
   under other names. For each: what carries over, where the analogy
   breaks, and which terms come back into the original problem.
3. **What he did not mention but should care about** — the adjacent
   property experts in this area always check, stated plainly.
4. **Rewrite his description** using the new words, keeping his intent
   and constraints intact. The rewrite is the deliverable he can paste
   into the next instruction.

## Evidence rules

- Open every link and confirm it actually uses the term that way. Cut
  any citation that cannot be confirmed; never invent a project, paper,
  or URL to fill a slot.
- Terms must be real expert vocabulary, not coined jargon. If a concept
  has no settled name, say so and describe it instead of minting one.
- No padding: if six terms carry the whole change, give six and say
  why the list stops there. Ranking is by build impact, not by how
  impressive the word sounds.
- Keep the plain-language meaning first; the user's Chinese description
  stays the anchor, English terms are taught as handles, with a Chinese
  gloss where a settled one exists.

## Output shape

Short intro naming the problem picked (and alternatives if step 0
applied), then the ranked term list, neighbouring fields, the
unmentioned concern, and finally the rewritten description in a
copyable block. End with one question at most: whether to proceed with
the rewritten description as the working spec.
