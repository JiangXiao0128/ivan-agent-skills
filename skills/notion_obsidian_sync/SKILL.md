# Notion → Obsidian Sync（摘取适配版 · 只读 pull，未授权写回）

## Source, license, sync status

- Adapted 2026-12-17 from uppinote20/obsidian-auto-note-importer (https://github.com/uppinote20/obsidian-auto-note-importer), MIT License. Upstream shape at audit time: an Obsidian plugin syncing databases (incl. Notion) into vault notes — Notion page properties map to note frontmatter, page body blocks convert to Markdown as pull-only, and property edits can optionally push back when bidirectional sync is enabled, with Manual / Obsidian-wins / Remote-wins conflict modes. This file is rewritten in this adaptation's own words; no upstream text, plugin, or code is installed here.
- **当前授权状态：长安的 Notion 是只读授权。本 skill 只装说明与只读方向流程（Notion → Obsidian pull）。写回 Notion（push 属性、双向同步）当前未授权、明确禁用；启用需长安新的、明确的授权，改只读口径不能靠本 skill 自行推定。**
- 同步状态：待同步 GitHub 真源（ivan-agent-skills），Codex 兼容。正文为纯 Markdown、无宿主专有工具名，Codex / WorkBuddy / dsh 可直接读；格式不同只适配外壳、不改规则。

## 形态说明（上游能力 vs 本地启用范围）

| 方向 | 上游形态 | 本地状态 |
|---|---|---|
| 正文 blocks → Markdown | pull-only，Notion 为真源，本地正文改动下次 pull 被覆盖 | ✅ 可用（只读 pull） |
| 属性 properties → frontmatter | pull | ✅ 可用（只读 pull） |
| 属性 frontmatter → Notion | 双向同步开启后可 push | ⛔ **禁用，未授权** |
| 计算字段 formula/rollup | pull 刷新 | ✅ 只读刷新 |

- 即使将来授权写回，也只有属性可双向；正文永远 pull-only，本地改正在同步的正文等于白改，要改内容去 Notion 改。
- people / files / relation 类字段上游为只读、不 push；formula/rollup/创建时间等系统字段永不写回。

## 只读 pull 流程（当前唯一启用方向）

1. **范围先定**：明确同步哪个 Notion 数据库/页面集、落到 vault 哪个文件夹、文件名取哪个标题属性。一次一个配置，先小范围试跑再扩。
2. **凭证**：Notion integration token 按密码保管（不进仓库、聊天、截图）；只把目标数据库 share 给该 integration，最小权限。注意：当前只读授权下，若 token 本身带写权限，也只用它读，不因"能写"就写。
3. **首次 pull 前备份 vault**（或确保 vault 在版本控制下且工作区干净），pull 后抽查：标题、属性类型（select/date/checkbox 等）、正文块转换（标题/列表/表格/代码/公式/callout）是否保真。
4. **增量 pull**：按页面 id 对应本地笔记，不按标题猜；记录上次同步时间与每页的 last_edited_time，只拉变化页。手动触发优先；定时/自动同步要长安另行同意，避免在他编辑时覆盖。
5. **报告**：新增/更新/跳过各多少页、转换失败或降级的块、附件处理结果。失败页列清单，不静默吞。

## 冲突、去重、附件

- **冲突（pull 方向）**：本地改过正文或 frontmatter、而 Notion 也变了——pull 前先比对：本地未改 → 直接覆盖更新；本地改过 → 不静默覆盖，先把本地版另存为带时间戳的副本或报告长安裁决。默认策略是"保本地副本 + 报告"，不用 Remote-wins 无声碾过。Manual 模式同理：冲突停下来问，不自动选边。
- **去重**：以 Notion page id 为唯一键写入 frontmatter（如 `notion_id`），文件名冲突（同标题多页）加短 id 后缀区分，不靠改标题解决；同一 page id 出现两份本地笔记时报告并合并到一份，不双份同步。页面在 Notion 被删/移出数据库时，本地笔记只标记"源已消失"并报告，不自动删除本地文件。
- **附件**：图片/文件附件要么下载到 vault 附件目录并改写为本地链接，要么保留 Notion 链接并注明链接可能过期（Notion 文件 URL 有时效）。默认下载本地化以保长期可读；下载失败逐个报告。附件体积大时先报总量再拉，不默默塞满 vault。
- **属性类型降级**：转换不了的属性值保留原文文本并标注，不丢弃、不猜类型；日期保留完整时间，不截断成日期。

## 写回 Notion 的启用条件（当前不满足）

以下全部满足前，任何 push/双向操作都不做：

1. 长安明确给出新的写回授权（说明范围：哪个数据库、哪些属性可写），只读口径正式变更并记录日期。
2. 先在测试数据库/副本页验证 push 的类型包装与清空语义（如空值是否清掉远程），确认不误伤 formula/rollup 与只读字段。
3. 冲突模式选定（默认 Manual），且 vault 与 Notion 两边都有回滚办法。
4. 首次写回小批量、逐条报告结果；出错立即停并回滚，不连环重试。

## 边界

- 本 skill 不授权安装插件到长安的 Obsidian、创建 Notion integration、或改他的同步配置；这些都要他当次同意。
- 同步下来的私人笔记不外发、不进公开仓库；vault 若同步到 GitHub 真源之外的地方，先确认仓库可见性。
- 与 obsidian_markdown_bases 配合：本 skill 管 Notion→vault 的搬运与冲突，笔记格式与 Bases 视图归那个 skill。
