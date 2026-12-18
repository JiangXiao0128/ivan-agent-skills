# ivan-agent-skills · IASL v0 (Phase 2)

可追溯的 Agent Skill 源资产库（Source-of-truth Skill Library）。

每个收录的 Skill 都固定（pin）到上游 GitHub 仓库的**完整 commit SHA**，保留**上游许可证**，
并通过 `registry/sources.lock.json` 与 `registry/manifest.json` 实现「上游 → 库内副本 → 部署副本」全链路可追溯。

## 目录结构

```
ivan-agent-skills/
├── README.md                     # 本文件
├── AGENTS.md                     # Agent 协作与变更规则
├── .gitignore
├── THIRD_PARTY_NOTICES.md        # 第三方许可证声明（全部 MIT）
├── registry/
│   ├── sources.lock.json         # 四个 Skill 的固定版本（commit SHA / 许可证 / 来源）
│   └── manifest.json             # 源↔库↔部署三方内容一致性指纹
├── skills/
│   ├── find-skills/              # ← vercel-labs/skills
│   ├── grill-me/                 # ← mattpocock/skills
│   ├── planning-with-files/      # ← OthmanAdi/planning-with-files
│   └── agent-handoff/            # ← WeirdSky924/agent-handoff-skill
├── references/
│   └── grilling.md               # grill-me 依赖的 grilling 工作流（IASL 派生版本）
├── templates/
│   └── skill-template/           # 新 Skill 起步模板
└── docs/
    ├── provenance.md             # 版本固定（pin）方法论与复现步骤
    ├── deployment.md             # ~/.agents/skills 部署说明
    └── verification-phase2.md    # Phase 2 十项验收报告
```

## 收录 Skill 一览

