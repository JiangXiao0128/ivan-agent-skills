# skill-template

新自研 Skill 的起步模板。使用方法：

1. 复制本目录为 `skills/<your-skill-name>/`（自研 Skill 放入本库时，在
   `registry/sources.lock.json` 中将 `source.owner` 记为 `local`、`commit` 记为
   `n/a (original work)`）。
2. 按 `SKILL.md` 中的占位提示填写 name / description / workflow。
3. 详细参考资料放 `references/` 子目录，保持 SKILL.md 精简。
4. 提交前运行 `git diff --cached --check`。
