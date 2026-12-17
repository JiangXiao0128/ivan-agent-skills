# Wayfinder Planning

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: engineering/wayfinder), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 0/100 LOW SAFE, no executable scripts. 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

An effort too big for one session and wrapped in fog: the destination can be named, but the way there is not visible. Wayfinding finds the way; it does not charge at the destination. Each ticket resolves a **decision**, not a slice of build, and the map is done when nothing is left to decide before someone builds. The pull to just start building usually means the edge of the map is reached and handoff is due.

Not this skill: an idea holdable in one session (`grill_interview` + `domain_modeling`), a settled plan needing tickets (`spec_and_tickets`), a well-scoped feature (just implement). This is the slowest, densest flow; save it for what genuinely needs it. When the map clears it hands off into `spec_and_tickets` — collapsing linked decisions into a buildable spec — and only goes straight to implementation if the effort turned out genuinely small.

## The map

One canonical artefact (an issue on the tracker, or a local Markdown file when no tracker is configured — ask rather than running an upstream setup). The map is an **index, not a store**: decisions live in their tickets; the map gists and links. Refer to maps and tickets by name (title) in everything the human reads, never by bare id or number; links ride inside names.

Map body: **Destination** (what reaching the end looks like, one or two lines; every session orients to it), **Notes** (domain, skills each session should consult, standing preferences; an explicit note may carry execution into the map, otherwise decisions only), **Decisions so far** (one line per closed ticket: name plus one-line gist), **Not yet specified** (the fog, below), **Out of scope** (below). Open tickets are not listed in the body; they are found by query.

Tickets are children of the map. Each body is one question, sized to a single session. Blocking uses the tracker's native dependency relation where available so the frontier renders visually; a ticket is unblocked when all its blockers are closed, and the **frontier** is the open, unblocked, unclaimed set. A session **claims** its ticket (assigns it) before any work, so parallel sessions skip it. Answers are recorded on resolution, not in the body; assets are linked, not pasted.

## Ticket types

Human-in-the-loop (HITL) tickets resolve only through live exchange — the agent never answers its own grilling questions. Unattended (AFK) tickets the agent drives alone.
- **Research** (AFK): facts a decision waits on, via `primary_source_research`.
- **Prototype** (HITL): how it should look or behave, via `throwaway_prototype`, linked as an asset.
- **Grilling** (HITL): conversation, the default; `grill_interview` + `domain_modeling`.
- **Task** (either): manual work that must happen before a decision can be made — signing up for a service to judge its API, provisioning access, moving data. The one type that does rather than decides; it earns its place by unblocking a decision, and its resolution records what was done and facts later tickets depend on. Credentials themselves never go in tickets — only where they are stored (vault/secret store), never their values.

## Fog of war vs out of scope

The map is deliberately incomplete. **Not yet specified** holds in-scope fog: suspected questions not yet sharp enough to ticket. The test is whether the question can be stated precisely now, not whether it can be answered now — sharp but blocked means ticket it; unphraseable means fog. Do not pre-slice fog into ticket-sized pieces; one patch may graduate into several tickets or none as the frontier advances. **Out of scope** is work beyond the destination: consciously ruled out, never graduating, returning only if the destination is redrawn (then as a fresh effort). A ticket discovered to sit past the destination gets closed, with one gist line in Out of scope — not in Decisions so far, since a scope boundary is not a step on the route.

## Invocation

Never resolve more than one ticket per session (research tickets excepted).

**Charting** (invoked with a loose idea): name the destination first via grilling — it fixes scope. Then map the frontier breadth-first, fanning across the whole space. If no fog surfaces and the journey fits one session, stop: no map needed, ask how to proceed. Otherwise create the map, create the tickets specifiable now, wire blocking edges in a second pass (ids must exist before they can be referenced; placeholder references auto-link to unrelated issues), and fire research subagents for research tickets in parallel. Charting is one session's work and resolves nothing by hand.

**Working the map** (invoked with a map, ticket optional): load the map at low resolution; take the named ticket or the first frontier ticket; claim it; resolve it by its type, zooming into related ticket bodies on demand; record the resolution as a comment, close the ticket, add its gist line to Decisions so far; add newly-surfaced tickets (create, then wire), graduate fog that is now specifiable (clearing it from Not yet specified), rule out-of-scope discoveries out, and update or delete tickets the decision invalidates. Expect concurrent sessions editing the same tracker.

## Red lines

- Decisions, not deliverables, unless the map's Notes explicitly override.
- One ticket per session is a discipline, not a suggestion; breadth comes from parallel sessions, not from rushing.
- Publishing maps/tickets to a shared tracker is an outward action: confirm destination first.
