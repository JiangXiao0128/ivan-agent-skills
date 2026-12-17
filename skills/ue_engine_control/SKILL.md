# UE Engine Control（摘取适配版 · 只装说明，未连接）

## Source, license, sync status

- Adapted 2026-12-17 from ChiR24/Unreal_mcp "EngineWire" (https://github.com/ChiR24/Unreal_mcp), MIT License; alternative noted in the wishlist: db-lyon/ue-mcp, MIT. Public docs at audit time: EngineWire is a native C++ editor plugin + MCP server for Unreal Engine 5.0–5.8, local (127.0.0.1) and capability-token protected by default; db-lyon/ue-mcp covers UE 5.4–5.9. This file is rewritten in this adaptation's own words; no upstream text, code, plugin, or MCP server is installed here.
- **当前状态：只有 skill 说明。没有连接、没有修改长安的 UE 工程，没有把 MCP 装到他的电脑上。** 真正启用（装插件、配 MCP 客户端、连编辑器）是另一步，需长安在 demo 期明确放行。
- 同步状态：待同步 GitHub 真源（ivan-agent-skills），Codex 兼容。正文为纯 Markdown、无宿主专有工具名，Codex / WorkBuddy / dsh 可直接读；格式不同只适配外壳、不改规则。

## 装前二选一：先确认 UE 版本，不要两个都装

1. 先问清 demo 工程的 UE 版本（看工程的 EngineAssociation / 编辑器版本），再选：
   - **UE ≤ 5.8 → EngineWire（ChiR24/Unreal_mcp）**：原生 C++ 插件、token 鉴权、本地监听。
   - **UE 5.9，或需要回滚/写保护更强 → db-lyon/ue-mcp**。
2. **不要两个都装。** 两个 MCP 同时挂在一个编辑器上会抢同一批资产操作、互相覆盖，且出问题时分不清是谁改的。选定一个，另一个只留作备选记录。
3. 版本确认前不下载、不装插件、不改工程配置。

## 安全前置（启用时逐项落实，缺一不写）

- **工程副本 + 版本控制先只读**：第一次连接只连工程副本（或已提交干净的 Git/Perforce 工作区），先做只读探查（列关卡、读蓝图结构、截图），确认无误后才允许写操作。主工程在验证完成前不直接暴露给 agent 写。
- **Token 按密码保管**：capability token 等同工程的遥控密码。不写进聊天记录、文档、仓库、截图；只放本机受保护配置/环境变量；怀疑泄露立即轮换（删旧 token 文件让插件重生成）。服务只绑 127.0.0.1，不开公网/局域网暴露，不关鉴权图方便。
- **写操作分级**：读（列举/截图/日志）可直接做；写（摆 Actor、改蓝图、改材质参数）先报计划与影响范围、一次一小步；破坏性操作（删资产、覆盖关卡、批量改名、改项目设置）必须长安逐次确认，并先有可回滚点。
- 每次会话开始先确认：连的是哪个工程路径、哪个关卡、当前分支/提交是否干净。路径对不上立即停。

## 工作流：摆关卡 / 蓝图 / PIE 截图自检

1. **探查**：读当前关卡 Actor 清单、目标蓝图变量与函数签名、已有资产命名规范。先理解再动手，不凭记忆猜资产名。
2. **计划**：把要做的改动列成小步清单（加什么、放哪、参数多少、预期画面），长安确认或在已授权范围内执行。
3. **执行一小步**：摆关卡（生成/移动/旋转 Actor、设光照与材质参数）或改蓝图（加节点、连线、编译）后立即保存到副本并编译检查；编译报错先修再继续，不叠加未验证的改动。
4. **PIE 自检**：Play In Editor 跑起来，截图关键视角 + 读输出日志（报错、警告、帧率异常）。截图与预期逐项对照：位置、朝向、光照、UI、交互触发。没有截图证据不宣称"摆好了"。
5. **报告**：改了什么、截图在哪、日志有无新报错、怎么回滚。交付给老板的 demo 改动额外注明是否影响打包。

## 回滚

- 每轮写操作前打一个回滚点：版本控制提交/搁置，或关卡与蓝图资产的带时间戳备份副本。
- 结果不对：先停 PIE、关编辑器对该资产的占用，再用版本控制还原到回滚点；不用 agent 反向操作"改回去"（反向操作本身也会出错）。
- 回滚后重新打开工程验证能编译、能进 PIE，再报告回滚完成。
- 若插件/MCP 本身导致编辑器崩溃或工程打不开：先禁用插件再开工程，资产问题与插件问题分开排查，不在崩溃状态下反复写资产。

## 边界

- 本 skill 不授权自动安装插件、改长安电脑的 MCP 配置、或连接他的工程；这些都要他当次明确同意。
- 不把 token、工程绝对路径等敏感信息写进对外材料或同步到公开仓库。
- 与 game_studio_workflow 配合：本 skill 管"进编辑器动手与自检"，demo 范围、砍单与交付节奏仍按 studio 流程与长安的顺序（研考 → demo → 毕设）。
