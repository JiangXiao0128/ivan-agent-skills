# CLI-Anything Builder

## Source, license and audit

- Upstream: https://github.com/HKUDS/CLI-Anything — Apache-2.0
  (LICENSE head read 2026-12-17).
- Commit reviewed: `34f5195` (shallow clone; README + harness SOP
  head read as plain text only — the repo is huge, with dozens of
  community CLI harnesses; none were run or fully read).
- SkillSpector static scan (`--no-llm`) 2026-12-17: whole repo
  (1872 files, dozens of community harnesses) exceeded budget;
  cli-anything-plugin instruction surface **18/100 LOW, SAFE**,
  5 findings. Community harness code is untrusted and not adopted.
- Manual verdict: the methodology (analyse backend →
  design command groups → implement → test against the real app →
  ship a SKILL.md) is solid and reusable. The ecosystem around it —
  a hub that installs community-built CLIs with one command, agents
  discovering and installing CLIs autonomously — is a supply-chain
  hazard. A generated CLI is code that runs with 小帆's privileges
  and often wraps subprocess calls, file writes and network access.
- NOT adopted: CLI-Hub installs, autonomous CLI discovery/install,
  any community harness code, upstream plugin/scripts. Method only.
- Sync to GitHub ivan-agent-skills: pending.

## When this applies for 小帆

Turning software he already uses into something an agent can drive
reliably: UE/editor tooling around the demo, Blender/asset steps
for 命典, LibreOffice/ffmpeg batch jobs, or his own Linmiu modules
exposed as clean subcommands. Also the reverse: judging whether an
existing CLI (official or community) is safe and well-shaped
enough to let an agent use.

## Method (own wording)

1. **Analyse before designing.** Find the real backend engine under
   the GUI (library, existing CLI, file format). Map each GUI action
   to the underlying call. Identify the data model: project file
   format, state, undo/command pattern. If the app has no separable
   backend, a CLI wrapper will be brittle screen-scraping — say so
   and stop, or scope it to file-format manipulation only.
2. **Design command groups by domain**, mirroring the app's own
   structure: project, core operations, import/export, config,
   session/state. Decide interaction model: one-shot subcommands
   for scripting (default), stateful REPL only if the workflow
   truly needs held context.
3. **Probe before mutate.** Every mutating command family gets a
   read-only inspect/info command first. Agents must be able to
   look before they touch, and to verify after.
4. **Dual output.** Human-readable by default, `--json` for agents,
   stable field names, errors as structured codes + message, exit
   codes that mean something. `--help` is documentation the agent
   will actually read — write it like it.
5. **Implement in layers:** data layer (file format) → probe
   commands → mutation commands → backend invocation wrapper
   (locate executable, argument arrays never shell strings, clear
   "not installed" errors). No shell=True with interpolated input;
   path arguments validated, no traversal outside the workspace
   the user named.
6. **Test against the real backend**, not mocks of it: unit tests
   for parsing/state, plus end-to-end runs that produce a real
   artifact and verify it (open it back, check dimensions/counts).
   A CLI that only passes its own mocks is unproven.
7. **Ship the skill doc with the CLI:** what it does, command map,
   safety notes (what writes where, what's destructive), examples.
   Keep it in sync when commands change; a stale skill doc makes
   agents hallucinate flags.

## Trust rules (the important part)

- **Generated code is untrusted code** — including code an agent
  (or 小缪) just generated. Review the diff before first run:
  subprocess calls, network endpoints, file writes/deletes,
  credential handling, install-time scripts. Run first use on a
  copy of the data, in a folder that can be thrown away.
- **Community CLIs are third-party code.** No `hub install`, no
  pip-install-and-run, without: reading the source (or at minimum
  entry points + install hooks), checking license, pinning a
  version/commit, and 小帆's explicit go-ahead. Popularity and
  test counts in a README are claims, not audits.
- **Destructive commands need gates:** overwrite/delete/convert-in-
  place require explicit flags, default to writing new files, and
  print exactly what will change before doing it in agent use.
- **Credentials:** CLIs that need tokens read them from the secure
  credential flow / environment 小帆 sets — never from chat, never
  hardcoded, never logged.
- Prefer official CLIs/APIs of the target software over community
  wrappers when both exist; wrap the official one thinly instead.

## Scope discipline

One software, one workflow, smallest command set that completes a
real task end-to-end — then stop and use it. Building a 200-command
harness for an app 小帆 opens twice a month is the recording-
outrunning-delivery trap. Post-exam, demo/毕设 needs decide what
gets built; this skill is the how, not a reason to start.
