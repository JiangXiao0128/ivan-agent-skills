# Spec & Tickets

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: engineering/to-spec + engineering/to-tickets), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: to-spec 0/100 LOW, to-tickets 17/100 LOW SAFE (a chaining-abuse pattern hit on publishing interlinked tickets; text-only, no executable scripts, and publishing happens only to a tracker the user chose). 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

Two linked moves: synthesising a spec from what has already been discussed, and splitting a plan/spec into tickets. If the thinking is not settled yet, that is `grill_interview` (with `domain_modeling` for the paper trail) or, for foggy multi-session efforts, `wayfinder_planning` — this skill starts where those end. Building the tickets is `engineering_implement`; incoming raw issues are `issue_triage` (never triage tickets produced here; they are agent-ready by construction).

Where artefacts live: whatever tracker the user uses; if none is configured, ask, or default to local Markdown files. Never run an upstream setup that rewrites repo config or labels.

## Part 1: conversation to spec (synthesis, no interview)

Do not re-interview; synthesise what the conversation and codebase already establish. Explore the repo first if its current state is not understood; use glossary vocabulary throughout and respect ADRs in the area. Sketch the test seams (existing over new, highest possible, ideally one) and check them with the user — that is the one confirmation this part needs. Then write and publish the spec, marked ready-for-agent where the tracker supports such a label.

Spec structure:
- **Problem statement** — from the user's perspective.
- **Solution** — from the user's perspective.
- **User stories** — a long numbered list, each "As an <actor>, I want <feature>, so that <benefit>", extensive enough to cover the feature's aspects.
- **Implementation decisions** — modules built/modified, interfaces changed, architectural and schema decisions, API contracts, specific interactions. No file paths or code snippets (they rot); exception: a prototype snippet that encodes a decision more precisely than prose (state machine, reducer, schema, type shape) may be inlined, trimmed to the decision-rich parts and noted as prototype-born.
- **Testing decisions** — what makes a good test here (external behaviour only), which modules get tested, prior art in the codebase.
- **Out of scope** — explicitly.
- **Further notes** — anything else that matters.

## Part 2: spec to tickets (tracer bullets with blocking edges)

1. **Gather context**: conversation, plus any referenced spec/issue read in full with comments.
2. **Explore if needed**, and look for prefactoring that makes the change easy before the easy change; prefactors go first.
3. **Draft vertical slices.** Each ticket cuts a narrow but complete path through every layer (schema, API, UI, tests) — vertical, not a horizontal layer slice — is demoable or verifiable on its own, and fits one fresh context window. Each declares its **blocking edges**: the tickets that must complete before it can start. No blockers means it can start now; the set of such tickets is the frontier.
   - **Wide refactors are the exception.** One mechanical change whose blast radius fans across the codebase cannot land as a tracer bullet; sequence it as expand–contract: add the new form beside the old, migrate call sites in batches sized by blast radius (each its own ticket blocked by the expand, CI green throughout because the old form still exists), then delete the old form in a ticket blocked by every batch. If batches cannot stay green alone, they share an integration branch feeding one final integrate-and-verify ticket, and green is promised only there.
4. **Quiz the user on the breakdown** before publishing: numbered list with title, blocked-by, and what each ticket delivers end-to-end. Ask whether granularity feels right, whether edges are genuinely gating, and whether anything should merge or split. Iterate until approved.
5. **Publish** in dependency order (blockers first) so edges reference real identifiers: native blocking links where the tracker has them, otherwise an explicit blocked-by list; sub-issues of the source issue where supported; ready-for-agent label where that vocabulary exists. Locally: one file per ticket, numbered in dependency order, never one combined file. Do not close or modify the parent issue.

Ticket body: parent reference (optional), what to build as end-to-end behaviour from the user's perspective (not a layer-by-layer list), acceptance criteria as checkable items, blocked-by. Same no-file-paths/no-snippets rule and prototype exception as the spec.

## Red lines

- A spec records decisions already made; inventing requirements during synthesis is a defect — gaps go back to grilling, marked as gaps.
- Edges must be real dependencies, not sequencing preferences; false edges serialise work that could run in parallel.
- Publishing to a shared tracker is an outward action: confirm destination and content with the user first.
