# THIRD_PARTY_NOTICES — 第三方许可证声明

本仓库收录的四个 Skill 均来自第三方开源项目，许可证均为 **MIT License**。
以下按上游项目列出原始版权声明。各 Skill 目录内的 `LICENSE` 文件为对应上游仓库
LICENSE 的逐字节副本。

---

## 1. find-skills

- 上游：https://github.com/vercel-labs/skills（子目录 `skills/find-skills`）
- 固定版本：commit `d667282815248da03a08a18272b5d2eef9caf77c`（2026-09-13 固定）
- 许可证：MIT
- 原始声明（摘自上游 LICENSE）：

> MIT License
>
> Copyright (c) 2026 Vercel, Inc.
>
> Permission is hereby granted, free of charge, to any person obtaining a copy
> of this software and associated documentation files (the "Software"), to deal
> in the Software without restriction, including without limitation the rights
> to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
> copies of the Software, and to permit persons to whom the Software is
> furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all
> copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
> IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
> FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
> AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
> LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
> OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
> SOFTWARE.

副本位置：`skills/find-skills/LICENSE`

---

## 2. grill-me（及派生文件 references/grilling.md）

- 上游：https://github.com/mattpocock/skills（子目录 `skills/productivity/grill-me`）
- 固定版本：commit `3cca18b368ae95cdbdebbff572ccafa662551015`（2026-09-13 固定）
- 许可证：MIT
- 原始声明（摘自上游 LICENSE）：

> MIT License
>
> Copyright (c) 2026 Matt Pocock
>
> （其余条款同上，略——完整文本见 skills/grill-me/LICENSE）

- 派生文件：`references/grilling.md` 为上游 `skills/productivity/grilling` 的 IASL 派生
  版本（保留原文 + 派生声明），同样适用上游 MIT 许可证。

副本位置：`skills/grill-me/LICENSE`

---

## 3. planning-with-files

- 上游：https://github.com/OthmanAdi/planning-with-files（子目录 `skills/planning-with-files`）
- 固定版本：commit `1ec8f4eb5c683e31644856d98f9abde0d5a53448`（2026-09-13 固定）
- 许可证：MIT
- 原始声明（摘自上游 LICENSE）：

> MIT License
>
> Copyright (c) 2026 Ahmad Adi
>
> （其余条款同上，略——完整文本见 skills/planning-with-files/LICENSE）

副本位置：`skills/planning-with-files/LICENSE`

---

## 4. agent-handoff

- 上游：https://github.com/WeirdSky924/agent-handoff-skill（仓库根目录即 Skill）
- 固定版本：commit `ef01fa9db0ea0aab19141954644a1049da4da795`（2026-09-13 固定）
- 许可证：MIT
- 原始声明（摘自上游 LICENSE）：

> MIT License
>
> Copyright (c) 2026 WeirdSky924
>
> （其余条款同上，略——完整文本见 skills/agent-handoff/LICENSE）

- 裁剪说明：上游 `assets/readme/*.png`（3 张 README 配图，非技能功能文件）未收录；
  其余文件逐字节保留。

副本位置：`skills/agent-handoff/LICENSE`（上游自带）

---

## 汇总

| Skill | 上游 | commit | 许可证 | 版权人 |
|---|---|---|---|---|
| find-skills | vercel-labs/skills | `d667282…` | MIT | Vercel, Inc. |
| grill-me | mattpocock/skills | `3cca18b3…` | MIT | Matt Pocock |
| planning-with-files | OthmanAdi/planning-with-files | `1ec8f4eb…` | MIT | Ahmad Adi |
| agent-handoff | WeirdSky924/agent-handoff-skill | `ef01fa9d…` | MIT | WeirdSky924 |

本仓库自身的新增内容（README、AGENTS.md、registry、templates、docs、派生声明）
由 IASL 项目维护者持有，同样以 MIT 许可证发布。

---

## 5. WorkBuddy 用户级转载技能（28 个）

来源：`~/.workbuddy/skills/`（用户在 WorkBuddy 技能市场/skillhub 安装的技能），
收录策略与逐项来源/许可证状态见 `registry/local-skills.lock.json` 与 `docs/local-skills.md`。

- 许可证状态汇总：声明 MIT 的技能（code-review-and-quality、dev-expert、fullstack-dev）
  按其声明保留；随附 LICENSE 文件的按文件保留；**其余技能未声明许可证**——本仓库仅作
  个人使用目的收录，版权归各自原作者，不得再分发。
- 特殊说明：
  - `frontend-design`：SKILL.md 声明 "Complete terms in LICENSE.txt"，但安装目录未随附
    LICENSE.txt 文件，故本仓库无法保留其许可证文本；如需完整条款请获取官方分发副本。
  - `pink-crystal-workbuddy-skin`：两个 >1MB 的 base64 背景素材
    （`assets/dynamic/skin.css`、`assets/dynamic/bg.b64.txt`）未收录，其余文件保留。
  - `grilling`：来源为市场转载（skillId skill_2095263945412698112），内容与
    mattpocock/skills 的 grilling 工作流同源；本库另存有 IASL 派生版本
    `references/grilling.md`。
- 未重复收录：`find-skills__skillhub` 与 `grill-me`（库内已有上游固定版本）。
