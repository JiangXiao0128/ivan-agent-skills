# ACE-Step Music（摘取适配版 · 只装说明，未开账号）

## Source, license, sync status

- Adapted 2026-12-17 from the `acestep` skill in digitalsamba/agent-video-toolkit (https://github.com/digitalsamba/agent-video-toolkit), MIT License; only the ACE-Step music part is excerpted and rewritten in this adaptation's own words. Public docs at audit time: ACE-Step 1.5 runs self-hosted on the user's own cloud GPU endpoint — Modal (XL Turbo) or RunPod (Turbo) — pay-per-GPU-time (upstream estimate roughly $0.01–0.03 per take on Modal); upstream states ACE-Step weights/code are MIT. No upstream text, scripts, or toolkit parts are installed here.
- **当前状态：只有 skill 说明。没有注册 Modal/RunPod 云 GPU 账号、没有花钱、没有生成任何曲子。** 开账号、绑支付、部署 endpoint 都是另一步，需长安明确授权。
- 同步状态：待同步 GitHub 真源（ivan-agent-skills），Codex 兼容。正文为纯 Markdown、无宿主专有工具名，Codex / WorkBuddy / dsh 可直接读；格式不同只适配外壳、不改规则。

## 用途（服务长安的真实缺口）

- 游戏 demo 缺的 BGM 与音效氛围层（demo 是半成品、缺音效）；短片/IP 配乐（《第十八年的丰收》、Sabrina 短片、命典方向的氛围曲）；人声曲、翻唱、stem 分离、音频续写/重绘只在明确需要时用。
- 它补的是"声音生成"这一格；剪辑、字幕、画面仍归 storyboard_short_film / hyperframes / video_shotcraft，不重复造。

## 授权与成本门（生成前逐项确认）

1. **账号与付费需长安授权**：Modal 或 RunPod 二选一（上游推荐 Modal，模型更大；RunPod 为备选）。注册、绑卡、部署 endpoint、把 endpoint URL/密钥写进本机配置，都要他当次同意；密钥按密码保管，不进仓库与聊天记录。
2. **先报预算再生成**：每批生成前说明预计 take 数与大致费用（冷启动更贵、更慢），设单批上限；超上限停下来问，不默默连抽。
3. 免费额度（如有）先用免费额度，并核实当前条款，不凭旧印象承诺"免费"。

## 生成工作流

1. **写清 brief**：用途（demo 关卡/短片段落）、时长、情绪与乐器、要不要人声、歌词语言、参考氛围（只描述风格特征，不要求模仿在世艺人或复刻某首现有歌曲）。
2. **多 take 小批生成**：一次生成数个 take 而非一首定终身；记录每个 take 的 prompt、seed/参数、时长与费用，方便复现与回滚选择。
3. **人工听审（发布前硬门）**：生成曲发布/交付前必须人耳听过——查旋律是否撞现有歌曲、歌词是否含不当/错误内容、开头结尾是否干净、响度是否爆。**没听审不发布、不交付给老板、不进成片。** 听审结论记在 take 记录旁。
4. **剪辑适配**：按画面时长裁切/淡入淡出，BGM 在对白下压低（ducking），循环点选在乐句边界；导出文件命名带用途与 take 号，源文件与成片分开存。
5. **交付说明**：用了哪一 take、prompt 摘要、费用、听审结果、授权状态，一并报告。

## 版权与商用核实

- 上游称 ACE-Step 权重与代码 MIT、生成曲可商用免署名——**这只是上游说法，使用前核实**：查当前模型权重许可证原文、云平台条款、以及 demo/短片的实际用途（内部演示、公开视频、商业发行要求不同）。核实结论与日期记下来，不把"上游说可以"当法律结论。
- 生成结果仍可能与现有歌曲相似；听审时重点听旋律与标志性段落，撞了就弃用该 take，不靠改几个音硬凑。
- 歌词不用他人版权歌词；翻唱/cover 功能涉及原曲权利，未经核实不用于公开/商用发布。
- 若长安后续要把曲子用于收费游戏或公开 IP，发布前再做一次针对该用途的条款复核。

## 边界

- 本 skill 不授权自动注册账号、绑支付、部署云资源或产生费用。
- 不把 endpoint 密钥、账号信息写进 skill、仓库或对外材料。
- 生成失败/超时先查 endpoint 状态与余额，不无限重试烧钱；连续失败停下来报告。
