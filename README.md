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
