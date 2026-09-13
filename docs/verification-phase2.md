# IASL v0 Phase 2 — 十项验收报告

- 验收时间：2026-09-13
- 验收范围：四个上游 Skill 版本固定、`ivan-agent-skills` 库建立、`~/.agents/skills` 部署、
  Windows 功能验证、Notion 登记、GitHub 远端一致性
- 本地库：`C:\Users\江晓\IASL\ivan-agent-skills`（分支 `main`）

## 十项验证结果

| # | 验收项 | 结果 | 证据 |
|---|---|---|---|
| 1 | 四个上游 Skill 版本固定（完整 commit SHA / 许可证 / 来源） | ✅ PASS | `registry/sources.lock.json`：find-skills=`vercel-labs/skills@d6672828…`、grill-me=`mattpocock/skills@3cca18b3…`、planning-with-files=`OthmanAdi/planning-with-files@1ec8f4eb…`、agent-handoff=`WeirdSky924/agent-handoff-skill@ef01fa9d…`；均为 2026-09-13 以 `git ls-remote HEAD` 取得并经 codeload 归档（`archive/<sha>.tar.gz`）复现的确切提交树；四者均为 MIT |
| 2 | 库结构完整（README / AGENTS / .gitignore / THIRD_PARTY_NOTICES / sources.lock.json / skills 四目录 / templates/skill-template / docs） | ✅ PASS | 全部存在且已纳入 git 提交；结构见 README「目录结构」 |
| 3 | grill-me 的 grilling 工作流存入 references/grilling.md 并标记 IASL 派生版本 | ✅ PASS | `references/grilling.md` 头部含 `IASL DERIVED VERSION` 声明（上游 mattpocock/skills@3cca18b3 `skills/productivity/grilling/SKILL.md`，原文保留+派生注记） |
| 4 | 四个 Skill 部署至 `~/.agents/skills/<skill-name>/` 且与库内一致 | ✅ PASS | `registry/manifest.json`：四项 `repo_content_matches_source=identical`、`deploy_content_matches_source=identical`、`repo_vs_deploy=identical`（SHA-256 内容指纹，CRLF 归一化）；仅刻意差异：各副本附带上游 LICENSE，agent-handoff 排除 3 张 README 配图（assets/readme/*.png，非功能文件，已登记） |
| 5 | 许可证保留 | ✅ PASS | 每个 `skills/<name>/LICENSE` 为上游 LICENSE 逐字节副本；`THIRD_PARTY_NOTICES.md` 汇总四项 MIT 声明（Vercel, Inc. / Matt Pocock / Ahmad Adi / WeirdSky924） |
| 6 | `git diff --check` 通过 | ✅ PASS | 提交前执行 `git diff --cached --check` 输出为空（DIFF_CHECK_OK）；提交 `50176ef`；工作区 clean |
| 7 | find-skills 可检索溯源（Windows 实测） | ✅ PASS | `npx -y skills find grill-me --owner mattpocock` 真实返回搜索结果（grill-me 1.1M installs，skills.sh 链接），结果与固定上游一致，形成「检索结果 → 上游仓库 → lock 锁定 SHA」溯源链 |
| 8 | grill-me 不中断（Windows 实测） | ✅ PASS | 部署副本 SKILL.md 含 `disable-model-invocation: true`（模型不可自主调用，仅用户触发）；全部指令为「Call the Skill tool with "grilling"」委托；grilling 工作流按轮次提问并显式等待用户回答，无自主执行命令路径 |
| 9 | planning-with-files 可建计划并恢复（Windows 实测） | ✅ PASS | 临时项目以模板创建 task_plan/progress/findings 后，`inject-plan.py --context=userprompt` exit 0，成功从磁盘读回计划并以 nonce 封装 payload 输出（含 sha256 完整性元数据）；`session-catchup.py --metadata` exit 0。备注：环境安全护栏对快照清理目录 fail-closed 提示一次（`~/.cache/pwf-snapshots`），不影响恢复主流程 |
| 10 | agent-handoff 生成无上下文 Agent 可读的交接记录（Windows 实测） | ✅ PASS | `bootstrap_handoff.py --repo <tmp> --session-prompts --gitignore` exit 0，生成 13 文件结构（AGENT_HANDOFF.md + .agent-handoff/8 文件 + AGENTS.md + .claude/CLAUDE.md）；`maintain_handoff.py --check` 质量门通过（changed=0 warnings=0 unresolved=0）；实测以零先验上下文仅读 AGENT_HANDOFF.md → snapshot.md 即恢复 objective/status/next-actions/blockers（validation.md 留 PASS 记录） |

## 补充验收项

### A. Notion 登记（✅ PASS）

「30｜Agent、自动化与集成」下已建 **Agent Skill Library** 数据库
（https://app.notion.com/p/2cc7a0f8ddf9492c9b6588016568f552），含身份分类（发现检索/规划质询/规划执行/交接续忆）、
来源版本、来源URL、许可证、收藏、评价、验证状态、验证记录、验证日期字段；
四条真实记录已录入（验证状态均为「已验证」，验证日期 2026-09-13），并经重读核对一致。

### B. GitHub 远端一致性（✅ PASS）

- 私有仓库：`JiangXiao0128/ivan-agent-skills`（main 分支）。
- 过程说明：GitHub 集成令牌无创建仓库权限（403），且本环境无存储凭据、仓库总量 614 KB 不宜经
  接口逐文件推送，故由用户终端执行一次 `git push -u origin main` 完成（2026-09-13）。
- 核验记录（三项全部通过）：
  1. **SHA 一致**：`git ls-remote origin main` = `6d56505b0467654a85640b4741947ff351945bcd`
     = 本地 `git rev-parse HEAD`。
  2. **内容一致**：`git fetch origin` 后 `git diff main FETCH_HEAD` 输出为空（exit 0）。
  3. **清点一致**：远端树 66 个文件 = 本地树 66 个文件（`git ls-tree -r`）。
- 结论：GitHub 远端与本地仓库完全一致，git 历史同源（本地 push，非 API 重放）。

### C. 源与副本一致性方法说明

一致性指纹 = 对「文件相对路径 + SHA-256(内容)」的有序拼接再做 SHA-256，内容按文本类后缀
做 CRLF→LF 归一化后取哈希；比较对象为「pin 归档源 ↔ 库内副本 ↔ 部署副本」三方。
副本相对源仅存在两类登记过的差异：新增 `LICENSE`（来自上游仓库根）与 agent-handoff 的
`assets/` 文档插图排除。数据见 `registry/manifest.json`。

## 已知限制与环境备注

1. 本沙箱中 `git clone`/`curl` 的磁盘写入不可靠（exit 0 但文件不落盘），故源码树经 Python
   urllib 下载 codeload 归档并解包获得（内容与 `git clone <sha>` 等价，方法见 `docs/provenance.md`）。
2. agent-handoff 排除的 3 张 PNG 为上游 README 插图；如需完整二进制资产，可后续单独入库并登记。
3. planning-with-files 的 `session-catchup.py --metadata` 在无会话记录的新项目上按设计输出为空。
