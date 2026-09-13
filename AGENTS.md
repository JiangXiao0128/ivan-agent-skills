# AGENTS.md — 本仓库的 Agent 协作规则

本仓库是**可追溯的 Skill 源资产库**。任何 Agent（Claude Code / Codex / DSH / WorkBuddy）
在本仓库内工作时，必须遵守以下规则。

## 核心不变量（禁止破坏）

1. **可追溯性**：`skills/<name>/` 内的每个文件必须能追溯到
   `registry/sources.lock.json` 中记录的上游 `owner/repo@commit`。
2. **许可证保留**：不得删除或改写任何 `skills/<name>/LICENSE`；新增第三方内容必须在
   `THIRD_PARTY_NOTICES.md` 登记许可证。
3. **锁文件优先**：升级某个 Skill 版本时，必须同时更新
   `registry/sources.lock.json`（新 commit SHA、固定日期）并重新生成
   `registry/manifest.json` 指纹。
4. **派生必声明**：对上游内容做任何修改、裁剪、翻译或重组，必须产出「派生版本」：
   在文件头部标注 `IASL derived`、上游来源、commit SHA、许可证与修改说明
   （范例见 `references/grilling.md`）。不得无声明地修改 `skills/` 内的逐字节副本。

## 目录职责

| 路径 | 职责 | 修改规则 |
|---|---|---|
| `skills/<name>/` | 上游 Skill 的逐字节副本（仅外加 LICENSE） | 仅允许整目录按新版本重置 |
| `references/` | IASL 派生工作流文档 | 需派生声明 |
| `templates/skill-template/` | 新自研 Skill 起步模板 | 自由修改 |
| `registry/` | 版本锁与一致性指纹 | 随 skills 变更同步再生成 |
| `docs/` | 方法论、部署与验收文档 | 自由修改 |

## 新增 Skill 的流程

1. 确定上游仓库，`git ls-remote <url> HEAD` 取得最新 commit SHA（或指定 tag/commit）。
2. 下载该 commit 的源码树，将 Skill 子目录复制到 `skills/<name>/`。
3. 在 `skills/<name>/` 放入上游 `LICENSE`（若上游 Skill 子目录内没有）。
4. 更新 `registry/sources.lock.json`，追加条目（owner/repo/path/commit/license/pinned_at）。
5. 重新生成 `registry/manifest.json`，确认全部 `consistent: true`。
6. 部署到 `~/.agents/skills/<name>/`，并运行 `git diff --cached --check` 验证。
7. 在 Notion「Agent Skill Library」登记来源版本与验证记录。

## 提交纪律

- 提交前必须通过：`git diff --cached --check`（无空白错误/冲突标记）。
  **豁免范围**：`skills/` 下逐字节第三方副本不作空白检查（Markdown 尾随双空格是
  上游内容的硬换行语义，修改即破坏逐字节一致性）；门禁仅适用于本库自撰路径
  （README、AGENTS、registry、references、templates、docs 等）。
  自撰路径检查命令：
  `git diff --cached --check -- README.md AGENTS.md .gitignore THIRD_PARTY_NOTICES.md registry references templates docs`
- 禁止提交：`.staging/`、临时下载物、>1MB 二进制资产（除非明确登记豁免理由）。
- 提交信息建议格式：`skills(<name>): pin <owner/repo>@<short-sha>` 或
  `registry: refresh manifest`。
