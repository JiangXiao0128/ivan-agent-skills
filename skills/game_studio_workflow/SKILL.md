# Game Studio Workflow

## Source and license

- Adapted in Muse on 2026-12-17 from Donchitos/Claude-Code-Game-Studios (https://github.com/Donchitos/Claude-Code-Game-Studios), author Donchitos, MIT License, upstream v1.3.0 per the 2026-12-17 audit. Upstream README read via browser.open on 2026-12-17; only the workflow skeleton is distilled here, in adapted wording.

- Deliberately not brought in: the 49 agent definitions, 75 workflow skills, hooks, settings and permission presets, templates, and studio-mode hierarchy. No upstream files are copied, no hooks are installed, and no global or project configuration is changed by this skill.

- Upstream's own caution is part of the method: its heavy process path performed worst in its blind comparison, the light prototype path is now the front door, and its engine routes (Godot, Unity, Unreal) were not shown tested the way the browser prototype path was. Treat UE guidance from any template as unproven until it survives contact with the actual project.

## The skeleton

- One-page brief, frozen: before building, write one page covering the player's words for the idea, the look and feel, the first minute, the core challenge, the features in scope, and what is explicitly left for later. The user approves or edits the brief; after approval it is the scope contract, and changes go through it, not around it.

- Prototype first: build the smallest playable version that tests the core idea before systems, content volume, or polish. For browser-shaped ideas (iTaror-style interactions), a throwaway browser prototype in an isolated folder is the cheapest honest test; it never contaminates the main project.

- One feature at a time after the prototype: each accepted change is a checkpoint that can be returned to, and each is re-checked against what the brief said to keep and to avoid.

- /cut list: when finishing pressure arrives, produce an explicit cut list - what gets cut, what gets polished, and the date the result must be sellable or deliverable by. Cutting is a written decision with reasons, not silent abandonment; cut items are recorded so they can return deliberately.

- Smoke-check plus playtest evidence: before handover, run the build, exercise the main path, and record evidence (recording or screenshots, what passed, what is broken, what was guessed, and known gaps such as missing audio or story). End every handover honestly, including "not yet played by a person" when that is true.

- Scope-check: periodically compare current work against the frozen brief and name drift - features added without a brief change, polish spent outside the core loop, documents multiplying faster than playable content. Drift is either approved into the brief or cut.

## Canon versus production

- Canon truth source and production layer stay separate. For 罪人之城, the Game Bible and the user's own setting documents are canon; GDDs, task lists, prototypes, and this workflow are production artifacts that must conform to canon, never quietly rewrite it.

- When production needs a canon answer that does not exist, mark it 待定 and ask; do not invent canon to keep a task moving. Proposed additions are labeled proposals until the user adopts them into the truth source.

- World-partition hard rule: Impervia is European steam-gothic with Latin ecclesiastical power; the Eastern continent and its civilization are separate. Eastern elements (for example Chinese shrines or altar furniture) never leak into Impervia scenes, props, text, or generated media, and vice versa. A partition violation is a correctness bug, not an art-style difference.

- Naming, character, and faction facts come from the canon source at the time of work; check before generating, not after the user spots the deviation.

## Applying it to the current projects

- UE escape-room demo, before delivery: borrow only four moves, by hand - one-page brief freezing scope, /cut list, smoke-check plus playtest evidence with known gaps stated, and scope-check against the brief. Do not migrate the project into any template, do not adopt agent hierarchies, and do not add process variables this close to delivery; blueprint and binary-asset work stays with the engine and the user.

- 罪人之城 IP: this workflow is the production layer under the Game Bible - brief, prototype slice, consistency checks against canon, and cut discipline - sequenced after the demo and graduation thesis, not competing with them.

- iTaror: the prototype-first path fits its browser shape; validate the retention hypothesis (Ivan remembers the player, so the player returns) with a small playable slice and real playtesters before adding systems.

- Rigor is a dial, not a virtue: minimal process by default for solo work, heavier documentation only when a project genuinely grows collaborators or scope, and the user sets the dial.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.
