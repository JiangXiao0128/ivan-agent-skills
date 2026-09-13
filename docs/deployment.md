# Deployment — ~/.agents/skills 部署说明

## 部署位置

| Skill | 部署路径 |
|---|---|
| find-skills | `C:\Users\<user>\.agents\skills\find-skills\` |
| grill-me | `C:\Users\<user>\.agents\skills\grill-me\` |
| planning-with-files | `C:\Users\<user>\.agents\skills\planning-with-files\` |
| agent-handoff | `C:\Users\<user>\.agents\skills\agent-handoff\` |

`~/.agents/skills/` 是 DSH 共享 Agent 技能根目录（上游 agent-handoff 的
`SKILL.md` 明确将 `~/.agents/skills/agent-handoff` 列为 DSH shared-agent 安装位置），
同时兼容其他按目录发现 `SKILL.md` 的 Agent 运行时。

## 部署规则

1. **库内为源真值**：`ivan-agent-skills/skills/<name>/` 是唯一权威副本；部署副本永远由
   库内副本复制生成，禁止反向覆盖。
2. **一致性核验**：部署后运行指纹比对（见 `registry/manifest.json` 的
   `deploy_content_matches_source` 字段），必须为 `identical`。
3. **已共存的其他技能**（如 `microsoft-foundry`）不属于本库管理，不得改动。

## 重新部署（幂等）

```bash
for s in find-skills grill-me planning-with-files agent-handoff; do
  cp -r "ivan-agent-skills/skills/$s/." "$HOME/.agents/skills/$s/"
done
```
