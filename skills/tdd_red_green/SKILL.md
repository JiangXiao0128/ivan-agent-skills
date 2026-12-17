# TDD Red-Green

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: engineering/tdd (+ its tests/mocking notes)), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 0/100 LOW SAFE, no executable scripts. 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

Building a feature or fixing a bug test-first, or whenever test quality itself is the question. This skill is the reference that makes the loop produce tests worth keeping; consult it before and during each cycle, not after. When exploring, use the project's glossary vocabulary in test names and respect ADRs in the area touched.

Division of labour: `engineering_implement` drives delivery and calls this for the loop; module-shape questions (how deep, where the seam sits) go to `codebase_architecture`; a bug that resists reproduction goes to `systematic_debugging` first — its tight feedback loop and this skill's failing test are cousins, and the regression test is where they meet.

## What a good test is

Tests verify behaviour through public interfaces, not implementation details. Code may change entirely; tests should not. A good test reads like a specification — "user can check out with a valid cart" — uses only the public surface, survives refactors, describes what rather than how, and carries one logical assertion. Red flags: mocking internal collaborators, testing private methods, asserting call counts/order, verifying through a side channel (querying the database instead of the interface), a test name describing mechanism instead of behaviour.

## Seams: where tests go

A seam is the public boundary where behaviour is observed without reaching inside. Tests live at seams, never against internals.
- **Test only at pre-agreed seams.** Before writing any test, write down the seams under test and confirm them with the user, each with a one-line note on what it catches and misses. No test at an unconfirmed seam: agreeing seams up front is how effort lands on critical paths instead of every edge case.
- Prefer existing seams to new ones, and the highest seam that still observes the behaviour; fewer seams is better.

## Anti-patterns

- **Implementation-coupled**: breaks when you refactor but behaviour has not changed. The tell is exactly that breakage.
- **Tautological**: the assertion recomputes the expected value the way the code does, so it passes by construction. Expected values come from an independent source: a known-good literal, a worked example, the spec.
- **Mock drift**: a boundary mock behaves as the real dependency never would, so the test passes against fiction. Take mock behaviour from an independent source too: a recorded response, the dependency's docs/types, a contract test.
- **Horizontal slicing**: all tests first, then all implementation. Bulk tests verify imagined behaviour and go insensitive to real change. Work in **vertical slices** instead: one test, one implementation, repeat — each test a tracer bullet informed by the last cycle.

## Mocking discipline

Mock at system boundaries only: external APIs, sometimes databases (prefer a real test database), time/randomness, sometimes the filesystem. Never mock your own modules or internal collaborators. Design for mockability at boundaries: inject dependencies rather than constructing them internally, and prefer specific per-operation functions over one generic fetcher, so each mock has an honest, narrow shape.

## Rules of the loop

- **Red before green.** Failing test first, then only enough code to pass. No anticipating future tests, no speculative features.
- **One slice at a time**: one seam, one test, one minimal implementation per cycle.
- **Refactoring is not part of the loop**; it belongs to the review stage. Inside the loop, green means move on.
- A test that passes with the fix reverted proves nothing; when in doubt, check that it can fail.

## Red lines

- Never weaken, skip, or delete a failing test to reach green without naming it and getting agreement.
- Coverage numbers are not the goal; behaviour at agreed seams is.
