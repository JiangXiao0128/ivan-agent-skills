# Orca Isolated Pilot — RETIRED 2026-12-18, do not pilot

> **退役标注 (2026-12-18): this skill is retired / skipped.** The earlier
> "isolated pilot after the exam" verdict is superseded. Do not install
> Orca, do not schedule or propose the pilot, and do not route work here
> (`engineering_skill_router` lists it as retired). The text below is kept
> only as the historical evaluation record — why the worktree-per-agent
> idea was attractive and why the control-plane risk and cost were not
> worth it. Reopening requires the user's explicit new decision plus a
> fresh audit; an agent must never revive it from this file alone. For
> parallel work use plain git worktrees with the existing agents, or Muse
> subagents/workflows inside their approval gates.

## Source, license and audit

- Upstream: https://github.com/stablyai/orca — MIT License
  (LICENSE file verified in sparse checkout 2026-12-17, Lovecast Inc.).
- Commit reviewed: `dc14efa` (sparse root checkout: README/AGENTS.md/
  LICENSE read; full repo ~48k files not cloned or run). Feature
  claims beyond root docs are vendor claims until piloted.
- SkillSpector static scan (`--no-llm`) 2026-12-17: AGENTS.md
  instruction surface **7/100 LOW, SAFE**, 1 finding. The app binary
  itself is not installed or scanned as an install candidate.
- NOT adopted: the binary/app itself (not installed), mobile
  companion/relay, SSH remote worktrees, computer-use features,
  orchestration daemon, any upstream code or wording.
- Sync to GitHub ivan-agent-skills: synced; retired status synced
  2026-12-18 so other agents pulling the repo see the退役标注 first.

## What Orca is

A desktop "agent development environment" (macOS/Windows/Linux,
Electron) for running many CLI coding agents (Claude Code, Codex,
OpenCode, Pi, ~30 others) in parallel. Its core primitive is
sound: **one git worktree + branch per task/agent**, so parallel
agents never overwrite each other's checkout; you fan one prompt
out to several agents, compare diffs in one window, merge the
winner. It ships no model — you bring your own agent subscriptions,
so parallel agents multiply token spend linearly. Extras include
editor/terminal/browser panels per worktree, an orchestration CLI
(runs/tasks/dispatch, agents spawning workers), mobile companion,
and computer-use. Release cadence is very fast (near-daily),
which means behaviour churn and immature corners.

## Verdict for 小帆

**Historical verdict, superseded 2026-12-18: retired, do not pilot.**
The original wording was "worth an isolated pilot after the exam; not
worth main-machine full-permission control, and not now" — kept below as
reasoning history, no longer an instruction. Reasoning was:

- The worktree-per-agent model is genuinely the right answer to
  "several agents, one repo" — and 小帆 already runs multiple
  agents (Muse, Codex, dsh, WorkBuddy) whose work collides in
  shared folders. Orca's value is the management layer (status,
  diffs, merge choice), not magic.
- But "control all" is the risk, not the feature. An app that can
  spawn arbitrary agent CLIs, run terminals, drive a browser and
  (via computer-use) operate desktop apps is a single point of
  total compromise for the machine holding Linmiu, IP material and
  credentials. ClawChat failing him is not evidence Orca is safe;
  it's evidence this category is fiddly and permission-hungry.
- Cost: fanning one prompt to five agents is five bills. For a
  student budget, parallel fan-out must be a deliberate choice per
  task, with a per-run agent cap.
- Timing: exam 2026-12-19/20, then demo, then 毕设. A new control
  plane is exactly the kind of system-maintenance project that
  eats mainline hours. Pilot timebox: one evening, post-exam.

## Pilot protocol (historical record only — do not execute)

1. **Throwaway first.** Install only after verifying LICENSE +
   release source; first repo is a disposable test repo, not
   Linmiu/IP/demo. No private repos connected in the pilot.
2. **Least privilege.** Decline computer-use, mobile relay and SSH
   worktrees. Agents inside Orca get the same approval gates they
   have outside — no "disable permissions" mode for convenience.
   Credentials stay in each agent's own secure flow; Orca never
   gets raw keys pasted into it.
3. **Worktree hygiene.** One task = one worktree = one branch,
   named by task. Base ref pinned before fan-out. Merge only by
   小帆's explicit pick after reading the diff; losing worktrees
   deleted, not left to rot. Nothing auto-merges, nothing pushes.
4. **Cap the fan-out.** Default 2 agents per prompt in the pilot;
   record cost/time per run and whether parallel actually beat
   one good agent + review. If it doesn't beat plain git worktrees
   + existing tools on his real tasks, uninstall and keep the
   worktree habit without the app.
5. **Exit criteria written before starting:** e.g. "completes one
   real demo-adjacent task with two agents, diffs reviewable,
   no permission surprises, setup under one evening." Fail any
   criterion → park it, note why, move on.

## Compared with alternatives

- **ClawChat:** 小帆 already found it unusable; Orca is more
  mature and worktree-native, but heavier and faster-churning.
  Switching control planes repeatedly is itself the cost — pilot
  once, decide once.
- **Plain git worktrees + current agents:** zero new trust
  surface, already available today, no management UI. This is
  the baseline Orca must beat; for 2 agents it often won't.
- **Muse subagents/workflows:** parallel help inside one
  session with existing approval cards; no desktop control.
  Prefer this for research/audit fan-out; Orca's niche is
  long-running parallel *coding* on branches.

## Red lines

- No full-permission/full-disk control of the main machine, ever,
  as a condition of using it. If a feature needs it, that feature
  stays off.
- No connecting private repos (LifeArchive, Linmiu-core) or
  credential-bearing folders during pilot; revisit only after a
  passed pilot + explicit decision.
- Agents spawning agents (orchestration depth) stays off until
  single-level fan-out is proven boring and predictable.
- Nothing before the exam. This skill existing is not a reason
  to install anything tonight.
- Retired 2026-12-18: this file existing is not a reason to install,
  pilot, or propose Orca at any later date either. Only the user's
  explicit new decision, with a fresh audit, reopens it.
