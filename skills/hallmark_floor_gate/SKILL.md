# Hallmark Floor 门禁与 Sloplint 思路（摘取适配版）

## Source, license, sync status

- Adapted in Muse on 2026-12-17 from Nutlope/hallmark (https://github.com/Nutlope/hallmark), MIT License, commit 04977e15f3dfd6ee4b74c887dac3eb52665d6c92. Only two things are excerpted and rewritten in this adaptation's own words: the tiered gate system (Floor / Reflex / Finish, with recorded waivers) and the sloplint idea (static tier plus render tier, graded findings, before/kept preservation check on redesigns). Upstream text was not copied; upstream scripts (`sloplint.mjs`, theme dealing, install/hook scripts, photo library) were neither run nor vendored.
- SkillSpector static scan (`--no-llm`) on 2026-12-17 against the upstream `skills/hallmark` directory: 100/100 CRITICAL, DO NOT INSTALL, 26 issues (14 HIGH / 12 MEDIUM). Manual audit: external-transmission flags (11) sit on the capture/photo/imagegen scripts and URL-fetching references, agent-config and metadata-endpoint flags on install/flow text — i.e. the executable and network surface, all excluded here; the gate tables excerpted carry no execution surface. Upstream files are not installed.
- Deliberately excluded: the fifty-theme catalog and theme dealing, macrostructures, genre system, stamp/log bookkeeping files, edit hooks, browser capture tooling, and the redesign/audit command machinery. This adaptation keeps the gate discipline, not the theme engine — visual direction stays with the user's Humanistic Glass record.
- 同步状态：待同步 GitHub 真源（ivan-agent-skills），Codex 兼容。正文为纯 Markdown 规则，无 Muse 专有工具名。
- 与已装 skill 的区别：`impeccable_detector` 给 tell 清单与精修命令词（查什么、怎么改）；本 skill 给门禁的绑定力分级（哪些绝不许过、哪些可凭理由豁免、哪些只报告不拦）和 lint 分层执行（静态层/渲染层/人工判断层、发现分级、豁免留痕、改版保全检查）。`ui_ux_audit` 是量测审计的执行方法，`accessibility_web` 管 WCAG 细节，`frontend_design` 与 `humanistic_glass_design_md` 定方向与 token。冲突时 Humanistic Glass 赢；本 skill 的 Floor 只收与 Glass 不冲突的正确性/可达性/诚实性条目。

## 门禁分级：先定绑定力，再谈清单

每条检查先归级，级别决定能不能商量：

- **Floor（地板，绝不豁免）**：没有哪张好页面会故意违反的——正确性、可达性、诚实性。命中即 FAIL，修好才交付；给 Floor 写豁免理由不成立，豁免本身被驳回。
- **Reflex（默认反射，可凭记录豁免）**：模型不假思索就会落进去的默认做法。有真实理由可以过，但必须留痕（见豁免纪律）；同一条 Reflex 在多处/多次被豁免，说明它已是既定风格，应写进设计记录成为正式决定，而不是反复例外。
- **Finish（工艺细节，只报告不拦）**：贴近看才见的打磨项。逐条读、逐条回应（修或说明理由），永不阻塞交付。
- **Ledger（重复账本）**：与既往作品的结构重复度。只记 NOTE，不进裁决。

发现分级与门禁分级对应报告、互不混算：FAIL（Floor 命中）与 REFLEX（未回应的 Reflex）分开计数，这样「0 FAIL」始终是对地板的真陈述；WAIVED（豁免成立、可见）、WARN（疑似，待确认或驳回，驳回要留痕）、ANSWERED（Finish 已回应）、NOTE（账本）。交付条件：无未决 FAIL、无未回应 REFLEX；Finish 全部读过并回应。

## Floor 清单（摘取，与 Humanistic Glass 对齐后）

### 正确性与诚实性

- 编造的指标、评价、logo 墙、案例计数不许上页：用用户的真实数字、留明确占位、或删掉。
- 假发送不许存在：表单/控件打印「已发送/已预订/谢谢」却没有真实请求，或确认了用户从未提供的东西。未接线就明说未接线，不演成功状态。
- 占位人名、创业陈词、填充式开场白（「为现代团队而生」一类）不许当文案交付；说清产品做什么，用它自己的名词。
- 内容默认可见：靠 JS 才显形的 reveal（rest 态 opacity 0 且无 `.js` 作用域、无自运行 CSS 动画、无 `@starting-style`）会在脚本失败时交白页，禁止。
- 图片不许坏：无源或加载失败的 `<img>`、无署名的图库照片、付费图库热链；装饰性 svg/canvas/CSS 图形要么 `aria-hidden` 要么有标签。
- emoji 不冒充图标：用一套图标库、定制 SVG 或排版本身。

### 可达性与交互底线

- 对比度：正文 4.5:1、大字/图标/焦点环/字段边缘 3:1（对计算后的实际背景量）；按钮文字与填充色不得糊成一片，强调色承载文字时必须有配对墨色 token，深色面板必须换文字色，彩色表面上不用灰字。
- 焦点：交互元素必须有 `:focus-visible`，环对所绘背景 ≥3:1，删 outline 必须有替代；焦点环不许淡入（即时出现）；tooltip 的焦点延迟为 0、hover 延迟 800–1000ms，不许相等。
- 动效：`transition: all` 禁止，动画 width/height/top/left 禁止（用 transform/opacity 并列明属性）；位移/关键帧动画必须有 `prefers-reduced-motion: reduce` 兜底；自动轮播必须 hover 与 focus 双暂停，超过 5 秒的运动要有可见暂停控件；视频自动播放必须 muted，LCP 元素不许 lazy。
- 输入状态不许破：状态间边框宽度不跳、焦点环不用 border 冒充、输入框与相邻按钮等高、disabled 不只靠透明度（透明度+cursor+原生属性三通道）。
- 按钮标签与主导航链接在 320–1920 任一宽度不许换行：缩短文案或 nowrap。

### 布局与结构底线

- 卡片不套卡片：一层容纳。
- 任一宽度（320–1920）无横向滚动；`overflow-x: clip` 在 html 与 body 上；不用 `100vw` 定宽；图片网格轨道不用裸 `1fr`（用 `minmax(0, 1fr)`），展示标题带 `overflow-wrap: break-word; min-width: 0`。
- hero 尺寸用 `dvh`/`svh` 不用 `vh`；首屏关键内容（标题、导语、主行动、视觉焦点）在常见笔记本视口内不滚动可见；超宽屏下容器有 max-width 并居中、列数不增、hero 仍合身。
- 两个 `position: sticky; top: 0` 元素不许叠（第二个让出导航高度，z-index 分层）。
- 颜色与字体字面量不进 token 块之外；已有 `--space-*` token 时不用裸 padding/margin/gap 数值。
- 紫蓝/紫粉渐变、暗底青色渐变（含渐变文字）禁止——与 Humanistic Glass 禁黑紫渐变、发光一致；纯黑纯白不作 token 块外的颜色（向锚色微染）。
- eyebrow（标题前宣布它的小字，任何几何形态）与 tracked-caps 小标签（≤15px 文本全大写或字距 >0.03em）按 house rule 收进 Floor：合法例外只有图注、表头、表单标签、导航/页签标签、署名/时间、数字后的单位、真实文件名、实时状态 chip、一条指向真实去处的公告链接。删掉那行读一遍：除了「接下来是什么」的名字什么都没丢，它就是 eyebrow。
- 模板标点按 house rule 收进 Floor：中点串联的元信息（A · B · C）、箭头粘在链接/按钮文案上、标签前的装饰状态点、「词 - 片段」式标签；合法例外：署名/图注/实时状态里一个点、跑马灯分隔符。修法是换行、分栏、细线，或让动词当标签。
- 屏幕预算按 house rule 收进 Floor：一个视口窗口约 80 词上限（标签与单元格都算），hero 只有标题、一句话、行动。访客一屏带走一个想法，或离开。

## Reflex 清单（默认嫌疑，豁免要留痕）

- 默认字体打天下、超过三种字体、等宽当装饰、标题里一个词被单独染色/加粗/高亮/下划线、标题中单个斜体词（此条可升 Floor）。
- 三等分图标卡片墙、图标圆角砖压标题、卡片单侧粗色条、每个区块同一种分隔与间距、hero/三特性/CTA/页脚模板形。
- 强调色面积失控（约超视口 5% 且无声明姿态）、光晕/极光团/模糊球当背景、框架默认色板原样上场、零色度中性灰。
- 导航与页脚的模板形（左字标+中链接+右按钮+发丝线；四列链接+社交行+版权）未经决定直接上。
- 悬停效果全站同款上浮/缩放、图片 hover 缩放旋转、非交互元素有 hover 态、UI 状态用弹跳缓动、为看得见的效应弹庆祝 toast。
- 装饰文本：旋转竖排字、滚动提示、hero 里的版本徽章、城市天气条、等宽大写条；同一事实在四个以上区块重复出现；线框页（五个以上空占位框）；空图片框、计数刻度阵列、照片墙、假产品 mock、页尾模板化邮件订阅带。
- 标题离上文比离下文近、盒内文字贴边、区块太薄（无质量）、区块标题太小、hero 下方死带。

每条 Reflex 的修法方向与 `impeccable_detector` 的 tell 清单共用；本 skill 只管它以什么绑定力执行。

## Finish 清单（报告并回应，不拦交付）

直引号混入正文、三个点冒充省略号、展示标题无 `text-wrap: balance`、一页多套主按钮配方、图标塞进彩色圆币、展示数字无 tabular numerals、同一容器配方刷满六个以上选择器、pill 圆角滥用、标题层级跳级、两端对齐无 `hyphens: auto`、文档缺 lang/title/meta description、发丝边框叠大软阴影、段落末行孤词或标题末行残桩、移动端被藏掉的实质内容。逐条回应：修，或写明这页的具体理由。

## Sloplint 思路：分层检查，不靠感觉

把门禁按「谁能查」分层，能机械查的不靠人眼，能量测的不靠印象：

- **静态层（M）**：读 CSS 与标记（含组件里的工具类）判定——渐变、纯黑白、嵌套卡片、eyebrow 形态、tracked-caps、模板标点、transition 写法、token 外字面量、对比度 token 对。交付前必跑（人工按清单执行或经批准用工具，不装上游脚本、不加 hook）。
- **渲染层（R）**：多宽度渲染后量测——横向滚动、首屏可见性、标题与盒子的间距、文字被遮挡、图片加载、按钮换行、区块质量。宽度取小手机到超宽屏的代表点（如 320/375/768/1280/1440/1920），与 `ui_ux_audit` 的三宽度量测合并执行，不重复截图。
- **判断层（J）**：脚本定不了的——hero 构图是否模板、区块节奏、装饰文本、事实重复、假产品、页面解剖是否属于它自己。由新鲜上下文的复核者判：做页面的人是最弱的复核者；hero 先单独复核（其余区块不存在时），整页完成后再复核一遍。复核结论逐条处置（已修/部分/未修加理由），不无限循环：一轮修复加一轮评分收口。
- 静态层跑过之后，人工只走判断层与渲染层未覆盖项，不重审机械项。检查结果分级报告（FAIL/REFLEX/WAIVED/WARN/ANSWERED/NOTE），疑似项确认或留痕驳回，不静默忽略。
- **改版保全检查（before/kept）**：重做已有页面前，先登记它现有的全部链接、字段、处理函数与标题；改版后逐项核对，丢一项即 FAIL。内容与接线保留、系统与布局可换；交接给改前/改后对照。保全项的绑定力等同 Floor。

## 豁免纪律

- 豁免只对 Reflex 与 Finish/WARN，Floor 豁免无效。
- 每条豁免三字段：哪条门禁、守卫证据（可复核的事实，如「一个边框、里面是真实终端截图」）、这页的具体理由。说不出守卫证据的豁免通常不成立——先试着写，写不出就修。
- 理由必须关于这一页、与页面内容相关；套话、过短、与另一条豁免逐字重复的理由驳回。一条门禁一条豁免，按子条款粒度（47b 不是 47）。
- 用户坚持的原文文案是材料不是产出：标明逐字保留后，文案类门禁降为 NOTE；但编造事实与假发送不因此豁免。
- 豁免可见：随交付报告列出，不藏。同一门禁反复被豁免，就把它升级为设计记录里的正式决定（Humanistic Glass 或项目规范），并在本清单标注。
