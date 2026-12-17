# Docs Site Target

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: in-progress/perfect-docs (+ its topic notes, summarised here rather than copied)), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 0/100 LOW SAFE, no executable scripts. 
- **In-progress upstream**: this source lives in the upstream in-progress folder and may change or be dropped upstream; treat it as a working draft pattern, re-check upstream before relying on it heavily.
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

Writing, restructuring, or auditing a library's documentation site, deciding where a piece of documentation belongs, or adding a check that keeps docs true to the code. The target holds for any language and any docs tool; every gap against it is a finding, and every change moves the site toward it. Each automated check below states what it must guarantee; the project picks the tool.

## Vocabulary (each word in exactly this sense)

- **Learn**: the reader's first journey — names the problems the library solves, then teaches every concept in learning-graph order.
- **Quick start**: shortest path from install to working code, one per mode of use.
- **Mode**: a distinct way to use the library (CLI vs library API, one framework among several).
- **Guide**: one task, titled the way a developer searches for it.
- **Reference**: one entry per public export, written by hand. An **entry** is the heading for one export; its anchor is the export's name.
- **Concept**: an idea a reader must hold to use the library; its **home** is a heading in Learn. **Home** generalises: the one place a fact lives; everywhere else links to it.
- **Learning graph**: concepts as nodes, edge A→B when B makes sense only after A; it has no cycles. A **forward mention** — using a concept before its home in reading order — is a cycle and a defect.
- **Aside**: a collapsible block in Learn holding depth a first-time reader can skip. **Fold**: lines of a code example hidden until expanded.

## The sections

Three sections, each owning one kind of fact: Learn owns what each concept is, why it exists, and the order to learn it (linking to Reference on every export mention); Guides own the steps and choices of one task (linking to Learn for concepts, Reference for exports); Reference owns what each export does (linking to Learn for the concept behind it). A fact lives in exactly one home; other pages link there with at most a one-line gloss, so a behaviour change is a one-place edit and the site cannot contradict itself.

Every mode gets a quick start, first in navigation, before Learn. A quick start has a Guide's shape: it ends with working, checked code and teaches nothing — every concept links to its Learn home, every export to its entry. Quick starts, Learn, and Reference are **complete**: every mode has a quick start, every concept a home, every public export an entry. Guides are extra and never required for completeness.

## Writing rules by section

- **Learn** follows the learning graph as reading order, opening each concept from the problem it solves before the mechanism; depth a beginner can skip goes in asides, not in the main path; no forward mentions.
- **Guides** are chosen by real tasks developers search for, titled in their words, and walk one task end-to-end with its choices made explicit.
- **Reference** entries are hand-written per export: what it does, signature, parameters, returns, errors, and a minimal example, linking back to the concept's home.
- **Examples** stay concise, fold boilerplate, and are checked against the current source (below) — an example that no longer compiles is worse than none.
- **Links**: every export mention in Learn/Guides links to its entry; every entry links to Learn; every moved page or anchor leaves a redirect or alias.
- **Style**: glossary terms used in their defined sense, plain prose, and a human style review for what no check can judge (reading order, problem-first openings, tone).

## Automated checks (CI fails on violation)

1. Examples: every code block type-checked/compiled against current source.
2. Coverage: every public export has an entry, and every entry names a real public export.
3. Cross-links: export mentions link to entries; entries link to Learn.
4. Links: every internal link and anchor resolves.
5. Redirects: every URL or anchor that leaves the published set has a redirect or alias.

## Red lines

- One home per fact: duplicating a fact to save a click creates tomorrow's contradiction.
- Auditing reports gaps against the target; restructuring a live site (URL moves especially) needs the redirect plan agreed before anything moves.
