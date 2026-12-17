# Memory Claim Audit（摘方法自建版）

记忆文件里的每一行都是一个关于现实的主张，主张会老化：路径搬了、决定改了、日期过了，agent 还在按旧的那行自信行事。本 skill 把记忆拆成原子 claim，逐条对着核实源查，出一张带凭证的判决表。**只报告，永不自动改删。**

## Source, license, sync status

- Method adapted in Muse on 2026-12-17 from brenbuilds1/skills `skills/memory-audit` (brenbuilds1, MIT License, commit `eabbc57`). The upstream repository is small, so per the wishlist this is a self-built version in its own words rather than an install; upstream text is not copied, and the upstream directory contains no scripts.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: upstream `memory-audit` 0/100 LOW / SAFE.
- Deliberate adaptation: upstream verifies memory against the code repository it describes. Here the verification sources are 长安's actual record system — **Notion（只读）、GitHub 仓库、本地项目文件** — and the audited memory includes personal/project memory, not only repo instruction files.
- 同步状态：待同步 GitHub 真源（ivan-agent-skills），Codex 兼容。长安给写权限/确认各 agent 的 skill 库路径后再同步并标注；在此之前本文件是唯一副本。正文用通用表述，不写任何宿主专有工具名，Codex / WorkBuddy / dsh 可直接读；宿主格式不同时改外壳，不改规则。

## 什么算待审计的记忆

凡是 agent 不经询问就会加载、并据此行动的记录，都在范围内：

- 长期记忆文件与每日记录、人物/群组页、项目状态记录；
- 各项目的说明/规则文件（如 AGENTS.md 一类）及其引用的文件；
- 技能与空间里写死的事实性主张（路径、版本、口径、日期、状态）。

范围由长安指定或确认；没指定时先报拟审计清单（文件 + 行数 + 最后修改日期）再动手。列不出来的记忆，没人在审计它。

## 方法

1. **清点。** 列出每个待审计文件：路径、大小/行数、最后修改日期（取自文件系统或版本历史，不猜）。先清点，后判断。
2. **拆原子 claim。** 每条主张一行：一个路径、一条命令、一个版本、一条规则、一个已记录的决定、一个日期事实。一行塞了三件事就拆三行。偏好类主张（风格、口味、习惯）也拆出来单独计数——它们无法核实，但每条都在每轮对话里占上下文。
3. **逐条核实，最便宜的检查先做。** 核实源按主张类型选：
   - 路径/文件/仓库状态 → 本地项目文件、GitHub 仓库实际内容；
   - 计划、口径、访谈与设计记录 → Notion 原文（只读；Notion 是他的书面记录，与随口说法冲突时以 Notion 为准）；
   - 日期与「当时发生了什么」→ 版本历史/带日期的记录，不凭对日期的印象；
   - 人物与承诺 → 人物页与原始对话记录，查不到原始出处就降级。
   每条判决必须带**凭证**：出处位置（文件:行 / 页面 / 提交）+ 核对日期。别人能按凭证复查，才算判决。
4. **文件间交叉核对。** 两份记录互相矛盾比一份过期更危险：agent 会听最后读到的那份。矛盾双方都引原文位置，不替他选边。
5. **出报告，停。** 不顺手修。

## 判决分类

- **confirmed**：在核实源找到凭证，与主张一致。
- **stale**：曾经为真，现实已变。引取代它的新记录或变更点。
- **wrong**：被当前核实源直接推翻。
- **contradiction**：两份记忆互相矛盾。两边都引。
- **preference**：约定/偏好，无可核实之物。不是风险，但计数报出。
- **unverifiable**：找不到证据支持也找不到证据推翻。**无证据记 unverifiable，永不记 wrong。** 宁可承认查不到，不许编造过期或错误。

## 报告格式

```markdown
| 位置 | claim | 判决 | 凭证 |
|---|---|---|---|
| MEMORY.md:14 | 测试在 spec/ | stale | 已改名 tests/，见 <提交/日期> |
| MEMORY.md:9 | 蛋白质 160–180 g/日 | confirmed | Notion 健康页，2026-12-17 核对 |
| A.md:22 / B.md:3 | 同一事项两种说法 | contradiction | 两处原文位置 |
| MEMORY.md:31 | 偏好某种表达 | preference | n/a |
| MEMORY.md:40 | 某日期事实 | unverifiable | 三个核实源均无记录 |
```

结尾给计数（x confirmed / y stale / z wrong / n contradiction / m unverifiable / k preference），并点名**最危险的一条**：最可能让 agent 明天自信地做错事的那条，说明为什么。报告同时声明本次核实覆盖了什么、没覆盖什么（哪些源没查、哪些文件不在范围内）——没查的不能装作查过。

## 硬规则

- **只报告，永不自动改删。** 不编辑、不修剪、不删除任何记忆文件，哪怕判决是 wrong。长安拿着表决定改什么；他明确批准具体改动后才动手，改动范围以批准为准。
- 每条判决带可复查的凭证。无证据 = unverifiable 或 preference，不是 wrong。
- 不编造过期：没有代码/记录强制执行的约定，不等于已过期。
- 日期取自版本历史或带日期的原始记录，不猜。
- 审计报告不写进记忆文件——它会成为下一条过期条目。报告放任务记录或他指定的位置。
- 涉及私人材料的核实遵守最小必要：报告里只引判决需要的片段，不整段转抄敏感内容；核实源的只读权限不因审计而扩大。
