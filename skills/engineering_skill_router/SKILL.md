# Engineering Skill Router

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from mattpocock/skills (upstream: engineering/ask-matt (+ its phase-boundary notes)), MIT License, commit 0cf239c, rewritten in this adaptation's own words. No upstream text, scripts, or hooks were copied or run; no config was changed and no MCP was registered.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: 0/100 LOW SAFE, no executable scripts. 
- 同步状态：已同步 GitHub 真源 ivan-agent-skills；2026-12-18 更新为全量 93 个 Muse custom skill 的路由清册（见下「全量清册」），并标注 orca_isolated_pilot 退役。Codex 兼容。Plain Markdown, no host-specific tool names in the rules, so Codex / WorkBuddy / dsh can read it as-is; adapt the wrapper if a host's format differs, not the rules.
- Maintenance rule (so this router stops expiring): every time a skill is added, retired, or materially rescoped, update the inventory below in the same sync. The count is a dated snapshot — recount the skill directories before trusting it; each skill's own `skill.yaml` description is the trigger authority and its `SKILL.md` is the behaviour authority. This router's one-liners are orientation only.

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

- Knowledge lives in someone else's head → `decision_questionnaire`. A step only a human can perform → `human_steps_wizard`. A message that did not land → `plain_reexplain`. Reading legwork against primary sources → `primary_source_research` (its output feeds the sharpening step; it does not replace thinking). Recurring-life workflow specs → `workflow_loop_spec`. Docs-site target state → `docs_site_target`. Designing an agent software factory → `software_factory_language`. Writing from raw material → `writing_process`. A thing the user can describe but cannot name → `reframe_poteto` (expert vocabulary first, then build). Re-deriving why existing/AI-written code is shaped as it is → `rederive_code`.
- Teaching/learning a concept → `socratic_tutor`. Writing skills or agent-facing docs → `skill_creator`; distilling a good session into a cheaper-model skill → `skill_distill_loop`; scanning a third-party skill before installing → `skillspector_tool`; turning a book/document into a skill → `book_to_skill`. Destructive-command guard and office-hours questioning → `gstack_review_guard`.
- Design/UI work does not start from taste: personal surfaces read `personal_aesthetic` first (settled school, wine-red Light / Klein-blue Dark accent), tokens from `humanistic_glass_design_md`, composition inside that boundary via `frontend_design`, material via `liquid_glass_ui` / `shader_gradient_bg`, review via `ui_ux_audit` / `taste_calibration` / `hallmark_floor_gate` / `impeccable_detector` / `unslop_redesign` / `accessibility_web` / `apple_hig_review`.
- Retired, never route here: `orca_isolated_pilot` (退役 2026-12-18, historical record only). Parallel coding uses plain git worktrees + existing agents or Muse subagents/workflows; reopening Orca needs the user's explicit new decision plus fresh audit.

## 全量清册：93 个 Muse custom skill 路由表 (2026-12-18 snapshot)

Scope: the 93 Muse custom skills synced to `ivan-agent-skills` under
`skills/`. Grouped by routing job; within a group, pick by the situation
named, then read that skill before acting. A skill appearing here is not a
recommendation to use it — gates inside each skill (authorization, cost,
exam/mainline timing) still apply.

### 工程主流程与纪律 (idea → shipped, debugging, review)

