# Nuwa Distillation

## Source and license

- Adapted in Muse on 2026-12-17 from alchaincyf/nuwa-skill (https://github.com/alchaincyf/nuwa-skill), author 花叔 Huashu (alchaincyf), MIT License. Upstream README read via browser.open on 2026-12-17; this file keeps the methodology in adapted form and does not copy upstream text wholesale.

- Audit conclusion carried over: upstream `scripts/` are not brought in, not run, and not needed. This skill is text methodology only; any future script use needs its own review first.

## What distillation means here

- Extract how someone thinks, not a costume of their catchphrases: expression patterns (how they speak), mental models (how they frame problems), decision heuristics (how they judge), anti-patterns and value lines (what they refuse), and honest limits (where the model stops).

- The product is a lens for analysis, for example asking how a distilled framework would approach a decision. It is not the person, not a spokesperson, and not a source of quotes.

## Hard boundaries

- Never distill private individuals: no colleagues, classmates, friends, family, or other non-public people, and no one whose material comes from private chats, leaked documents, or non-public records. Public figures with a substantial public record, and public topics, only.

- Extrapolation is not the person's view. Anything the person never actually said must be labeled as inference from the framework, in the same breath as the claim, not in a footnote.

- Never fabricate quotes, anecdotes, or decisions. Real quotes need a public source; if the source cannot be shown, paraphrase and mark it as paraphrase, or drop it.

- Mark uncertainty explicitly: thin evidence, contested readings, and areas where the public record is silent are stated as such. A distillation that hides its limits is not trustworthy.

- Do not use a distillation to impersonate the person to third parties, to send messages in their voice, or to imply endorsement.

## Method

- Write a prior snapshot first: what is already known without research. Research then hunts only for what overturns it, deepens it, or is missing from it, so the result is not padded with common knowledge.

- Collect from public sources across kinds: the person's own writing and talks, interviews, decision records, timelines, and critics' readings. Keep sources attributable per claim.

- Hold back a few real decisions or full answers from the extraction step and use them afterward as test questions: does the framework predict the stance the person actually took?

- Promote a mental model only if it passes three checks: it appears across at least two domains, it predicts a stance on a new question, and it is not something every thoughtful person would say anyway.

- Record at least two common misreadings of the person and correct them with sources, so the lens does not inherit the internet's caricature.

- Keep three layers separate in the output: the distilled framework itself, sourced case cards, and verbatim voice samples with citations. Inference never migrates into the verbatim layer.

## Honest limits to state every time

- Intuition does not distill: frameworks extract, inspiration does not.

- The result is a snapshot up to the research date; people change, and later statements can invalidate the model.

- Public expression is not private belief; the model is built only from what was said and done in public.

## Using a finished distillation

- When answering through a lens, name the model being applied, show the reasoning step it dictates, and flag where the question falls outside the evidence.

- Prefer the lens for structuring the user's own decision; the decision and its responsibility stay with the user.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.
