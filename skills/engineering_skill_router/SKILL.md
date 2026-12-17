# Engineering Skill Router

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: engineering/ask-matt (+ its phase-boundary notes)), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 0/100 LOW SAFE, no executable scripts. 
- 同步状态：待同步 GitHub 真源 ivan-agent-skills，Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.

## When to use

The user (or you) cannot tell which engineering skill fits, what the next step is, or whether a step can be skipped. This skill only routes; it does not do the work. Before describing what a target skill does or advising that a step be skipped, read that skill's own SKILL.md — the one-liners here are orientation, not authority.

## The main flow: idea to shipped

1. **Sharpen first.** In a working directory, run `grill_interview` together with `domain_modeling` so decisions leave a paper trail (glossary terms, ADRs). With no repo underneath, `grill_interview` alone is enough; the interview is the same, only the record-keeping differs.
2. **Branch: can conversation settle every open question?** If a question needs something runnable to answer (a state model, business logic, a UI you must see), detour through `throwaway_prototype`, bridged by `session_handoff` out and back, because the prototype lives apart from the idea thread.
3. **Branch: does the build span sessions?**
   - Yes: `spec_and_tickets` turns the thread into a spec, then into tracer-bullet tickets with explicit blocking edges. Build either ticket-by-ticket with `engineering_implement` (fresh context per ticket, blockers first) or as one orchestrated run over the whole task graph when the user would rather supervise than drive.
   - No: `engineering_implement` right here, in this context.
   Either way the code is built test-first via `tdd_red_green` and closed out with `spec_standards_review`. When it goes up as a pull request, `pr_description` shapes the body.
4. **Close the loop.** `agent_session_retro` after the build — especially one that went sideways — improves the agent's environment (pointers, checks, standards, tooling), not the code.

Context hygiene: keep sharpening, spec, and tickets in one unbroken context so they build on the same thinking; each implementation ticket then starts fresh from its ticket plus spec. If a session nears the point where reasoning degrades before tickets exist, compact at the nearest phase boundary instead of pushing on.

## On-ramps (starting situations that merge onto the main flow)

- **Incoming bugs and requests piling up** → `issue_triage`, which produces agent-ready briefs that implementation later picks up. Only triage issues the user did not create; tickets from `spec_and_tickets` are already agent-ready — never triage those.
- **Something is broken and resisting diagnosis** → `systematic_debugging` (already installed; it covers this ground). After the fix, a retro asks what would have prevented it; if the real finding is that no good seam exists to lock the behaviour down, that is a `codebase_architecture` job.
- **A huge, foggy effort** (greenfield, or a feature too big for one session, route not yet visible) → `wayfinder_planning`. It charts decision tickets and resolves them until the way is clear, then hands off into the main flow at the spec step — it does not build. Save it for efforts that genuinely cannot be held in one session; a well-scoped feature does not need a map.

## Codebase health and vocabulary underneath

- Spare-moment upkeep → `codebase_architecture` survey mode: surface deepening candidates; picking one generates an idea that re-enters the main flow at the sharpening step.
- Two vocabulary layers run beneath everything: `domain_modeling` for the project's domain language, and the deep-module vocabulary inside `codebase_architecture` for module shape. Reach for them directly when the words, not the process, are the problem.

## Phase boundaries: continue, clear, handoff, subagent, compact

A phase is a chunk of work (the grilling, the build, the QA). Decide only at the boundary between phases; mid-phase, continue or split the remainder into subagents. Ask in this order; the first yes wins:

1. **Continue?** The next phase needs this one as a primary source (verbatim reasoning, not a summary), or plenty of sharp-reasoning room remains. Cheapest option; rule it out first.
2. **Clear?** Everything here is disposable for what comes next. Cheapest reset, but clearing relevant context loses the *why* permanently — that error is one-way.
3. **Handoff?** Only when something must travel: a new harness, a new directory or repo, a colleague, or forking a side task mid-phase. Portability is the only thing it buys. See `session_handoff`.
4. **Subagent?** The task is scoped tightly enough to run unattended; send it to its own context and keep this session untouched.
5. **Otherwise compact**: relevant context, same harness, same directory, user stays in the loop. It is the default, not the first reach — every option except continuing turns a primary source into a lossy summary.

## Standalone routes

- Knowledge lives in someone else's head → `decision_questionnaire`. A step only a human can perform → `human_steps_wizard`. A message that did not land → `plain_reexplain`. Reading legwork against primary sources → `primary_source_research` (its output feeds the sharpening step; it does not replace thinking). Recurring-life workflow specs → `workflow_loop_spec`. Docs-site target state → `docs_site_target`. Designing an agent software factory → `software_factory_language`. Writing from raw material → `writing_process`.
- Teaching/learning a concept → `socratic_tutor` (installed). Writing skills or agent-facing docs → `skill_creator` (installed). Destructive-command guard and office-hours questioning → `gstack_review_guard` (installed).

## Red lines

- Routing is advice, not a gate: if the user picks a different entry point, follow them and note the trade-off once.
- Never recommend skipping a step you have not read the skill for.
- Do not invent tracker/label configuration; if a flow needs an issue tracker and none is configured, ask which one (or default to local Markdown files) instead of running any upstream setup that rewrites repo config.
