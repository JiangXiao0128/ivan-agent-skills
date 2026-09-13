---
name: workbuddy-asar-skin-safe
description: 安全地为 WorkBuddy 桌面端（Electron / app.asar）换肤或注入自定义 CSS。保留原 asar 的 unpacked 原生模块集合、容忍 header 中的“幻影”unpacked 条目、逐字节校验除目标文件外无改动，并提供 UAC 提权的安装/回滚脚本。当需要修改 WorkBuddy(或任何 Electron 应用) 的 app.asar、替换界面主题、注入全局 CSS，或既有换肤脚本报 ENOENT / 装完原生模块报错时使用。
agent_created: true
---

# WorkBuddy asar 换肤（安全版）

针对 **Electron 打包版 WorkBuddy** 的 `resources/app.asar` 做内联 CSS 注入。

## 何时用

- 给 WorkBuddy 换界面主题 / 注入全局 CSS
- 既有换肤脚本解包时报 `ENOENT: app.asar.unpacked\...`
- 换肤后 WorkBuddy 启动异常、原生模块（better-sqlite3 / node-pty / koffi）加载失败
- 需要可回滚、可验证的 asar 改写

## 踩坑铁律（务必先读）

1. **绝不能用 `asar extract` + 裸 `asar pack`**。
   - `extract` 会因 header 里声明了磁盘上不存在的 unpacked 条目而中断。
   - 裸 `pack` 会把 1224 个 unpacked 文件（数百 MB 的 `.node/.dll/.exe`）打进 asar；Electron **无法从 asar 内 dlopen** 原生模块 → 应用直接坏掉。
   - 正确做法：`createPackageWithOptions(dir, out, { unpackDir: '{dir1,dir2,...}' })`，`unpackDir` 必须是**原 asar 中所有 fully-unpacked 目录**。
2. **`unpackDir` 用 minimatch 大括号精确匹配**。该库 `isUnpackedDir()` 先做 `startsWith(pattern)`，传字面量 `cli` 会误命中 `client`；传 `{cli,resources,...}` 则只有 minimatch 分支生效。
3. **读取 asar 必须用 `disk.readFilesystemSync(path)`** 拿初始化过的 `Filesystem`。自己 `new Filesystem(path)` 时 `getHeaderSize()` 返回 0 → 静默读到 header 字节本身（极隐蔽的错误）。另外 `Filesystem.getFile()` 在 Windows 按 `path.sep` 切分 `/` 路径会返回 `undefined`，请自己 walk header 建 `path → entry` 映射。
4. **phantom unpacked 条目**：header 中 `unpacked:true` 但磁盘 `app.asar.unpacked/<path>` 不存在（跨平台二进制只发当前平台）→ 解包时跳过并记录，重打包后这些条目自然消失，属正常（体积略减）。
5. **`integrity`**：条目级 `integrity` 由库自动重算，root 级通常不存在；只要新旧 header 结构形状一致即可，不必手工复原。
6. **注入目标选择**：挑 `renderer/index.html` 里**最后一个** `<link rel=stylesheet>`（级联优先级最高）。用 JS bundle 反查 `*.css` 引用数易误判。
7. **全量校验**：必须逐文件 SHA256 对比「新 asar vs 原 asar」，确认**只有目标文件不同**，再动手替换。
8. **部署必须重启应用**：asar 头部在启动时缓存，替换后不重启会出现「旧偏移 + 新字节」的读错乱。
9. Windows 下改 `C:\Program Files\...` 需 UAC 提权；本工具链的 PowerShell 输出可能不回流，**让脚本写日志文件再读**。
10. **PowerShell 脚本里别写非 ASCII 字面量**（含中文用户名路径）：PS 5.1 按 ANSI 读无 BOM 的 `.ps1` 会乱码。用 `$env:USERPROFILE` 拼接即可。

## 换肤变量体系（WorkBuddy 2026-08 构建）

- **设计令牌真源：`--wb-*`**（定义在 `renderer/assets/cb-bridge-*.css`）；`--cb-*` 是桥接层；**`--atm-*` / `data-view-id` 已废弃**（老脚本会全打空）。
- 主题作用域：`:root`（light）/ `[data-theme=dark], html.cb-dark, body.vscode-dark, .dark`（dark）。
- `body[data-application-name=workbuddy]` 有效（入口 JS `document.body.setAttribute("data-application-name","workbuddy")`）。
- 背景：把图放 `html`（cover/center/no-repeat/fixed），再让 `body,#root` 透明。
- 关键令牌：`--wb-bg-primary|secondary|tertiary`、`--wb-sidebar-bg`、`--wb-home-bg-primary|secondary`、`--wb-bg-modal`、`--wb-color-bg-primary-default`、`--wb-palette-gray-1..5`、`--wb-color-text-primary|secondary`、`--vscode-editor-background`。
- 面板：侧栏 `.conversation-list` / `.sidebar-next`；顶栏 `.workbuddy-topbar`；输入体 `[class*="_mainArea_"]`（CSS Module 哈希类），token 走 `--cb-main-area-background` / `--cb-input-background`。

## 流程

1. **前置**：定位 WorkBuddy（`%ProgramFiles%\WorkBuddy` 等）、确认管理员权限、Node 可用、`@electron/asar` 本地可用。
   ```bash
   node -e "require('C:/Users/<u>/.workbuddy/binaries/node/workspace/node_modules/@electron/asar/bin/asar.mjs')" # 或 npm i @electron/asar
   ```
2. **枚举 unpacked**：读 header，收集所有 `unpacked:true` 的文件；求出「最小 fully-unpacked 目录集」；标出 phantom。
3. **容错解包**：逐 entry `disk.readFileSync(fsx, p, entry)` → 写盘；`unpacked && ENOENT` 仅记录跳过。
4. **注入 CSS**：幂等剥离 `/* WORKBUDDY_SKIN` … `/* END SKIN */` 后追加皮肤。
5. **重打包**：`createPackageWithOptions(extractDir, out, { unpackDir: '{...}' })`。
6. **校验**：文件数 / unpacked 集合（去掉 phantom）/ **逐文件 SHA256** / header 结构形状 / 皮肤标记。
7. **部署**：提权脚本 → 备份 `%USERPROFILE%\WorkBuddy\App_app.asar.bak.<ts>` → 优雅关进程 → 替换 → SHA256 校验 → 重启。
8. **回滚**：还原最新备份并重启。

> `scripts/extract.cjs`、`scripts/build.cjs`、`scripts/deploy.ps1`、`scripts/rollback.ps1` 是本流程的可直接复用实现，路径用 `$env:USERPROFILE` / `process.env.USERPROFILE` 拼接，改少量常量即可复用。
