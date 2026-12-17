# Codebase Architecture

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: engineering/codebase-design + engineering/improve-codebase-architecture + in-progress/setup-ts-deep-modules (principles only)), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: codebase-design 0/100 LOW, improve-codebase-architecture 0/100 LOW, setup-ts-deep-modules 7/100 LOW (unpinned npx reference; its config/script installation is deliberately not adopted — see below). 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

Designing a module's shape, deciding where a seam belongs, making code testable or navigable for agents, or surveying a codebase for architecture friction. Aim: much behaviour behind a small interface at a clean seam, testable through that interface — leverage for callers, locality for maintainers.

Not this skill: domain terminology and ADRs are `domain_modeling`; general diff review is `gstack_review_guard` / `spec_standards_review`; engine-specific structure (UE/Unity/Godot) goes through `gamedev_engine_router` first.

## Vocabulary (use these words exactly; do not substitute component/service/API/boundary)

- **Module**: anything with an interface and an implementation, scale-agnostic (function, class, package, slice).
- **Interface**: everything a caller must know to use it correctly — signature plus invariants, ordering, error modes, required config, performance character. Wider than a type signature.
- **Implementation** vs **Adapter**: implementation is the body inside; an adapter is a concrete thing satisfying an interface at a seam (a role, not a substance). A small adapter can hide a large implementation and vice versa.
- **Depth**: leverage at the interface — behaviour exercisable per unit of interface learned. Deep = much behaviour, small interface. Shallow = interface nearly as complex as the implementation; avoid.
- **Seam**: a place where behaviour can be altered without editing there; the location where a module's interface lives. Where to put it is its own decision.
- **Leverage**: what callers gain from depth; one implementation pays back across many call sites and tests.
- **Locality**: what maintainers gain; change, bugs, knowledge, and verification concentrate in one place.

## Design principles

- Depth is a property of the interface, not the implementation. Internally a deep module may compose small swappable parts; internal seams (private, for its own tests) are distinct from the external seam and must not leak into the interface.
- **Deletion test**: imagine deleting the module. If complexity vanishes, it was a pass-through. If it reappears across many callers, the module earns its keep.
- **The interface is the test surface.** Callers and tests cross the same seam; wanting to test past the interface means the shape is probably wrong.
- **One adapter = hypothetical seam; two adapters = real seam.** Do not introduce a seam unless something actually varies across it.
- Designing for testability: accept dependencies instead of constructing them; return results instead of producing side effects where feasible; keep the surface small (fewer methods, fewer params, simpler setup).
- Rejected framings: depth as implementation-lines/interface-lines ratio (rewards padding); interface as merely a language keyword or public methods; "boundary" (overloaded with bounded context).

## Deepening a cluster: dependency categories

Classify dependencies first; the category decides how the deepened module is tested across its seam.
1. **In-process** (pure computation, in-memory): merge and test through the new interface directly; no adapter.
2. **Local-substitutable** (a local stand-in exists, e.g. embedded DB, in-memory FS): test with the stand-in; the seam stays internal.
3. **Remote but owned** (your own services over a network): define a port at the seam, inject transport as an adapter; in-memory adapter in tests, real transport in production.
4. **True external** (third-party services): injected port; tests supply a mock adapter.

Testing strategy when deepening: replace, do not layer. Once tests exist at the deepened interface, delete the old shallow-module unit tests; assert observable outcomes through the interface, never internal state.

## Design it twice (alternative interfaces)

When the user wants options for a chosen candidate: frame the problem space first (constraints, dependency category, a rough sketch to ground discussion — not a proposal), then produce 3+ radically different interfaces, ideally via parallel fresh-context subagents each given a different constraint (minimise interface; maximise flexibility; optimise the common caller; ports-and-adapters). Each option states its interface, a usage example, what it hides, its dependency strategy, and where leverage is high or thin. Compare on depth, locality, and seam placement, then recommend one — or a hybrid — with reasons. A menu without a recommendation is unfinished work.

## Survey mode: find deepening opportunities

1. **Scope before scanning.** Deepening pays off where future change is likely, so weight recently-changed areas: if the user named a direction, take it; otherwise read a good stretch of commit history for hot spots. Read the domain glossary and relevant ADRs first.
2. **Explore for friction**: one concept requiring bounces between many small modules; shallow modules; pure functions extracted for testability while real bugs hide in how they are called (no locality); tightly-coupled modules leaking across seams; parts untestable through their current interface. Apply the deletion test to suspects.
3. **Present candidates** (a visual report is welcome; a clear structured list is acceptable): files involved, the friction, the proposed change in plain language, benefits in locality/leverage/test terms, and a strength rating (strong / worth exploring / speculative). End with a top recommendation. Use glossary vocabulary for the domain and this skill's vocabulary for architecture. If a candidate contradicts an ADR, surface it only when the friction genuinely warrants reopening, and mark the conflict explicitly.
4. **Do not propose interfaces yet.** Ask which candidate to explore; then grill it through with `grill_interview` + `domain_modeling` (constraints, dependencies, shape, what sits behind the seam, which tests survive), recording glossary terms and load-bearing rejections (ADR offer) as decisions crystallise.

## TypeScript deep-module boundary principles (adopted as principles, not as an installer)

- A package's public surface is its entry points — the files at the package root, possibly several small ones (`index.ts`, `client.ts`, `server.ts`). Everything in subfolders (`lib/`, `tests/`, any subfolder) is private implementation.
- Rules worth enforcing: outsiders import entry points only, never subfolder internals; a package's own files import each other freely; tests go through entry points (their own fixtures excepted) and never deep-import internals, not even their own package's; no dependency cycles.
- Entry points, not a barrel: several small root files beat one giant re-export file; barrels that re-export a whole subtree are discouraged.
- Public/private is decided by depth, so adding a folder needs no rule change; packages are flat (one tier), internals may nest, a package may not contain another package.
- If the user wants this enforced, propose a boundary checker (e.g. dependency-cruiser) as a separate, explicitly approved change: detect package manager and packages root, merge into any existing config rather than overwriting, wire it into the repo's existing check command, scaffold one example package, and prove the rules bite (pass clean → fail on a deliberate deep import → pass again). Never install tooling or rewrite configs as a side effect of reading this skill.

## Red lines

- Survey proposes; it does not refactor. Implementation starts only after the user picks a candidate.
- Do not re-litigate ADRs silently; name the conflict or drop the candidate.
- No new seam without two real adapters (production + test counts).
