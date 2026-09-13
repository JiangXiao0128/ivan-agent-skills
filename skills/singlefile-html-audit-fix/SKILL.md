---
name: singlefile-html-audit-fix
description: 审计并修复「单文件 HTML 应用」——把 CSS/HTML/JS 全塞在一个 .html 里的站点、原型或交互页面（常见于多版本拷贝、archive/experiments 分支并存的仓库）。覆盖四个环节：内联脚本静态扫描、并行子代理精读审计、Node 批量精确补丁、本机 Edge/Chrome + CDP 交互冒烟验证。触发词：单文件 HTML、内联 JS、查 bug、查漏洞、前端优化、批量修 bug、冒烟验证、没有浏览器环境要跑交互验证。
agent_created: true
---

# 单文件 HTML 应用：审计 → 批量修复 → 交互验证

适用：站点由若干**互相拷贝**的大 HTML 文件组成（一个 `src/` 基线 + `experiments/` 或 `archive/` 多份分支），
逻辑全在内联 `<script>` 里。典型痛点：改一处要同步 N 份；行超长（一行几千字符）导致人工 diff 困难；
没有构建、没有测试、只能靠手点。

## 0. 先摸清"哪份是基线、哪份是分支、谁不能动"

```
find . -name "*.html" -not -path "*/node_modules/*" | xargs ls -la
```
读 README / CHANGELOG / docs/HANDOFF*，确认只读区（archive）与可改区。
**分支之间逐字相同的区块要先用 md5 证明**（`sed -n '/pattern/,/^  }/p' f1 f2 | md5sum`）——
相同才能用同一套补丁模板，不同就得分开写。

## 1. 静态扫描（30 秒，先排除低级问题）

用 Node 提取每个内联 `<script>` 交给 `new vm.Script` 做语法检查（比 node --check 方便，不用落盘），
再统计高危/易错模式：`innerHTML` `outerHTML` `insertAdjacentHTML` `eval` `new Function` `document.write`
`target=_blank` `href=http` `localStorage` `fetch` `addEventListener` `removeEventListener`
`setTimeout/setInterval/clearX` `requestAnimationFrame/cancelAnimationFrame` `passive` `keydown` `wheel` `resize`。

```js
const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
let m; while ((m = re.exec(src))) {
  if (/\bsrc\s*=/i.test(m[1])) continue;              // 外链脚本单独看
  try { new vm.Script(m[2], { filename: rel }); } catch (e) { /* 语法错误 ← 先修这个 */ }
}
```
> 语法通过 **不代表** 语义正确。见 §3 的陷阱。

## 2. 并行子代理精读（自己别硬啃 80KB）

每个可疑文件起一个 `general-purpose` 子代理，**一条消息里全部并发**。prompt 必须给足：
文件路径、字节数/行数、script 起始行、该页功能概述、**已知坑清单**，并要求输出
「严重度 + 一句话问题 + 行号 + 1–3 行代码片段 + 触发条件 + 修法」，中文、限字数。

**代理结论必须回源码复核**——本次实测：代理报「rAF 永久泄漏」，回看发现循环内已有
`if(!active){cancelAnimationFrame(...)}` 兜住，实际只是状态残留，严重度被降级。
反过来也要信代理找到的真问题（要 grep 到行号+片段才算数）。

复核手段：`grep -n` 定位 → `sed -n 'A,Bp' file | cut -c1-700` 看上下文（长行先截断，避免刷屏）。

## 3. Node 批量补丁（比手改 Edit 可靠，且能校验）

写一个 patch 脚本：每个文件一组 `{find, rep, note, optional}`，**要求 find 命中数恰好 1**，
命中 0 或 >1 就整份文件不写盘并报 FAIL。写盘前把原文件备份到临时目录。

```js
const apply = (find, rep, note, optional) => {
  const n = src.split(find).length - 1;
  if (n === 1) { src = src.replace(find, rep); okFile = true; }
  else if (n === 0 && optional) { /* 预期内 */ }
  else { okFile = false; }                    // ← 关键：异常就整份不写
};
```
- 整函数替换用**非全局正则**（`/async function foo\(\)\{[^\n]*\}/` 配 `replace(re, () => rep)`），
  比逐字复制超长行稳；用 `() => rep` 避免 `$&` 之类被当替换语法。
- `let` 变量若在文件后段才初始化，**函数内引用它有 TDZ 风险**：teardown 里改用
  `document.getElementById(...)` + 判空，别直接引用后段的 `let`。

### 陷阱（本次真实踩到，代价最大）

替换含 `}}` 的片段时必须先确认**每个右括号归属**。例：

```js
function setMakePhase(){ ... if(!reduce){ title.animate(...) } }   // 末尾是 `}}`
```
`...})}}` 中的**第二个 `}` 才是函数结束括号**。若把补丁写成 `...})}}` + 新代码 = 新代码落在
**函数外**——语法合法、所有静态检查全绿、**永远不执行**。正解：`...})}` + 新代码 + `}`。

定位手法：把待验证代码的副作用写进 DOM 探针（`document.body.dataset.probe += 'G'`），
在**临时副本**上逐点插桩（A→B→C…），跑浏览器看 probe 停在哪个字母。

## 4. 本机 Edge/Chrome + CDP 做交互冒烟（无需下载 Chromium）

比装 `agent-browser`（~500MB）轻得多。**Node 18+ 自带 `WebSocket`**，直接连 CDP：

```bash
"C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" \
  --headless=new --disable-gpu --no-first-run --remote-debugging-port=9333 \
  --user-data-dir=<临时目录> --window-size=1440,900 about:blank
```
再 `fetch('http://127.0.0.1:9333/json/list')` 取 `webSocketDebuggerUrl`（等 50×300ms 重试），
实现 `send(method,params)` 与 `eval(expr)`（`Runtime.evaluate` + `returnByValue` + `awaitPromise`），
用 `Page.navigate` 逐页跑断言，结束时 `Browser.close`，并把 stderr 的 `Runtime.exceptionThrown`
与 `Log.entryAdded` 收集成"运行期报错"断言。

要点：
- `file://` URL 每段路径要 `encodeURIComponent`（含中文/空格的路径必需）。
- **JS 合成事件（`dispatchEvent`）不会触发浏览器默认行为**，所以"面板能不能滚"不能靠
  `scrollTop` 验证 → 改断言 `ev.defaultPrevented`（`false` = 让出了原生滚动），
  并配一条反向对照（该接管的地方必须是 `true`）。
- **scroll 事件是异步的**：`el.scrollTop = x` 后同步读结果会读到旧值 → 用
  `el.dispatchEvent(new Event('scroll'))` 强制同步。
- 布局验证用 `Emulation.setDeviceMetricsOverride {width,height}` 切到 560 / 820 等断点，
  断言 `getBoundingClientRect()` 不越界 + `new Set(left).size === 元素数`（证明没堆叠）。
- 场景化单页（一次只显示一个 section）**必须先进入目标 section 再操作**：
  否则只是"程序化 click 了隐藏元素"，不是真实用户路径，会得到一批假 FAIL。
- 每个断言输出 `PASS/FAIL + 观测值`，最后打印 `x/y 通过` 与失败清单——便于一眼定位。

## 5. 收尾

- 文档同步：CHANGELOG、交接文档（HANDOFF）、回归清单里的"已知问题追踪"表要一起改，
  否则下一个人读到的是过期状态。
- 遵守仓库纪律：只读目录（archive）一行都别动；先确认改动是否允许落在基线文件上。
- 报告要区分「已修复并验证」与「仍 open」，并给出验证证据（x/y + 覆盖了什么）。