| Skill | 上游来源 | 固定 commit | 许可证 | 本库路径 |
|---|---|---|---|---|
| find-skills | [vercel-labs/skills](https://github.com/vercel-labs/skills) | `d667282815248da03a08a18272b5d2eef9caf77c` | MIT | `skills/find-skills/` |
| grill-me | [mattpocock/skills](https://github.com/mattpocock/skills) | `3cca18b368ae95cdbdebbff572ccafa662551015` | MIT | `skills/grill-me/` |
| planning-with-files | [OthmanAdi/planning-with-files](https://github.com/OthmanAdi/planning-with-files) | `1ec8f4eb5c683e31644856d98f9abde0d5a53448` | MIT | `skills/planning-with-files/` |
| agent-handoff | [WeirdSky924/agent-handoff-skill](https://github.com/WeirdSky924/agent-handoff-skill) | `ef01fa9db0ea0aab19141954644a1049da4da795` | MIT | `skills/agent-handoff/` |

固定时间：2026-09-13。完整元数据见 `registry/sources.lock.json`。

### 转载技能收录（WorkBuddy 用户级，28 个）

除上述 4 个上游固定 Skill 外，本库另收录了用户在 WorkBuddy 中安装的全部 28 个技能
（逐字节复制，来源市场/skillId/版本等溯源见 `registry/local-skills.lock.json`，
清单与许可证状态见 `docs/local-skills.md`，许可证声明见 `THIRD_PARTY_NOTICES.md` 第 5 节）。
收录时排除项：>1MB 的二进制素材（仅 pink-crystal-workbuddy-skin 的 2 个动态背景文件）；
与上游固定版重复的 `find-skills`、`grill-me` 未重复收录。

## 部署位置

四个 Skill 以相同内容部署至 `C:\Users\<user>\.agents\skills\<skill-name>\`（与 DSH 共享
Agent 技能根目录约定一致）。库内 `skills/` 为源真值（source of truth）；部署副本由库内副本
复制生成，二者内容一致性由 `registry/manifest.json` 的指纹核验。

## 派生与裁剪说明（合规透明）

- `references/grilling.md`：mattpocock/skills 中 `grilling` 工作流的 **IASL 派生版本**，
  保留原文并附派生声明（grill-me 依赖该工作流，故随库固化）。上游 MIT 许可证允许派生。
- `skills/agent-handoff/`：上游根目录的 3 张 README 配图（`assets/readme/*.png`，纯文档
  插图、非技能功能文件）未纳入本库，其余全部文件（SKILL.md、scripts、references、templates、
  agents、LICENSE）逐字节保留。
- 每个 `skills/<name>/` 目录内均保留上游 `LICENSE`（MIT）。

## 验证

- 源↔库↔部署一致性：`registry/manifest.json`（SHA-256 指纹）。
- Git 工作区整洁：`git diff --cached --check` 通过。
- 功能验证（Windows）：见 `docs/verification-phase2.md` 十项验收报告。

## Muse 同步 Skill（2026-12-17）

以下 41 个 skill 由 Muse（小缪）同步至本仓作为真源，供 Codex / dsh / WorkBuddy / Muse 拉取使用。原有 32 个 skill 保留不动。每个目录含 `SKILL.md` + `skill.yaml`，来源与许可证见各 `SKILL.md` 头部；第三方适配均为自有措辞重写，安装前已做 SkillSpector 静态扫描。适用 agent：Codex 兼容，正文避免 Muse 专有工具名；dsh/WorkBuddy 不兼容时按 REA 逆向适配，不硬装。

| Skill | 分类 | 用途 | 路径 |
|---|---|---|---|
| academic_integrity_writing | Academic | Write and revise academic work behind integrity gates - verified citations, claim-level source checks, anti-sycophancy review, and human authorship - inspired by academic-research-skills without copying its text. | `skills/academic_integrity_writing/` |
| accessibility_web | UI/UX | Audit web surfaces against WCAG 2.2 AA - local axe pass, keyboard/focus walk, measured contrast in light and dark themes, glass-material failure points, ARIA and form discipline. Adapted from Community-Access/accessibili | `skills/accessibility_web/` |
| acestep_music | Audio | Generate BGM, sound atmosphere and IP score with ACE-Step 1.5 on the user's own Modal or RunPod GPU endpoint - account and payment authorization gate, per-batch budget, multi-take records, mandatory human listening revie | `skills/acestep_music/` |
| agentic_actions_auditor | Security | Audit CI workflows that run AI agents for prompt-injection paths - attacker-controlled input reaching an agent with elevated permissions - as a checklist to enable when automation goes live. | `skills/agentic_actions_auditor/` |
| book_to_skill | Knowledge | Turn a book or document the user owns (PDF, EPUB, DOCX, HTML, Markdown, TXT, RTF, MOBI/AZW) into a structured on-demand agent skill - frameworks, mental models, decision rules, anti-patterns, per-chapter files, glossary  | `skills/book_to_skill/` |
| context_engineering | Work and knowledge | Curate what an agent sees, when it sees it and how it is structured, using a five-layer context hierarchy from persistent rules down to the current error. Use when starting a session or project, switching tasks, setting  | `skills/context_engineering/` |
| dashboard_honest_data | UI/UX | Honest-data principles for health/bookkeeping notebooks and other data surfaces - missing records never plotted as zero, no loud percentages on tiny bases, truthful axes and gaps, empty/tiny/stale/error states, three-wid | `skills/dashboard_honest_data/` |
| diagram_design | Design | Create editorial-quality diagrams as one self-contained HTML file with inline SVG - architecture, flowchart, sequence, state machine, ER/data model, timeline, swimlane, quadrant, tree, org chart, layer stack, Venn, pyram | `skills/diagram_design/` |
| frontend_design | Creation | Give distinctive, intentional visual design direction when building or restyling a web page, app UI, space, dashboard, portfolio, game or IP site, merging or splitting a set of spaces, or when a design looks generic or t | `skills/frontend_design/` |
| game_studio_workflow | Game Development | Run game work on a light studio skeleton - one-page brief freeze, prototype first, cut list, smoke-check and playtest evidence, scope-check, and canon separated from production - without importing a 49-agent template. | `skills/game_studio_workflow/` |
| gamedev_engine_router | Game Development | Identify the game engine from project fingerprints (UE, Unity, Godot, Web) before answering, then load only the minimum engine-specific knowledge so conventions from one engine never leak into another. | `skills/gamedev_engine_router/` |
| graphify_code_graph | Development | Build and query a local code-only knowledge graph of a codebase with the isolated graphify install, with LLM backends disabled, to answer structure, call-path and impact questions with source locations. | `skills/graphify_code_graph/` |
| grill_interview | Communication | Interview that stress-tests a plan, design, or idea to actual decision closure - design-tree frontier questioning one question at a time with brakes, mechanism chain (phenomenon to mechanism to evidence to counterexample | `skills/grill_interview/` |
| gstack_review_guard | Engineering | Multi-perspective diff review (correctness/security/data/performance/boundary) with blocking-vs-nit grading, a destructive-command confirmation guard, and office-hours idea questioning before building. Adapted from garry | `skills/gstack_review_guard/` |
| humanistic_glass_design_md | Design | Keep the user's Humanistic Glass design system as one machine-readable DESIGN.md - YAML tokens plus rationale - and guard it with lint (broken references, WCAG contrast, orphaned tokens) and token-level diff against regr | `skills/humanistic_glass_design_md/` |
| hyperframes | Media | Create and edit deterministic videos as HTML compositions - data-start/data-duration/data-track-index timeline attributes, paused seekable GSAP animation registered on window.__timelines, frame-by-frame headless Chrome r | `skills/hyperframes/` |
| last30days_research | Research | Research a topic's recent community signals from zero-config public sources only (Reddit, Hacker News, GitHub, Polymarket and similar), scored by engagement with source and time-window labels, never by reading browser co | `skills/last30days_research/` |
| liquid_glass_ui | Design | Real-refraction liquid glass for web UI - WebGL/SVG-displacement glass that bends the backdrop at its edge instead of a blurred rectangle, for floating toolbars, command palettes, drawers, menus and temporary overlays. U | `skills/liquid_glass_ui/` |
| markitdown_tool | Development | Convert local files (PDF, DOCX, PPTX, XLSX and other document formats) to Markdown with the isolated markitdown install, for ingestion, summarization and downstream text processing. Local files only, never untrusted URLs | `skills/markitdown_tool/` |
| mcp_builder | Work and knowledge | Design, build, test and evaluate a Model Context Protocol (MCP) server or Muse custom connector that exposes an external API or local data source as well-designed tools. Use whenever the user wants to write an MCP server | `skills/mcp_builder/` |
| memory_claim_audit | Knowledge | Fact-check persistent memory claim by claim - inventory memory and instruction files, split them into atomic claims, verify each against Notion, GitHub, and local project files, and report a verdict table (confirmed, sta | `skills/memory_claim_audit/` |
| notion_obsidian_sync | Knowledge Management | Pull Notion databases and page bodies into an Obsidian vault as Markdown with frontmatter properties - body pull-only, property push/bidirectional exists upstream but is disabled until the user grants new write authoriza | `skills/notion_obsidian_sync/` |
| nuwa_distillation | Research | Distill a public figure's or a topic's thinking into mental models, decision heuristics, expression patterns and honest limits from public sources only, with extrapolation clearly separated from the person's actual views | `skills/nuwa_distillation/` |
| obsidian_markdown_bases | Work and knowledge | Create and edit Obsidian Flavored Markdown notes and Obsidian Bases (.base) database views as plain text files. Use whenever the user works with an Obsidian vault or mentions wikilinks, embeds, callouts, frontmatter prop | `skills/obsidian_markdown_bases/` |
| officecli_tool | Documents | Create, read, edit, render and validate Word docx, Excel xlsx and PowerPoint pptx files with the isolated OfficeCLI binary at ~/workspace/tools/officecli/officecli (v1.0.165) - resume, reports, decks, spreadsheets, rende | `skills/officecli_tool/` |
| playwright_cli_testing | Development | Drive a real browser from the terminal with the isolated playwright-cli install to verify web UIs repeatably, using only a disposable test profile and never the user's logged-in browser state or cookies. | `skills/playwright_cli_testing/` |
| rea_reverse_engineering | Engineering | Reverse engineer shipped binaries, Electron/JavaScript apps, APKs, .NET assemblies, firmware and captures with REA-style evidence routing - explain features, compare versions, decompile - only for lawful research on soft | `skills/rea_reverse_engineering/` |
| scheduled_briefing_delivery | Communication | Read before delivering any scheduled or proactive briefing, news push or lesson, and deliver it in the exact language variety and script the user asked for, with every promised item and source link verified in the delive | `skills/scheduled_briefing_delivery/` |
| shader_gradient_bg | Design | Animated WebGL shader gradient backgrounds - low-saturation warm flowing mesh gradients behind solid content surfaces, designed to be refracted by liquid-glass floating overlays. Use when building or restyling Muse space | `skills/shader_gradient_bg/` |
| skill_creator | Work and knowledge | Create, edit, evaluate and improve Muse custom skills with test prompts, with-skill vs baseline A/B runs, trigger-rate checks and description optimization. Use whenever the user wants to turn a workflow into a skill, add | `skills/skill_creator/` |
| skillspector_tool | Security | Scan any third-party AI agent skill with NVIDIA SkillSpector before installing it - static analysis for prompt injection, data exfiltration, privilege escalation, supply-chain and MCP risks, 0-100 risk score with install | `skills/skillspector_tool/` |
| socratic_tutor | Education | Structured Socratic tutoring to genuine mastery when the user asks to be taught, quizzed, or drilled - diagnostic placement at a cross-exam zero-basis baseline, a 0-5 skill map rendered sparingly, one question at a time, | `skills/socratic_tutor/` |
| storyboard_short_film | Media | Produce a multi-segment generated short film that follows the user's storyboard timings, world rules, character references and continuity instead of generating first and checking later. | `skills/storyboard_short_film/` |
| study_pack_flashcards | Education | Turn supplied study material into a study pack with notes, quizzes and flashcards where every question carries a verbatim source quote, using Muse itself instead of any external LLM key. | `skills/study_pack_flashcards/` |
| systematic_debugging | Engineering | Debug by root-cause phases instead of guessing, and verify before declaring anything fixed, adapted for Muse work including UE demo and terminal fake-fix traps. | `skills/systematic_debugging/` |
| ue_engine_control | Game Development | Guide for controlling Unreal Editor through an MCP plugin - pick EngineWire for UE up to 5.8 or db-lyon/ue-mcp for 5.9/rollback (never both), project-copy plus version-control read-only first, token treated as a password | `skills/ue_engine_control/` |
| ui_animation | Design | Design, implement and review UI motion - duration and easing defaults, interruptible CSS transitions over keyframes, springs with restraint, gesture/drag with velocity handoff, overlay continuity from the trigger, and pr | `skills/ui_animation/` |
| ui_ux_audit | Design | Audit a rendered interface by measuring it instead of reasoning about it - three widths (360/768/1280), light and dark, every view and every state (loading/empty/error), screenshots actually looked at, keyboard walk and  | `skills/ui_ux_audit/` |
| video_shotcraft | Media | Make cinematic product promo videos from real page captures using 124 shot recipe cards (150 shots), beat sync and sound design, rendered with Remotion to an editable MP4 plus source, with JianYing/CapCut CN export. Use  | `skills/video_shotcraft/` |
| visual_testing | Engineering | Local Playwright screenshot baselines to catch silent style drift in spaces and frontends - deterministic fixtures, masking dynamic content, both themes and key widths, baseline updates only with human confirmation, pers | `skills/visual_testing/` |
| wechat_ilink_bridge | Communication | Audit-gated guide for connecting Muse to WeChat via Tencent's official iLink/ClawBot bot channel, with owner-only handling, credential isolation and no connection until the user personally scans and binds. | `skills/wechat_ilink_bridge/` |

风险注记：UE 引擎控制、acestep 音乐、Notion-Obsidian 同步、微信 iLink 桥仅为 skill 说明，实际连接/注册/写回需本人授权；桌面控制类未收录。

## Muse 同步 Skill 第二批（2026-12-17）

新增 25 个：mattpocock/skills 去重摘取 21（grill 已吸收不重复，重复/窄场景 12 项不装）、cloudflare/security-audit-skill 摘 security_audit、pbakaus/impeccable 摘 impeccable_detector、Nutlope/hallmark 摘 hallmark_floor_gate、Leonxlnx/taste-skill 摘 taste_calibration（sponsor 推广排除）。全部自有措辞重写，装前 SkillSpector 静态 --no-llm 扫描（mattpocock 多为 0-26，taste 72 误报，security/impeccable/hallmark 上游 100 只摘思路不装原文）。Muse 同步合计 66，原有 32 保留，仓内共 98。Codex 兼容；dsh/WorkBuddy 不兼容时 REA 适配。

| Skill | 分类 | 用途 | 路径 |
|---|---|---|---|
| agent_session_retro | Muse 同步 2026-12-17 第二批 | Conduct a retrospective on a coding/agent session and propose improvements to the agent environment: navigation pointers, automated checks, coding standards for the reviewer, steering-file hygiene, tool economy, no-op in | `skills/agent_session_retro/` |
| codebase_architecture | Muse 同步 2026-12-17 第二批 | Design deep modules and find deepening opportunities: module/interface/depth/seam/adapter/leverage/locality vocabulary, deletion test, design-it-twice alternative interfaces, architecture survey with before/after candida | `skills/codebase_architecture/` |
| decision_questionnaire | Muse 同步 2026-12-17 第二批 | Turn a decision the user cannot fully answer into a questionnaire for the person who holds the missing knowledge: grill the send (recipient, what must come back), then write a discovery questionnaire aimed at the gap, mo | `skills/decision_questionnaire/` |
| docs_site_target | Muse 同步 2026-12-17 第二批 | Measure a library documentation site against a target state: quick start per mode, Learn teaching concepts in learning-graph order, task Guides, one Reference entry per public export, one home per fact, checked examples, | `skills/docs_site_target/` |
| domain_modeling | Muse 同步 2026-12-17 第二批 | Build and sharpen a project's domain model: challenge fuzzy or overloaded terms, maintain GLOSSARY.md as a pure glossary, record hard-to-reverse decisions as ADRs, and leave a documentation paper trail while grilling a p | `skills/domain_modeling/` |
| engineering_implement | Muse 同步 2026-12-17 第二批 | Implement work from a spec or tickets: single-ticket mode in this context, or whole-spec mode treating tickets as a task graph with a ready frontier, parallel implementer subagents in worktrees, merges onto one integrati | `skills/engineering_implement/` |
| engineering_skill_router | Muse 同步 2026-12-17 第二批 | Route an engineering situation to the right skill or flow: idea to ship main flow, on-ramps for bugs, issue piles and foggy huge efforts, codebase-health upkeep, phase-boundary choices (continue, clear, handoff, subagent | `skills/engineering_skill_router/` |
| hallmark_floor_gate | Muse 同步 2026-12-17 第二批 | Tiered design gates - Floor (never waivable correctness, accessibility, honesty), Reflex (model defaults, waivable only on the record), Finish (reported, never blocking) - plus sloplint layering (static, render, judged), | `skills/hallmark_floor_gate/` |
| human_steps_wizard | Muse 同步 2026-12-17 第二批 | Guide a human through steps only they can perform: provisioning, credential or CI-secret setup, unfamiliar third-party dashboards, one-off migrations and cutovers, as a staged checklist or interactive script with confirm | `skills/human_steps_wizard/` |
| impeccable_detector | Muse 同步 2026-12-17 第二批 | Deterministic AI-slop detector idea (static and rendered tells - default fonts, purple gradients, nested cards, eyebrow labels, cramped spacing, missing states) plus eight bounded refinement command words - polish, quiet | `skills/impeccable_detector/` |
| issue_triage | Muse 同步 2026-12-17 第二批 | Triage incoming issues and external PRs through category and state roles (bug/enhancement; needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix): verify claims, check redundancy and prior rejections, grill | `skills/issue_triage/` |
| plain_reexplain | Muse 同步 2026-12-17 第二批 | Re-pitch the last message when it did not land: restore missing context, use plain simplified technical language and the project's glossary vocabulary, check what the listener now has. Use when the user says wait, what,  | `skills/plain_reexplain/` |
| pr_description | Muse 同步 2026-12-17 第二批 | Write a pull request body: smallest visual that shows the change (pseudocode, call tree, component tree, file tree, sequence diagram, diff sketch), before/after evidence that it works, and a merge-danger call (one-way vs | `skills/pr_description/` |
| primary_source_research | Muse 同步 2026-12-17 第二批 | Investigate a question against high-trust primary sources (official docs, source code, specs, first-party APIs) and capture findings as a cited Markdown file, ideally via a background agent while main work continues. Use | `skills/primary_source_research/` |
| security_audit | Muse 同步 2026-12-17 第二批 | Codebase security audit workflow - guidance vs diff-review vs full-audit mode selection, threat-model-first reading, unit review with second check and cross-unit pass, six-phase audit with coverage ledger and independent | `skills/security_audit/` |
| session_handoff | Muse 同步 2026-12-17 第二批 | Compact the current conversation into a handoff document a fresh agent can pick up: dated, state-check warnings, pointers instead of duplicated artefacts, suggested skills, sensitive information redacted. Use when moving | `skills/session_handoff/` |
| software_factory_language | Muse 同步 2026-12-17 第二批 | Shared language for designing a software factory: task, trigger, run, runner, ticket tracker, ticket source, git host, orchestrator, observability platform; three brakes (automated checks, automated review, human review) | `skills/software_factory_language/` |
| spec_and_tickets | Muse 同步 2026-12-17 第二批 | Turn a settled conversation into a spec (problem, solution, user stories, implementation and testing decisions, out of scope) without re-interviewing, then break it into tracer-bullet vertical-slice tickets each declarin | `skills/spec_and_tickets/` |
| spec_standards_review | Muse 同步 2026-12-17 第二批 | Review changes since a fixed point (commit, branch, tag, merge-base) along two separate axes: Standards (repo documented coding standards plus a code-smell baseline) and Spec (does the diff faithfully implement the origi | `skills/spec_standards_review/` |
| taste_calibration | Muse 同步 2026-12-17 第二批 | Calibrate aesthetic judgement on showcase surfaces - landing, product, game, IP and portfolio pages and their copy - so they stop reading as AI-templated. Subject kind sets the effect budget, show the real thing big and  | `skills/taste_calibration/` |
| tdd_red_green | Muse 同步 2026-12-17 第二批 | Test-driven development: red-green loop in vertical slices, tests at pre-agreed seams through public interfaces, anti-patterns (implementation-coupled, tautological, mock drift, horizontal slicing), mocking only at syste | `skills/tdd_red_green/` |
| throwaway_prototype | Muse 同步 2026-12-17 第二批 | Build a throwaway prototype to answer one design question: logic/state-model branch (single self-contained HTML demo with free-play and guided scenarios) or UI branch (radically different variants on one route behind a s | `skills/throwaway_prototype/` |
| wayfinder_planning | Muse 同步 2026-12-17 第二批 | Plan a huge, foggy effort bigger than one agent session as a shared map of decision tickets: name the destination, chart the frontier, keep not-yet-specified fog separate from out-of-scope, resolve one decision ticket pe | `skills/wayfinder_planning/` |
| workflow_loop_spec | Muse 同步 2026-12-17 第二批 | Specify recurring workflows by grilling: find loops in the user's life worth delegating, define trigger, checkpoint placement (push right), and the decision-ready brief, until an implementer could build it without asking | `skills/workflow_loop_spec/` |
| writing_process | Muse 同步 2026-12-17 第二批 | Writing from raw material in two phases: explore (mine fragments without structure, hunt the leading word) then exploit (assemble beats or shape paragraph by paragraph, grounding every concept before leaning on it). Use  | `skills/writing_process/` |

## Muse 同步 Skill 第四批（2026-12-17 深夜）

小帆从 2026 stars 前50 选的 14 个新摘取（taste-skill 已在第二批摘为 taste_calibration，本批核验不重建）：karpathy_discipline、ponytail_reuse、design_md_reference、emil_ui_details、adhd_action_first、agent_reach_guardrails、autoresearch_experiments、rtk_output_compression、cli_anything_builder、orca_isolated_pilot、career_ops_jobsearch、humanizer_prose、how_to_live_better_mining、marketing_sales_skills。全部自有措辞 guidance-only，装前 SkillSpector 静态 --no-llm 扫描报分（Agent-Reach/ponytail/emil/i-have-adhd 上游 100 只摘思路不装原文/hooks/二进制；orca 仅隔离试点评估不装主力机；Agent-Reach 登录墙 cookie 机制明确拒绝）。第三批 6 个（opengame_craft、rea_video、novel_to_game、rederive_code、skill_distill_loop、memory_compression）已于同日晚些同步，commit 349432b。Codex 兼容；dsh/WorkBuddy 不兼容时 REA 适配。

| Skill | 路径 |
|---|---|
| karpathy_discipline | `skills/karpathy_discipline/` |
| ponytail_reuse | `skills/ponytail_reuse/` |
| design_md_reference | `skills/design_md_reference/` |
| emil_ui_details | `skills/emil_ui_details/` |
| adhd_action_first | `skills/adhd_action_first/` |
| agent_reach_guardrails | `skills/agent_reach_guardrails/` |
| autoresearch_experiments | `skills/autoresearch_experiments/` |
| rtk_output_compression | `skills/rtk_output_compression/` |
| cli_anything_builder | `skills/cli_anything_builder/` |
| orca_isolated_pilot | `skills/orca_isolated_pilot/` |
| career_ops_jobsearch | `skills/career_ops_jobsearch/` |
| humanizer_prose | `skills/humanizer_prose/` |
| how_to_live_better_mining | `skills/how_to_live_better_mining/` |
| marketing_sales_skills | `skills/marketing_sales_skills/` |
## Muse 同步 Skill 第五批（2026-12-18）

新增 2 个：personal_aesthetic（小帆个人审美流派，P1 Humanistic Glass 基调管交互、P2 个人审美补入小元素，2026-12-18 grill 定案：砼核背景大留白冷灰只深色、巴洛克金银饰边角/交互边框/暗纹/衬线标题分割线、酒红日间强调克莱因蓝夜间、液态玻璃最爱/丝绒背景板/液态金属虹光印花集特定板块如任务栏、裂痕不用、场景统一中等、Y2K 古早前卫低面数、可配置默认克制、影像不重要、华丽密度看截图喊停）；reframe_poteto（土豆姐 Lauren Tan @poteto 官方 pstack reframe 自有措辞适配，cursor/plugins 上游，教专家词+相邻领域借词+重写描述）。装前 SkillSpector 静态 --no-llm 扫描：personal_aesthetic 0/100 SAFE，reframe_poteto 8/100 SAFE。Codex 兼容；dsh/WorkBuddy 不兼容时 REA 适配。

| Skill | 路径 |
|---|---|
| personal_aesthetic | `skills/personal_aesthetic/` |
| reframe_poteto | `skills/reframe_poteto/` |

### personal_aesthetic reframe 优化（2026-12-18）

按 reframe_poteto 方法优化第一批+第二批：文首加执行核心清单（P1 原文完整保留文末附录 A 作证据）、适用范围标注（全局原则/LT 专属/提案待确认/已被覆盖）、冲突覆盖表（强调色以 P2 酒红日间/克莱因蓝夜间为准，Round 02/08 候选作历史）、材质层级与砼核/丝绒二选一规则、语义令牌表（组件只引用语义令牌，候选值验对比度后冻结）、状态矩阵与验收清单。SkillSpector 静态 --no-llm 0/100 SAFE。

### 第一优先冲突修复（2026-12-18）

按全量 skill 审计第一优先修复五处冲突：humanistic_glass_design_md 与 liquid_glass_ui 对齐 personal_aesthetic 定案（酒红日间 Light 强调、克莱因蓝夜间 Dark 强调，暗金降为巴洛克装饰金、暮鸢紫已覆盖不启用、墨绿淘汰；DESIGN.md 模板令牌同步，夜间克莱因蓝为提亮候选 #4D7CFF 待截图冻结）；frontend_design 加边界（个人界面先读 personal_aesthetic，令牌取 humanistic_glass_design_md，aesthetic risk 只花在定案未管辖的轴上）；engineering_skill_router 更新为全量 93 个 Muse custom skill 路由清册（按路由职责分组，加/退役同批更新清册）；orca_isolated_pilot 退役标注（不装、不试点、不路由，历史评估记录保留，重开需小帆明确新决定+重新审计）。SkillSpector 静态 --no-llm：liquid_glass_ui / engineering_skill_router / orca_isolated_pilot 0/100 SAFE，frontend_design 12/100 SAFE（既有来源路径误报），humanistic_glass_design_md 37/100 CAUTION（既有审计文本关键词误报，文件内已记录人工审计）。
