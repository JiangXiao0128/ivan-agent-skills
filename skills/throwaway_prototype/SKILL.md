# Throwaway Prototype

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: engineering/prototype (+ its logic/UI branch notes)), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 0/100 LOW SAFE, no executable scripts. 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

A prototype is throwaway code that answers **one** design question. The question decides the shape; getting the branch wrong wastes the whole exercise:
- "Does this logic / state model feel right?" → logic branch.
- "What should this look like?" → UI branch.
If genuinely ambiguous and the user is unreachable, match the surrounding code (backend module → logic; page/component → UI) and state the assumption at the top of the prototype.

Not this skill: production features (`engineering_implement`), visual design direction for real UI (`frontend_design`), game/IP visual exploration follows the project's own canon checks first.

## Rules for both branches

1. **Throwaway from day one, visibly marked.** Put it near where it will eventually be used so context is obvious, name it so no reader mistakes it for production, and follow the project's existing routing/layout conventions instead of inventing new top-level structure.
2. **Trivial to run.** One command, or a single file opened by double-click. No setup thinking.
3. **No persistence by default.** State lives in memory; persistence is often the thing being questioned. If the question explicitly involves storage, use a scratch store clearly named as disposable.
4. **Skip the polish.** No tests, no error handling beyond runnability, no abstractions. Speed of learning is the point.
5. **Surface the state.** After every action or variant switch, show the full relevant state so the user sees what changed.
6. **Capture it when done.** Fold the validated decision into the real code, keep the prototype itself as a primary source out of the main line (e.g. a `prototype/<name>` branch), and record the verdict plus the question it settled where the implementation work will find it. Main keeps only the decision.

## Logic branch: a shareable demo

One self-contained HTML file (no framework, bundler, or server) that anyone can open and drive by clicking, speaking the domain's language rather than the code's — a non-developer should be able to feel the model.

1. State the question at the top, visibly: what model, what is being tested. A prototype answering the wrong question is pure waste.
2. Isolate the logic as a small pure module (reducer, state machine, pure functions, or a class with a clear surface — whichever fits the question). No DOM inside it; the page calls in, nothing flows back. This is what lets the validated logic lift into the real codebase later.
3. Layout, top to bottom: title and one-line explanation; current state as a readable labelled panel (not a raw dump), re-rendered after every click, calling out what just changed; free-play buttons, one per action, always available; guided scenarios as tabs, each a short plain-language setup plus the ordered real buttons to press, resetting to a known initial state so runs are repeatable.
4. Choose scenarios that demonstrate the awkward cases: happy path, a tricky edge, an attempt that should be illegal.
5. Hand over the file; reactions like "wait, that shouldn't be possible" are the bugs in the idea, which is the point.

## UI branch: variants on one route

Several radically different variants (default 3, cap 5) switchable from a floating bar, so the user flips, picks, or steals parts, then the rest is thrown away.
- Prefer mounting variants on the existing route that will host the feature (real header, data, density), gated by a query parameter; only rendering swaps. A brand-new throwaway route is the last resort, named obviously as a prototype.
- Variants must differ structurally — layout, information hierarchy, primary affordance — not just colour. Two similar drafts means redo one with an explicit constraint against the shared shape.
- Hold each variant to the page's purpose, its data, and the project's component/styling system. (For the user's own spaces/frontends, the Humanistic Glass record still governs taste; variants explore structure within it, not against it.)
- Capture which variant won and why; delete the losers rather than letting them rot in the tree.

## Red lines

- A prototype never quietly becomes production; promotion means rewriting through `engineering_implement`, keeping only the validated decision (and, for logic, the pure module).
- No real user data, credentials, or production endpoints in a throwaway.
