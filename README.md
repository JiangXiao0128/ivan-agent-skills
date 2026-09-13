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
