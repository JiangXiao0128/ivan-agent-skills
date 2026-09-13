# Provenance — 版本固定（pin）方法论

## 目标

库内每个 Skill 都能回答三个问题：**来自哪里、哪个版本、能否复现**。

## 方法（Phase 2 实际执行步骤）

1. **定位上游**：确认 `owner/repo` 与 Skill 子目录。
   - find-skills → `vercel-labs/skills` → `skills/find-skills`
   - grill-me → `mattpocock/skills` → `skills/productivity/grill-me`
     （grilling 工作流派生自同仓库 `skills/productivity/grilling`）
   - planning-with-files → `OthmanAdi/planning-with-files` → `skills/planning-with-files`
   - agent-handoff → `WeirdSky924/agent-handoff-skill` → 仓库根目录
     （任务描述中的 “WeirdSky924 agent-handoff” 即此项目；其 `SKILL.md` 的 name 为 `agent-handoff`）
2. **取固定 SHA**：`git ls-remote https://github.com/<owner>/<repo>.git HEAD` 得到 pin 时点
   的最新 commit，即为固定版本（2026-09-13 执行）。
3. **取源码树**：通过 GitHub codeload 归档
   `https://github.com/<owner>/<repo>/archive/<sha>.tar.gz` 下载并解包，保证得到的是
   该 commit 的确切内容（而非“当时的 main”浮动状态）。
4. **复制入库**：将 Skill 子树复制到 `skills/<name>/`（agent-handoff 排除
   `assets/readme/*.png` 三张文档插图）；Skill 子目录内无 LICENSE 的，从仓库根补入。
5. **指纹核验**：对「源（pin 归档）↔ 库内副本 ↔ 部署副本」做 SHA-256 内容指纹比对
   （CRLF 归一化），结果写入 `registry/manifest.json`，全部 `consistent: true`。
6. **登记**：来源、commit、许可证写入 `registry/sources.lock.json` 与
   `THIRD_PARTY_NOTICES.md`。

## 复现任一 Skill 的命令

```bash
# 以 grill-me 为例
git ls-remote https://github.com/mattpocock/skills.git 3cca18b368ae95cdbdebbff572ccafa662551015^{commit}
curl -L https://github.com/mattpocock/skills/archive/3cca18b368ae95cdbdebbff572ccafa662551015.tar.gz | tar -xz
diff -r skills-3cca18b368ae95cdbdebbff572ccafa662551015/skills/productivity/grill-me ivan-agent-skills/skills/grill-me
# diff 仅应显示 LICENSE（入库时补充）与行尾差异
```

## 升级（re-pin）流程

修改 `registry/sources.lock.json` 中对应条目的 `commit` 与 `pinned_at` → 重新执行第 3-6 步 →
`git diff --cached --check` → 在 Notion「Agent Skill Library」更新来源版本与验证记录。
