# Impeccable Detector 与命令词（摘取适配版）

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from pbakaus/impeccable (https://github.com/pbakaus/impeccable), Apache-2.0 License, commit 476a2f7f355f3787f9239d553344305d546c070d. Only two things are excerpted and rewritten in this adaptation's own words: the deterministic slop-detector idea (rule-based tells, no LLM) and eight command words — polish / quieter / distill / typeset / layout / clarify / harden / craft-floor — as named, bounded refinement moves. Upstream text was not copied.
- SkillSpector static scan (`--no-llm`) on 2026-12-17 against the upstream `skill` directory: 100/100 CRITICAL, DO NOT INSTALL, 53 issues (14 HIGH / 38 MEDIUM / 1 LOW), concentrated in excessive-agency (launcher/`npx`/live-mode instructions), SSRF-shaped URL handling in the live-browser scripts, and hidden-instruction flags on HTML-comment rule markers. Manual audit: the real risk surface is the executable layer (launcher, live browser, hooks, bundled minified JS), which this adaptation excludes entirely; the detector tells and command-word playbooks excerpted here carry no execution surface. Upstream files are not installed.
- Deliberately excluded, and not to be reintroduced by analogy: `overdrive` (shader/spring/scroll-effect escalation), `document` (generating a DESIGN.md from code — the user's design record is Humanistic Glass, maintained by `humanistic_glass_design_md`, never reverse-generated over it), edit hooks, live browser mode, `npx`/launcher scripts, pin shortcuts, and the other upstream commands (bolder, colorize, animate, delight, shape, init, extract, critique, audit, adapt, optimize, onboard, live, generate). Nothing here runs automatically or installs anything.
- 同步状态：待同步 GitHub 真源（ivan-agent-skills），Codex 兼容。正文为纯 Markdown 规则，无 Muse 专有工具名。
- 与已装 skill 的区别：`frontend_design` 给视觉方向（做什么样），`ui_ux_audit` 是量测式审计（找问题、定级），`accessibility_web` 管 WCAG 合规，`humanistic_glass_design_md` 是设计 token 与规范的真源。本 skill 补的是中间层：把「AI 味」拆成可机械判定的 tell 清单（detector 思路），并把常见精修动作命名成有边界的命令词，避免一句「优化一下」让 agent 自由发挥。视觉判断冲突时以 Humanistic Glass 记录为准，本 skill 的 tell 只是默认嫌疑，不是凌驾于用户已定规范的禁令。

## Detector 思路：把「AI 味」变成可判定规则

核心想法：生成式 UI 的廉价感不是玄学，是一组反复出现的具体 tell。把它们写成确定性规则逐条查（静态查源码/CSS，渲染后查像素与量测），不需要 LLM 判断也能抓大半；规则命中是缺陷证据，不是品质证明——全绿只说明没犯这些错，不说明设计好。

### 静态层可查的 tell（读源码/CSS 判定）

- 字体：正文与标题全站一个无衬线（如 Inter 打天下）、系统默认字体冒充展示字体、等宽字体当「技术感」装饰而非代码/数据/量测。
- 色彩：紫蓝或紫粉渐变、渐变文字、彩色表面上压灰字、零色度中性灰配高饱和强调色、框架默认色板原样上场（如 Tailwind indigo/violet/slate 默认值当品牌色）。
- 结构：卡片套卡片、同尺寸「图标+标题+文字」卡片墙当页面结构、圆角方块图标压在每个标题上方、卡片一侧粗色条、hero 指标模板（大数字+小标签+辅助统计+强调色）、每个区块上方一个 eyebrow 小标签、01/02/03 编号装饰（序列不携带信息时）。
- 表面：玻璃拟态/模糊当装饰而非功能、零偏移彩色光晕当阴影、硬偏移阴影用在非新粗野主义语境、边框与大软阴影在同一表面重复声明高度。
- 图标与符号：emoji 或 Unicode 字形冒充图标、同一页两套图标库、手绘浏览器/OS 窗口边框冒充截图。
- 文案：占位人名与创业陈词（seamless / robust / empower / elevate 一类）、「不是 X，而是 Y」排比反复出现、每个主按钮旁挂一个模板化次按钮（Learn more / Get started 一类）、编造的指标/评价/logo 墙。
- 动效：`transition: all`、动画 width/height/top/left、每个卡片同款 hover 上浮、弹跳缓动用在 UI 状态上、无 reduced-motion 兜底的位移动画。

### 渲染层才查得出的 tell（量测/截图判定）

- 对比度：正文与占位符低于 4.5:1、大字低于 3:1；彩色表面上的次级文字应从该色相或前景调色，不用灰。
- 间距：内边距局促、标题与上文的距离小于与下文的距离、间距不走刻度、分组不紧/分离不松。
- 排版：正文行长超出约 65–75ch、标题层级跳级、字号/字重台阶不清、真实文案在某断点溢出。
- 状态缺失：hover / disabled / loading / error / empty 缺一、键盘焦点不可见、控件无真实内容时塌陷。
- 浏览器表面未主题化：选区、光标、滚动条、焦点环、数字字体还是浏览器默认，与已定色板脱节。

### Detector 纪律

- 每条命中给位置与改法，不给总分表演：命中数下降不等于变好，逐条修或逐条豁免。
- 豁免要留痕且窄：写明哪条规则、哪个文件、什么理由（如品牌字体就是 Inter）；豁免不再匹配任何命中时删掉它，过期豁免会吞掉下一次真命中。同一规则在多处被豁免，说明它该进设计记录成为正式决定，而不是散落的例外。
- 用户明确定的简报（指定字体、色板、年代感、材质）压过 tell 警告：把用户钉死的审美改回「正确」是失败。tell 抓的是没人选过的默认值，不是已选的立场。
- 本 skill 不跑上游 detector 工具、不装 hook：按清单人工/量测执行，与 `ui_ux_audit` 的三宽度截图、明暗双主题量测配合；需要自动化时先经用户批准再选工具。

## 命令词：八个有边界的精修动作

用户说出命令词（或意思明确对应）时，只做该动作的范围，不顺带重构、不换视觉世界。每个动作先看现状证据（渲染截图、真实文案、已有 token 与组件），再改，再验证。精修保留现有身份、行为与文案事实；概念本身错了就明说并建议重做，不把重做伪装成精修。

- **polish**（交付前最后一遍）：先摸清现有系统（token、共享组件、邻近流程），把漂移分类——缺 token、一处本该用共享组件的一次性实现、与同类区域的概念不一致、局部缺陷——在最窄的正确层级修。顺序：功能缺陷与不可达路径 > 缺失状态（loading/empty/error/disabled/permission）> 流程、层级、响应式与系统漂移 > 视觉与动效不一致 > 代码与资产清理。走完整条真实路径（鼠标、键盘、触摸，各宽度）验证，不只精修一个角落而让其余低于同一质量线。
- **quieter**（太吵了，降下来）：评估当前吵的来源——饱和度、视觉重量、动效、装饰密度、构图竞争——逐项降：色彩降饱和或收敛强调色面积、减字重/尺寸对比的滥用、删装饰性动效、简化构图到一个主角。目标是克制不是无聊：降完仍要有一个明确的视觉主张，验证时确认层级反而更清楚。
- **distill**（剥到本质）：先盘点页面在承担什么，逐层删——信息架构（合并/删除区块）、视觉（删装饰层与重复容器）、布局、交互（删多余步骤与控件）、内容（删不承载事实的文案）、代码（删因此无用的样式与组件）。每删一样说清它原来承担什么、为什么不需要；删完验证核心任务路径更短且无信息损失。记录被删的复杂度，防止下次又加回来。
- **typeset**（字体与排版）：先定系统再套用——字体分工（衬线阅读/标题、无衬线 UI、等宽编号，遵 Humanistic Glass）、字号与字重台阶、行高与行长（正文约 65–75ch）、字距下限、标题平衡换行与光学对齐。用真实文案在各断点测溢出与换行；不为排版好看改文案事实。
- **layout**（间距、节奏、层级）：先定空间主张（网格、间距刻度、分组逻辑），再套用——紧分组、松分离、标题上方空间大于下方、对齐到网格且光学修正、层级靠位置与留白而不只靠放大字号。验证计算值而非目测，各宽度下层级仍成立。
- **clarify**（文案说人话）：先审语言再定信息层级，按功能重写——动作与导航（控件说清它做什么）、表单（标签与帮助文本）、错误与权限（说清问题与恢复路径）、loading/empty/success 状态、帮助文案。保持产品自己的语言与术语一致；改事实性文案或新增主张前先问用户；兼顾可访问性（屏幕阅读器读得通）与本地化膨胀。
- **harden**（生产环境硬化）：逐维查——文本溢出与换行（长词、长名、翻译膨胀）、国际化（日期/数字/复数/RTL 预留）、错误处理（失败有路可退）、边界条件（空、超大、畸形、离线、慢）、输入校验与净化、可访问性韧性（缩放、键盘、焦点）、性能韧性（慢网、大数据量下不塌）。每维给可复现的极端用例验证，不凭想象宣布硬化完成。
- **craft-floor**（工艺地板，改 UI 前的底线清单）：方向已定后、动手改任何 UI 前过一遍。验证项：对比度达标、阴影带偏移与柔和模糊、间距有节奏、正文行长与标题平衡、动效是一个有意时刻而非散落特效、五种状态齐全、浏览器表面已主题化、文案是产品自己的语言、简报要求都在且几秒内可达。拒绝项：同尺寸卡片墙与嵌套卡片、hero 指标模板、每个区块的 eyebrow、无信息量的区块编号、为不需要打断的任务弹模态、渐变文字、装饰性玻璃、单侧色条、emoji 图标、等宽字体当装饰。地板管工艺不管方向：全绿之后，把页面花在已定的视觉世界上；精修与立场之间犹豫时，选立场。

## 与 Humanistic Glass 的关系

Humanistic Glass 是准绳：暖瓷白 Light / 曜石灰 Dark 跟随系统、玻璃只作交互浮层、主体实体表面、衬线阅读与标题、无衬线 UI、等宽编号、单一强调色、柔和中圆角、细暖灰分割线、极轻阴影；禁黑紫渐变、发光、大圆角卡片墙、整页高透明玻璃、SaaS 风。本 skill 的 tell 清单与之大面积重合时以 Glass 记录的措辞与数值执行；tell 与 Glass 冲突时 Glass 赢，并把冲突点名。命令词动作不得借精修之名把界面推离 Glass（如 quieter 不等于去色、polish 不等于换强调色）。
