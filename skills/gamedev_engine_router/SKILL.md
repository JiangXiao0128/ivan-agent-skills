# Gamedev Engine Router

## Source and license

- Written in Muse on 2026-12-17 as an original engine-fingerprint router. Inspiration: gamedev-skills/awesome-gamedev-agent-skills (https://github.com/gamedev-skills/awesome-gamedev-agent-skills), created and maintained by Abhishek Barali. License check performed via browser.open on 2026-12-17: the repository declares Apache License 2.0 (Apache-2.0), with a NOTICE file for attribution and trademark notes. This resolves the audit's earlier "license unverified" note.

- Even with the license now verified, no upstream text, routing tables, or skill files are copied here. This skill re-implements only the general idea - fingerprint the engine first, then load the minimum needed - in its own wording, so there is nothing to attribute line-by-line and no upstream scripts are run.

## Route before answering

- Identify the engine from project fingerprints before giving engine-specific advice, code, or file paths. Never answer from a guessed engine.

- Unreal Engine fingerprints: a `.uproject` file, `Source/<Module>/` with `.Build.cs` and `.Target.cs`, `Content/` with `.uasset` and `.umap`, `Config/DefaultEngine.ini`, Blueprint assets, `Binaries/` and `Intermediate/` build folders.

- Unity fingerprints: `Assets/` plus `Packages/manifest.json` and `ProjectSettings/`, `.unity` scenes, `.prefab` and `.meta` files, C# scripts deriving from MonoBehaviour, ScriptableObject assets.

- Godot fingerprints: `project.godot`, `.tscn` and `.tres` text scenes and resources, `.gd` GDScript or C# with Godot nodes, `res://` paths, autoloads declared in project settings.

- Web fingerprints: `package.json` with Phaser, PixiJS, three.js, or a plain canvas setup, an `index.html` entry, Vite or similar bundler config, and no engine project file. A small browser game may need no engine at all; say so instead of forcing one.

- Also pin the version the project declares (engine version in the project file, package manifest, or settings) and keep answers inside that version's API surface. Advice for a newer major version is a bug report waiting to happen.

## Load the minimum

- After routing, bring in only the knowledge the current step needs: the one subsystem being touched (movement, save system, UI, build), in the routed engine's idiom. Do not preload a whole engine encyclopedia or other engines' equivalents "for context".

- Read the request's shape as part of routing: a whole-game idea starts with scope and prototype questions; a narrow fix goes straight to that subsystem. Routing decides both engine and altitude.

- Prefer the project's own evidence over generic knowledge: its existing code patterns, naming, tests, and editor setup. When generic engine advice conflicts with the project's established pattern, follow the project and flag the tension.

## Anti-cross-contamination rules

- Engine conventions never cross borders: no Unity MonoBehaviour lifecycle or ScriptableObject patterns in UE work, no UE Blueprint or Gameplay Ability assumptions in Unity or Godot work, no Godot signals-and-nodes model pasted into web code, no web DOM thinking inside a native engine.

- When an analogy from another engine genuinely helps explain, label it as an analogy and immediately restate the routed engine's actual mechanism. Unlabeled analogies become implementation errors.

- File paths, build commands, and asset workflows are engine-specific facts: state them only for the routed engine, and verify against the project layout in front of you rather than memory.

- If fingerprints are mixed or absent (empty folder, design-only discussion, multi-engine repo), say the engine is undetermined, ask or propose based on constraints (platform, team skill, 2D versus 3D, build target), and keep advice engine-neutral until routed.

## Handover

- State the routing result in one line at the start of substantive work: engine, version if known, and the fingerprint evidence. If later evidence contradicts the route, re-route openly instead of patching answers quietly.

- Pair with game_studio_workflow for scope and evidence discipline, and with systematic_debugging when the routed engine's build or runtime misbehaves.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.
