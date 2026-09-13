<!-- ============================================================
IASL DERIVED VERSION (IASL 派生版本)
Derived from : mattpocock/skills @ 3cca18b368ae95cdbdebbff572ccafa662551015
               path: skills/productivity/grilling/SKILL.md
Upstream     : https://github.com/mattpocock/skills
License      : MIT (Copyright (c) 2026 Matt Pocock) — see skills/grill-me/LICENSE
Derived by   : IASL v0 Phase 2, 2026-09-13
Modification : 原工作流全文保留，仅添加本派生声明头。grill-me 通过
               「Call the Skill tool with "grilling"」引用本工作流，
               随库固化以保持库自包含（self-contained）。
============================================================ -->

# grilling 工作流（IASL 派生版本）

Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you haven't heard yet. Ask the whole frontier in one round: number each question and give your recommended answer. Then wait for the user's answers before the next round.

Format a round like so:

```
❓ **Q1** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>

---

❓ **Q2** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>
```

Each round the user answers reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.

Finding _facts_ is your job, never the user's. When a frontier question needs a fact from the environment (filesystem, tools, etc.), dispatch a sub-agent to find it; don't ask the user for anything you could look up yourself. Don't block on it: a running exploration is an unsettled prerequisite, so only the questions downstream of it wait for the sub-agent to report; ask the rest of the frontier now. The _decisions_ are the user's: put each to them and wait.

The session is done when the frontier is empty: every branch of the design tree visited, nothing left silently assumed. Do not act on it until the user confirms you have reached a shared understanding.

---

## IASL 使用注记（派生方附加，非上游内容）

- 触发方式：用户调用 `grill-me` 技能 → 该技能指示「Call the Skill tool with "grilling"」→ 进入本工作流。
- 验证要求（Phase 2 验收项）：grill-me 带 `disable-model-invocation: true`，模型不会自主打断
  会话调用它；工作流以「提问一轮 → 等待用户回答」为节拍，天然不中断用户当前任务。
