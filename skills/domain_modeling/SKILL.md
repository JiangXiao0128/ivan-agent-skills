# Domain Modeling

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: engineering/domain-modeling + engineering/grill-with-docs (documentation half only; the interview half is already covered by the installed grill_interview)), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: domain-modeling 0/100 LOW, grill-with-docs 0/100 LOW, no executable scripts. 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

This is the active discipline of changing a project's domain model, not merely reading the glossary for vocabulary (any skill can do that in one line). Trigger when: a term is fuzzy or overloaded ("account" doing three jobs), user language conflicts with the glossary, code and stated behaviour disagree, a hard-to-reverse decision needs recording, or a grilling session in a working directory should leave docs behind as it goes.

Division of labour: `grill_interview` runs the interview itself (frontier questions, decision closure); this skill is what gets written down while it runs. Module-shape vocabulary is `codebase_architecture`. For the user's IP/worldbuilding canon, the same discipline applies but the project's own written record governs over any generic glossary habit — check it before canonising a term.

## File layout

Most repos have one bounded context: `GLOSSARY.md` at the root, ADRs under `docs/adr/` numbered sequentially (`0001-slug.md`, …). If a `GLOSSARY-MAP.md` exists at the root, there are several contexts; the map says where each glossary lives and how contexts relate, system-wide ADRs stay at the root, context-specific ones live with their context. Create files lazily — only when there is something to write: first resolved term creates the glossary, first ADR creates the directory.

## During the session

- **Challenge against the glossary.** When the user uses a term in a sense the glossary does not support, call it out immediately and ask which meaning stands.
- **Sharpen fuzzy language.** Propose a precise canonical term for vague or overloaded words, and name the alternatives it must not be confused with.
- **Stress-test with concrete scenarios.** Invent edge cases that probe where one concept ends and another begins; precision about boundaries is the point.
- **Cross-reference with code.** When the user states how something works, check whether the code agrees; surface contradictions and ask which is right.
- **Update the glossary inline.** The moment a term resolves, write it down; do not batch. Glossary format: context name and a one-or-two-sentence purpose, then terms as bold headwords with a tight one-or-two-sentence definition of what the thing *is* (not what it does), an `_Avoid_` line listing rejected synonyms, other glossary terms bolded inside definitions, grouped under subheadings when natural clusters emerge. Only project-specific concepts belong — general programming notions stay out even if used heavily.
- **The glossary is a glossary and nothing else**: no implementation details, no spec material, no scratch notes.

## ADRs, sparingly

Offer an ADR only when all three hold: hard to reverse (changing course later costs meaningfully), surprising without context (a future reader will wonder why), and the result of a real trade-off between genuine alternatives. Missing any one, skip it. Qualifying examples: architectural shape, cross-context integration patterns, lock-in technology choices, boundary/scope decisions (the explicit no-s are as valuable as the yes-s), deliberate deviations from the obvious path, constraints invisible in code, non-obvious rejected alternatives.

ADR format is deliberately light: a short title plus one to three sentences of context, decision, and why. Optional sections (considered options, consequences) only when they add genuine value. When a decision changes, write a new ADR that records the old approach among its considered options and delete the old one — version control keeps the history. Number by scanning the directory for the highest existing number.

## Red lines

- Never silently overwrite an established term or decision; conflicts get named and resolved with the user.
- Do not manufacture ADRs for easy, obvious, or reversible choices; a bloated ADR folder teaches readers to ignore it.
- Terms the user has not confirmed stay marked as proposals, not canon.
