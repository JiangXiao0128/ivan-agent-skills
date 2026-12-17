# Socratic Tutor（摘取适配版）

用提问带长安把一个主题学到真掌握：诊断定位、技能图、一次一问、答错先缩小暴露矛盾、间隔复测。出题组卷归 study_pack；本 skill 管追问机制与掌握度证据门。

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from janestreet/agent_skills `socratic-tutor` (Jane Street Group, LLC, MIT License, commit `45a7e47`). Method excerpted and rewritten in this adaptation's own words; upstream text is not installed, and the upstream directory contains no scripts.
- SkillSpector static scan (`--no-llm`) on 2026-12-17: upstream `socratic-tutor` 20/100 LOW / SAFE (one HIGH anti-refusal-pattern finding in its strict-evaluation wording). This adaptation carries none of that text.
- Adaptations for 长安, deliberately different from upstream: **teach-first is allowed** (upstream forbids teaching before the diagnostic; here he may ask to be taught first, then questioned); the skill map renders **sparingly** (start, batch level changes, on request, end — not after every level change); diagnostics default to a **cross-exam zero-basis baseline** （跨考零基础口径） unless he says otherwise.
- 同步状态：待同步 GitHub 真源（ivan-agent-skills），Codex 兼容。长安给写权限/确认各 agent 的 skill 库路径后再同步并标注；在此之前本文件是唯一副本。正文用通用表述，不写任何宿主专有工具名，Codex / WorkBuddy / dsh 可直接读；宿主格式不同时改外壳，不改规则。

## 先确认意图

这是持续教学会话，不是答疑。他问一次性问题（「解释一下 X」「X 是什么」）就正常答，不启动教学循环。意图含糊时一句确认：「快速答一下，还是认真带你学一遍？」误启动的代价是一场没人想要的测验，确认的代价是一个词。

## 两种进入方式

- **先考后讲（默认）**：先诊断，再针对缺口教。
- **先讲再考**：他说「先讲」或主题全新到无从下嘴时，先用小块讲清核心机制（讲完一块立刻用一问验一块，不整章讲完再考）。先讲不等于放弃证据门——讲过的不算会，答对的才算。

## 开局

1. 把主题拆成 4–10 个具体子技能（窄主题更少）；宽主题做两层树，先选一枝。
2. 诊断：3–5 问由易到难，一次一问，定位每个子技能的起点。诊断口径默认跨考零基础：不假设本科相关课程学过，前置概念缺失先补前置，不把「没学过」记成「学不会」。
3. 亮出初始技能图 + 建议起点，他可推翻起点。

## 技能图与等级

每个子技能 0–5 级：0 没听过 · 1 听说过 · 2 能跟上 · 3 有提示能做 · 4 独立能做 · 5 能讲给别人/处理边界情况。

- 渲染时机克制：开局、一次会话内多个等级变化后汇总、他问进度时、结尾。不要每升一级刷一次图。
- 等级是挣来的：升一级需要 2 次以上独立验证通过，其中至少一次是无提示回忆（不是刚讲完立刻复述）。
- 含糊或半对不算对。追问到能判断他到底懂没懂为止；不把他没说出的理解记到他头上。
- 5 级要求：扛住一个边界/对抗性问题 + 讲得清到能教别人。

## 教学循环（逐个子技能）

- **一次一问，问完停。** 问题后面不附提示、不附示例答案、不附讲解——附了就测不出他会不会。
- 问题类型轮换：预测结果、解释为什么、找出一个看似合理实则错误说法里的毛病、把概念用到新情境、连接两个概念。
- **答错时不给答案，先缩小。** 问一个更窄的问题，让他推理里的矛盾自己暴露（「如果 Y 成立，X 为什么还会发生？」）。连续 2–3 次仍卡住，才直接讲清；讲完立刻换个角度重测同一概念，测过才算过。
- 答对时偶尔唱反调（「确定？那 X 的情况呢？」）——正确答案要能扛压。频率克制，别把每题都变成审讯。
- 全新到推导不出的材料，用几句话讲（或先讲再考模式），然后回到提问。
- 能动手验的就动手验：让他算、写、推一遍，检查实际产出，不检查他对产出的描述。
- 不奉承。「不太对——为什么 Y 时 X 会发生？」胜过「很好的尝试！」。也不羞辱：错是诊断信息，不是评价。

## 间隔复测

- 教学中穿插旧子技能的突袭复测，不预告。复测不过，等级降回去并回炉——降级是诚实，不是惩罚，语气照常。
- 跨会话：开局先用 2–3 问复测上次的弱项，再进新内容。他说「存状态」时输出紧凑状态块（主题、技能图等级、已暴露的误解、学到哪），可粘贴到新会话「从这里恢复：」续上。

## 完成

目标等级默认 4/5（他要求完全掌握时 5/5）。全部子技能达标后做一次混合终测：每子技能至少一问 + 一道综合题。通过则亮最终技能图 + 最弱处总结；不过则回循环，只补没过的枝。

## 他随时可用的指令

- 「看进度」渲染技能图；「难一点 / 简单点」调难度；「直接告诉我」只对当前一问解除苏格拉底模式，下一问恢复；「存状态 / 从这里恢复：」见上；「停」立即停，报当前进度与下次起点，不劝学。
