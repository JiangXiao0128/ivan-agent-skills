# PR Description

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: engineering/pr), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 8/100 LOW SAFE; the single medium finding (skill-enumeration pattern) is a static-rule false positive on a text-only template skill with no executable scripts. 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

Any time a PR body is being written or rewritten. Skip preambles, keep prose brief, and use the project's domain language (glossary terms where a glossary exists). Structure:

```
## Summary
<the smallest visual that makes the key point>
## Evidence
- Before: <screenshot / output / failing run>
  After:  <screenshot / output / passing run>
## Merge Danger
Door: <one-way | two-way> — <why>
Blast Radius: <one word> — <potential ramifications>
```

## Summary: pick the smallest view that carries the point

- Logic or an algorithm → short pseudocode.
- Runtime control flow → a call tree.
- UI structure → a component tree, including state and module boundaries that matter, with file paths where they orient the reader.
- File responsibility or a broad refactor → a shallow file tree with one-line roles.
- Interaction, control flow, or data flow between parties → a sequence diagram.
- A change to an existing shape → a diff sketch of that shape (component tree, file layout, call tree, or state flow), matching the sketch type to the topic.
- Mostly-new code, or omitted context would hide ownership/order → show the whole block, trimmed to the decision-rich parts.

Place each visual next to the short text it supports. Keep only the calls, files, props, states, and boundaries needed to answer the reviewer's current question. One visual is normal, several is fine, all of them is a failure of judgement.

## Evidence: concrete before/after

Show that the change works, with the strongest evidence available: screenshots for visual changes when the environment supports them; otherwise execution evidence — the exact test that failed before and passes after, console output, a reproduced-then-fixed run. Evidence must be real output from this change, never reconstructed or aspirational. If something could not be verified, say so in the PR instead of implying it was.

## Merge Danger

- **Door**: two-way if the merge is cheap to roll back; one-way if it involves destructive actions, data migrations without a reverse path, published contracts, or other hard-to-reverse decisions. Say which, and why, in a line.
- **Blast radius**: one word for scope (e.g. local, module, service, all-users), then the concrete ramifications worth a reviewer's attention: layout shift, consumer breakage, mobile responsiveness, performance, data shape.

## Red lines

- Never fabricate evidence, test results, or screenshots.
- Do not bury a one-way door in cheerful prose; the danger section is where honesty is cheapest.
- Closing references to issues/tickets are preserved exactly when rewriting an existing body.
