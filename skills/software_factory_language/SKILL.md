# Software Factory Language

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: in-progress/software-factory (+ its service surveys, summarised as questions here rather than copied)), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 25/100 MEDIUM CAUTION (credential-access and unpinned-container pattern hits on design-discussion text; no executable scripts, nothing here runs or accesses anything). 
- **In-progress upstream**: this source lives in the upstream in-progress folder and may change or be dropped upstream; treat it as a working draft pattern, re-check upstream before relying on it heavily.
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

Designing or whiteboarding a **software factory**: a system of agents that turns tickets, PRs, and schedules into merged code, on infrastructure the user chooses. This skill is the language for that design conversation. Use these terms and only these; when a word from an *avoid* list appears, name the canonical term.

Scope note: for the user's own agent work, the standing decisions govern — Linmiu is a personal agent, not a public product — so factory designs are judged by personal use and data sovereignty, and generic layers are bought/borrowed while the self-distillation core stays his. Designing is not building: nothing here authorises deploying runners, triggers, or credentials.

## Tasks and runs

- **Task**: a kind of work the factory performs, defined once and run many times (review, explore, implement, ratchet), acting on a ticket, a PR, or the codebase as a whole. *Avoid* job/workflow/action as names for the task — a CI vendor's workflow file is where a task is wired up, not the task.
- **Trigger**: the event starting a run — a change in the ticket tracker or git host, a clock in the orchestrator, or another run.
- **Run**: one execution of a task on one runner, trigger to finish, treated as a black box. A run never waits for a human: it ends, and the human's later change triggers a new run. *Avoid* session.
- **Runner**: the disposable machine a run executes on. Nothing on it survives the run, even if the machine is long-lived; a run's only memory is the ticket tracker, git host, and orchestrator. *Avoid* server/host/box/sandbox.

## Services (slots to fill)

- **Ticket tracker**: where tickets live and the factory's human interface — humans schedule by filing, talk in comments, and their changes trigger runs. *Avoid* issue tracker/project board.
- **Ticket source**: anything outside the factory creating tickets (feedback button, monitor, error tracker, inbox). *Avoid* data source/intake.
- **Git host**: where branches, PRs, and reviews live. *Avoid* forge/repo (for this slot).
- **Orchestrator**: receives triggers, starts runs on runners, records queued/in-flight/finished. *Avoid* dispatcher/scheduler/control plane.
- **Observability platform**: where runners send logs, traces, status. Optional — runner/orchestrator surfaces often suffice; a run never decides based on it until something writes into the tracker or git host. *Avoid* dashboard/monitoring (for this slot).

One product may fill several slots; one machine may host several services. A design is two halves: services (each slot named, or observability deliberately none) and tasks whose runs move work through them. Buy the services, build the tasks — tasks carry the design, services are generic; favour an off-the-shelf ticket tracker.

## Designing: start from the problem, start slow

Begin from the user's problem (untriaged tickets, PRs waiting on review, a check to ratchet, bugs nobody reads), not from the factory. Every trigger is an accelerator, and accelerators without brakes make a slop cannon. The three brakes: **automated checks** (deterministic gates every run must pass), **automated review** (a separate run reading the diff cold against standards and ticket), **human review** (a human reads before merge; what it catches becomes new checks and sharper review). Add one automated trigger at a time, throttled at first (one report in ten, a clock once a day), human review on every PR; open the throttle only as brakes earn trust, and cap every run-loop at a few tries before a human.

## Question every task and source

For each task: what triggers it; what it does and which services it reads/writes; what it triggers next; where a human re-enters; what stops two runs doing the same work. For each ticket source: what stops it filing the same ticket twice. Choosing a product for a slot means researching current options against the questions that decide that slot (hosting, auth, API limits, cost at the user's scale, exit path) with primary sources (`primary_source_research`), not from memory.

## Red lines

- No autonomous merge path without all three brakes demonstrated, and human review is the last brake removed, if ever.
- Credentials for runners/orchestrators follow the secure-vault discipline; design documents name where secrets live, never their values.
- Rate and volume stay near what the user's own use would look like; a design that risks account restriction says so plainly before anything is built.
