# Marketing & Sales — 学卖东西，卖得诚实

## Source, license, audit

- Adapted 2026-12-17 from coreyhaines31/marketingskills
  (https://github.com/coreyhaines31/marketingskills, MIT,
  commit 913b902). Own-wording extraction of a usable subset
  (customer research, copywriting/copy-editing, offers, pricing,
  sales enablement, launch, honest cold outreach) from its 53
  upstream skills; no upstream text, references, scripts or
  tool integrations are vendored or executed here.
- SkillSpector static scan (`--no-llm`) 2026-12-17 on sampled
  instruction surfaces: `copywriting` **0/100 LOW SAFE**,
  `offers` **0/100 LOW SAFE**, `sales-enablement` **7/100 LOW
  SAFE** (1 medium false positive on "without asking a
  question" in a demo-script don'ts list), `cold-email`
  **50/100 MEDIUM CAUTION** (4 findings, all keyword false
  positives on manual read: "don't judge a campaign", "always
  respond", and two "without consent" hits inside compliance
  warnings). Not adopted: the other ~45 skills (ads, SEO-at-scale,
  popups/paywalls, SMS, influencer, directory submissions…),
  partner/sponsor material (Converly, Ploy, AISA, Omnia,
  Livestorm, Manifold, AXL and the author's agency/course
  promotion), validation/packaging scripts, credentialed tool
  integrations, and Claude-Code-only dynamic shell injection
  (`!command`) patterns.
- Sync status: pending sync to the GitHub source-of-truth repo
  `ivan-agent-skills`. Agent-neutral wording (Codex-compatible).

## 小帆语境

- 他想学销售/营销，用在自己的东西上：游戏 demo 与命典 IP、
  Linmiu（个人 agent，不卖、不公开当产品——营销练习不改变
  这条定位）、接单/服务、未来的独立作品。默认简体中文；
  面向英文受众的文案用英文写、中文讲清取舍。
- 研考 2026-12-19–20 在先，demo 与毕设随后；营销是考后
  慢慢练的技能，不在考前开新战线。页面类产出遵循
  Humanistic Glass 与 `taste_calibration`，文案去 AI 腔用
  `humanizer_prose`。

## 红线（先于技巧）

- **不 spam**：不群发未经同意的邮件/私信/短信，不买名单，
  不用多域名轮换躲避过滤，不伪造发件人。冷 outreach 只做
  小批量、真相关、带明确退订与真实身份的版本，且先经他
  逐批批准；对方说不就停，退订立刻生效。
- **不 dark pattern**：不假倒计时、不假库存/名额、不藏
  价格、不预勾选、不羞辱式拒绝按钮（「不，我不想赚钱」）、
  不把取消/退款做成迷宫。
- **不编造证明**：没有的客户、数字、评价、案例不写；
  「为什么我们更好」要有证据（访谈、数据、真实引用），
  没有就写成待验证假设并说清用什么验证。竞品只写可核查
  的、带日期的事实（「官网未列出」≠「没有」），不猜对方
  动机当事实。
- **价格与保证说人话**：总价、续费、退款条件写在明处；
  保证只承诺自己真能兑现的，不用「100% 保证」空话。

## 先懂买家，再写文案

- 动笔前回答四问：这页/这封信的目的是什么、读者是谁、
  卖的是什么（结果不是功能清单）、读者从哪来带着什么
  预期。答不上就先做客户研究，不靠形容词填空。
- 客户研究三路：已有材料（聊天记录、评价、支持问题）里
  挖原话；公开信号（评论区、论坛、竞品评价）看高频痛点；
  直接问（访谈/问卷，问题问过去行为不问未来意愿）。
  提炼按「频次 × 强度」排序的主题，保留原话短语——文案
  用买家的词，不用公司的词。
- 人设（persona）只在有证据时写；没证据的精致人设是小说，
  标明是假设。

## 文案（写与改）

- 清楚胜过巧妙，收益胜过功能，具体胜过含糊，一节一个
  想法。每个主张要么可支撑，要么删；写不出证据的卖点
  先回去改产品/报价，不靠修辞硬撑。
- 改稿七遍思路（按需取用）：先清楚（读者一遍懂吗）→
  语气对不对 → 每句「所以呢」答得上吗 → 证明够不够 →
  够不够具体 → 情绪是否真实而非煽情 → 风险是否被诚实
  消除（试用、退款、退出方式）。最后做 AI 腔检查。
- 标题给具体结果或具体对象，不给「赋能/颠覆/下一代」
  式空话；正文短句为主，段落只装一个意思。

## 报价（offer）与定价

- 卖不动先怀疑报价本身，再怀疑文案。价值四杠杆：结果
  有多想要 × 相信能得到的程度 ÷ 等待时间 ÷ 要付出的
  努力。改报价就是动这四根杠杆：结果说具体、用真证明
  与可兑现的保证提高可信、缩短第一次见效的时间、替
  买家多做一步少让他决策。
- 完整报价六件：核心交付、真正增值的附加项（不堆虚高
  「价值 ¥50,000 的赠品」）、保证、真实的时限/名额理由、
  名字、价格与付款方式。缺哪件补哪件，一次只改一个
  杠杆，改完用真实反馈验证，不预言倍增。
- 定价按价值与替代方案定，不按成本加成拍脑袋；先定一个
  「能学到东西的价格」去卖，用真实成交/拒绝校准。分档
  （好/更好/最好）时每档差异要一句话说清，中间档不是
  陪跑。降价获客会锚定廉价并招来高流失买家；要让利
  优先加价值或给老客户，不轻易公开降价。

## 销售材料与对话

- 销售页/一页纸结构：问题 → 不解决的代价 → 你的做法 →
  证明 → 价格与下一步。给「冠军」（帮你内部转述的人）
  的材料要能脱离你独立讲清：30 秒能扫完、主张可辩护、
  含「我们不适合谁」。
- 演示讲故事不讲功能表：一页一个想法，先痛点后产品，
  用真实工作流演示。按买家类型调整重心（技术买家看
  架构与安全，经济买家看回报与风险，冠军看内部卖点）。
- 异议处理先分类（价格/时机/竞品/权限/维持现状/技术），
  每类写清：原话长什么样、背后真顾虑、回应思路、证据、
  下一个问题。现场异议就答现场那一单，不甩通用文档。
  输单复盘问真实原因，赢单也复盘为什么赢，结论回流到
  文案与报价。

## 发布与冷 outreach（克制版）

- 发布按自有渠道优先（自己的站、名单、社区），租来的
  （平台算法）和借来的（别人受众）只做放大；分阶段
  （内测 → 小范围 → 公开），每阶段有明确的「够好了吗」
  门槛，不为发布日硬凑未完成品。
- 冷邮件若做：一封只讲对方世界里的一个问题、一个低
  摩擦请求；个性化必须连到问题本身（换个名字还成立的
  模板就是没个性化）；跟进每封加新东西（新角度/新证据/
  有用资源），不「 just checking in」；最后一封说清
  是最后一封并兑现。发送前核对当地规则与平台政策，
  中国大陆场景注意个人信息与广告法要求，不确定就先查
  再发。衡量看回复质量，不看打开率虚荣指标。

## 练习方式（学销售）

- 每次练习绑定一个真实对象（demo 页面、接单报价、IP
  介绍页），产出可被真实读者检验的东西；复盘看证据
  （回复、成交、拒绝理由），不看感觉。
- 心理学概念（社会证明、稀缺、损失厌恶等）只用来理解
  买家与检查自己是否在误导，不用来设计操纵。能说出口
  的手法才用：把手法讲给买家听他还觉得公平，才过关。
