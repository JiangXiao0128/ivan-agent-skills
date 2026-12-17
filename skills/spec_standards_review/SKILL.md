# Spec & Standards Review

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: engineering/code-review), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 0/100 LOW SAFE, no executable scripts. 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

Reviewing a branch, PR, or work-in-progress diff against a fixed point. Two questions, kept apart on purpose: does the code follow this repo's documented standards, and does it implement what the originating issue/spec actually asked for? A change can pass either axis and fail the other; merging the reports lets one mask the other, so never merge or rerank across axes.

Division of labour: `gstack_review_guard` is the general multi-perspective diff review (correctness, security, data, performance, boundaries) and the destructive-command guard. This skill is the two-axis variant anchored to a fixed point, a spec, and the repo's own written standards. For a quick pre-merge sanity pass use the guard; when a spec exists and conformance to it is the question, use this.

## Process

### 1. Pin the fixed point
Whatever the user named (SHA, branch, tag, `main`, `HEAD~5`); if none, ask. The diff is the merge-base diff against that point plus untracked files; list the commits in range. Confirm the ref resolves and the diff is non-empty before going further — a bad ref should fail here, not inside reviewers.

### 2. Find the spec source, in order
Issue references in commit messages; a path the user passed; a spec file under `docs/`, `specs/`, or a scratch folder matching the branch/feature. If nothing turns up, ask. If the user says there is no spec, the Spec axis is skipped and the report says so plainly — do not invent requirements.

### 3. Find the standards sources
Every repo file that documents how code should be written (coding-standards and contributing files are mandatory inclusions when present). On top of those, always carry the smell baseline below. Two binding rules: a documented repo standard overrides the baseline (where the repo endorses what a smell would flag, suppress the smell), and every smell is a labelled judgement call, never a hard violation. Skip anything tooling already enforces.

Smell baseline (name → usual remedy), matched against the diff:
- **Mysterious Name** — name does not reveal what it holds or does → rename; if no honest name exists, the design is murky.
- **Duplicated Code** — same logic shape in several hunks/files → extract the shared shape, call from both.
- **Feature Envy** — a method reaches into another object's data more than its own → move it onto that data.
- **Data Clumps** — the same fields/params travel together → bundle into one type.
- **Primitive Obsession** — a primitive standing in for a domain concept → give the concept a small type.
- **Repeated Switches** — the same switch/if-cascade on one type recurs → polymorphism, or one shared map.
- **Shotgun Surgery** — one logical change scatters edits across many files → gather what changes together.
- **Divergent Change** — one module edited for several unrelated reasons → split by reason to change.
- **Speculative Generality** — abstraction/hooks for needs the spec does not have → delete, inline back.
- **Message Chains** — long navigation callers should not depend on → hide the walk behind one method.
- **Middle Man** — mostly delegates onward → cut it, call the real target.
- **Refused Bequest** — subclass ignores most of what it inherits → composition over inheritance.

### 4. Run the two axes independently
Prefer parallel reviewers with fresh context so neither pollutes the other; if subagents are unavailable, do two sequential passes and keep the notes separate.
- Standards brief: the diff commands and commit list, the standards-source list plus the full smell baseline, and the instruction to report per file/hunk (a) documented-standard violations citing file + rule, (b) baseline smells named with the hunk quoted, distinguishing hard violations from judgement calls.
- Spec brief: the diff commands, commit list, and spec contents, reporting (a) requirements missing or partial, (b) behaviour not asked for (scope creep), (c) requirements that look implemented but wrongly — each finding quoting the spec line it rests on.

### 5. Aggregate without reranking
Present `## Standards` and `## Spec` side by side, verbatim or lightly cleaned. End with one line: finding counts per axis and the worst issue within each axis. Never pick a single cross-axis winner.

## Red lines

- No finding without evidence: file/hunk for Standards, quoted spec line for Spec.
- A smell is never phrased as a hard violation; a documented standard is never softened into a suggestion.
- If the diff is too large to review honestly, say so and ask for a split rather than skimming and blessing it.
- Review only: fixing is `engineering_implement` work, unless the user asks for fixes in the same breath.
