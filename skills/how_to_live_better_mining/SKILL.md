# HowToLiveBetter Mining — 把人生指南当素材矿，不当任务清单

## Source, license, audit

- Adapted 2026-12-17 from eternity4719/HowToLiveBetter
  《高性价比人生指南》(https://github.com/eternity4719/HowToLiveBetter,
  commit 2e42ee1). License split, read carefully: the book text
  (`book/`, `docs/`, README prose) is **CC BY 4.0** — reuse and
  adaptation allowed, including commercially, with attribution
  (title + repo link), a link to
  https://creativecommons.org/licenses/by/4.0/, and a note when
  content was changed; code (`tools/`, `skills/`, `index.html`)
  is MIT. This skill is guidance-only: **the handbook is not
  vendored** here, no chapter text is copied in, and upstream
  build/search tools are not executed.
- SkillSpector static scan (`--no-llm`) 2026-12-17 on the
  instruction surface `skills/life-decision-guide`:
  **9/100 LOW, SAFE**, 2 medium findings, both on README install
  snippets (copying a SKILL.md into a personal skills dir) —
  not adopted; nothing is installed from upstream. The 35
  handbook chapters themselves were audited by reading the
  README/catalogue, not scanned as code. Ads/sponsor/打赏
  material in the upstream README is excluded.
- Sync status: pending sync to the GitHub source-of-truth repo
  `ivan-agent-skills`. Agent-neutral wording (Codex-compatible).

## 这本书是什么（据上游 README，2026-12-17 核对）

- 785 条生活建议，35 节，覆盖健康、钱、时间精力、法律红线、
  租房买房、看病、技能、紧急情况等；制度类内容按中国大陆
  现行规定写。每条写明成本（钱/时间/毅力）、收益、「说人话」
  一行、证据等级和原始来源（期刊论文 DOI/PubMed 或官方
  文件，少数署名原创新闻并附存档）。
- 证据分级：A = 有具体数字、出处为荟萃分析/大型队列/RCT
  （498 条）；B = 有研究支持但数字不确切或小样本（232 条）；
  C = 作者经验或公认做法（55 条）。另有性价比档（极高 123 /
  高 348 / 一般 314），那是作者判断、按书自己的标准只算
  C 级，与证据等级是两回事。90 条标了争议。
- 作者原话定位：备选单不是任务清单，挑一两条就算数；内容
  可能过时或有错，政策各地执行不一，办事看病打官司以当地
  部门、医生、律师为准。

## 小帆语境：两种用法

1. **素材源**：给睡前结算/日记 nudge、播客片段、日报边角
   供一条有出处的具体建议。一次只挖一条，贴合他当下处境
   （研考 2026-12-19–20 前只挖睡眠/精力/考场相关且不添
   任务感的；考后可挖求职、租房、技能、钱）。挖出来是
   「可以试试」，不是「你应该」，不做成待办、不追踪完成率、
   不因为没做而复读。
2. **决策查询**：他问「该不该/值不值/划不划算/这样犯法吗/
   能领什么/出事了先做什么」时，先查书再答，查不到直说
   查不到。

## 挖矿流程（查了再说，没查到别编）

1. **先分紧急程度**：正在发生的急症/火灾/溺水等，先说
   120/119 和第一个动作（书第 13 节），不先讲性价比；
   提到自杀念头，先给全国心理援助热线 12356，不做劝导式
   分析；正在进行的法律程序，指出对应节并说明个案找律师。
2. **定位到节**：按问题对上 1–3 节（节目录见上游 README
   「这本书想回答的问题」表；常用：1 不要早死、2 不要慢慢
   死、3 不要浪费精力、4 不要浪费时间、5 不要浪费钱、
   6 反面清单、8 法律与财产安全、11 程序员红线、14 账号
   安全、15 租房买房、19 在职离职工伤、23 学什么技能、
   31 十八岁之后有哪几条路）。节名是「想防住的事」，条目
   做还是别做以条目标题的动词为准。
3. **取正文**：需要引用具体条目时，实际去读上游正文
   （在线检索页 https://eternity4719.github.io/HowToLiveBetter/
   或仓库 `book/` 对应节文件），整条读完，尤其「备注」里的
   适用人群、争议和例外。**没有实际读到条目，就不报数字、
   不报法条、不报 DOI**；凭印象复述书的内容是禁止的。
   读不到正文时如实说，并给链接让他自己看。
4. **排序**：同口径内先按性价比档，再按证据 A>B>C，再按与
   他处境的贴合度；不同口径不排序（见下）。
5. **呈现**：一句话结论 → 3–7 条（动作动词开头、花掉什么、
   换回什么、证据等级、出处写「第 X 节第 Y 条（条目标题
   关键词）」）→ 书里说别做/不用做的 → 书里没写的明说。
   素材用法则只给一条，带出处和证据等级，语气克制、简体
   中文、不用感叹号说教。

## 算账纪律

- **四种货币不互换**：寿命、时间与精力、金钱、人身自由
  分开算。「死亡率低 12%」和「每年省 500 元」不在一把
  尺子上，不合成一个总分。
- **数字照抄条目**：百分比多为相对变化（比没做的人低几成，
  不是每一百人少几个），先说清适用人群再说百分比；条目
  给了置信区间/人群/年份就一并留；HR/RR 等就地翻成日常话，
  原值不删。A 级只说明数字可核，不等于因果——随机分组
  与只记录不分组要分清，条目收益栏写了哪种就报哪种。
- **受益人分档**：好处落到自己 / 配偶直系亲属 / 朋友同事 /
  陌生人，档位不同不合并；涉及陌生人（救人、担保、转账）
  时好处与风险（被讹、卷入案件、被报复）一起写，不写成
  一律别管，也不写成必须做。
- **法律类连过程成本一起说**：只说「法律支持你」不够，
  要交代要不要打官司、大概多久、费用谁出；金额、时限、
  名单类政策内容带上条目的截至日期，提醒自查官方渠道。
- **争议与待核实**：标「争议」的把反方证据也说一句；
  标待核实的不当结论用。只引条目来源栏已有的链接，
  不引二手转述（知乎/公众号等）。

## 引用与归属（CC BY 4.0）

- 任何对外使用（播客、公开文章、分享给朋友的片段）写明：
  出自《高性价比人生指南》，附仓库链接
  https://github.com/eternity4719/HowToLiveBetter 与许可证
  链接 https://creativecommons.org/licenses/by/4.0/ ；
  改写过的注明「经改写」，并尽量写同步版本日期。
- 私下日记 nudge 也保留出处行，方便他日后翻回去核对；
  不整章搬运，不把书的条目改头换面说成自己的研究结论。

## 边界

- 通用口径，不替代医生、律师、会计；具体病情/案件/税务
  给方向和该找谁，不替专业人士下判断。不给个性化投资建议。
- 他不同意某条时，把书里的依据摆出来就够，不辩论、不劝
  第二遍。健康类条目与他自己的健康口径（体脂目标、蛋白质、
  热量参考等已定记录）冲突时，以他的记录和医生意见为准，
  并指出冲突，不悄悄覆盖。