`engineering_skill_router` (this file) · `grill_interview` (stress-test a
plan to decision closure) · `domain_modeling` (glossary/ADR paper trail) ·
`throwaway_prototype` (runnable answer to one design question) ·
`spec_and_tickets` (spec → tracer-bullet tickets) ·
`engineering_implement` (build from spec/tickets) · `tdd_red_green`
(test-first loop) · `spec_standards_review` (standards vs spec review) ·
`pr_description` (PR body) · `agent_session_retro` (session retrospective) ·
`issue_triage` (incoming issue pile) · `systematic_debugging` (broken and
resisting diagnosis) · `codebase_architecture` (deep modules/seams) ·
`wayfinder_planning` (huge foggy effort) · `decision_questionnaire`
(blocker in someone else's head) · `human_steps_wizard` (human-only steps) ·
`session_handoff` (compact for a fresh agent) · `karpathy_discipline`
(smallest surgical solution) · `ponytail_reuse` (least new code, reuse
first) · `rtk_output_compression` (token-saving command output) ·
`gstack_review_guard` (multi-perspective diff review + destructive guard) ·
`software_factory_language` (agent software-factory vocabulary) ·
`docs_site_target` (docs-site target state) · `cli_anything_builder`
(agent-native CLI for existing software) · `mcp_builder` (MCP server /
connector) · `graphify_code_graph` (local code knowledge graph) ·
`playwright_cli_testing` (repeatable browser UI verification) ·
`visual_testing` (screenshot baselines) · `rea_reverse_engineering`
(lawful binary/app reverse engineering) · `autoresearch_experiments`
(overnight single-GPU training loops) · `firecrawl_web_markdown` (public
JS-rendered page → Markdown, second tool only)

### 安全与审计

`security_audit` (codebase security audit) · `agentic_actions_auditor`
(CI agent prompt-injection paths) · `skillspector_tool` (scan third-party
skills before installing) · `agent_reach_guardrails` (login-walled/Chinese
platform reading guardrails, no cookie extraction)

### 设计 / UI / 审美 (settled school governs personal surfaces)

`personal_aesthetic` (governing record: P1 Humanistic Glass + P2补入，
wine-red Light / Klein-blue Dark) · `humanistic_glass_design_md` (token
DESIGN.md, lint/diff) · `frontend_design` (composition inside the settled
boundary) · `liquid_glass_ui` (floating refraction material) ·
`shader_gradient_bg` (ambient shader backdrop) · `design_md_reference`
(DESIGN.md anatomy reference, no brand copying) · `ui_ux_pro_max_reference`
(pre-build brief method only) · `ui_animation` (motion discipline) ·
`emil_ui_details` (non-motion interface details) · `diagram_design`
(editorial HTML/SVG diagrams) · `dashboard_honest_data` (honest data
surfaces) · `ui_ux_audit` (measured interface audit) · `taste_calibration`
(showcase-surface taste) · `hallmark_floor_gate` (tiered design gates) ·
`impeccable_detector` (AI-slop detector + refinement words) ·
`unslop_redesign` (redesign template-looking UI) · `accessibility_web`
(WCAG 2.2 AA audit) · `apple_hig_review` (iPhone-facing UI review)

### 游戏 / IP / 媒体创作

`game_studio_workflow` (light studio skeleton) · `gamedev_engine_router`
(identify engine first) · `ue_engine_control` (Unreal via MCP, gated) ·
`opengame_craft` (game craft/QA handbooks) · `novel_to_game` (story → game
adaptation) · `sculta_forma_props` (hard-surface props → GLB) ·
`acestep_music` (BGM/score on own GPU endpoint, gated) · `hyperframes`
(deterministic HTML video) · `video_shotcraft` (product promo from page
captures) · `storyboard_short_film` (multi-segment generated short film) ·
`rea_video` (shot-by-shot video reverse engineering)

### Agent / 记忆 / Skill 治理

`context_engineering` (what the agent sees, when) · `memory_claim_audit`
(claim-by-claim memory fact-check) · `memory_compression` (cross-session
compression mechanisms) · `nuwa_distillation` (distill a public figure/topic
from public sources) · `skill_creator` (create/evaluate skills) ·
`skill_distill_loop` (teacher → student skill trials) · `book_to_skill`
(book/document → skill) · `wechat_ilink_bridge` (WeChat iLink, owner-only,
audit-gated) · `workflow_loop_spec` (recurring workflow specification)

### 研究 / 知识 / 写作 / 学习

`primary_source_research` (high-trust primary sources) ·
`last30days_research` (recent community signals, public only) ·
`reframe_poteto` (expert vocabulary for an unnamed thing) ·
`plain_reexplain` (re-pitch what did not land) · `writing_process`
(fragments → beats → shape) · `humanizer_prose` (remove AI-prose tells) ·
`academic_integrity_writing` (integrity-gated academic writing) ·
`socratic_tutor` (mastery tutoring) · `rederive_code` (re-derive code
decisions Socratically) · `study_pack_flashcards` (notes/quiz/flashcards
with source quotes) · `notion_obsidian_sync` (Notion → Obsidian pull-only) ·
`obsidian_markdown_bases` (Obsidian Markdown/Bases) · `markitdown_tool`
(local documents → Markdown) · `officecli_tool` (docx/xlsx/pptx via
OfficeCLI)

### 生活 / 工作 / 沟通

`adhd_action_first` (action-first work replies with depth) ·
`scheduled_briefing_delivery` (scheduled briefing language/format gates) ·
`career_ops_jobsearch` (job fit, résumé, applications — never auto-apply) ·
`marketing_sales_skills` (positioning, copy, pricing, honest outreach) ·
`how_to_live_better_mining` (evidence-graded life-decision handbook mining)

### 已退役 (retired — historical record only, never route)

`orca_isolated_pilot` — 退役 2026-12-18. Do not install, pilot, propose or
route work to Orca; see its file header. Parallel work: plain git worktrees
+ existing agents, or Muse subagents/workflows.

## Red lines

- Routing is advice, not a gate: if the user picks a different entry point, follow them and note the trade-off once.
- Never recommend skipping a step you have not read the skill for.
- Do not invent tracker/label configuration; if a flow needs an issue tracker and none is configured, ask which one (or default to local Markdown files) instead of running any upstream setup that rewrites repo config.
