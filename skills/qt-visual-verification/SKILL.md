---
name: qt-visual-verification
version: "1.0.0"
display_name: Qt 界面视觉验收
display_name_en: Qt Visual Verification
description: Verify a PySide6/Qt desktop app's real rendering by launching the actual entry point in a temp copy, capturing frames, and checking pixels instead of eyeballing screenshots. Use when a GUI looks wrong, a stylesheet seems not to apply, or you need before/after visual evidence.
description_zh: 用真实入口启动 Qt 桌面应用、抓取窗口截图、逐像素核对样式是否真的生效。适用于界面看起来不对、样式表疑似没生效、需要前后对比证据的场景。
description_en: Launch the real Qt entry point in a temp copy, capture frames, and verify styling by pixel inspection rather than eyeballing.
agent_created: true
allowed-tools: Read,Write,Edit,Bash,Glob,Grep
---

# Qt 界面视觉验收

## 什么时候用

- 用户说"界面不对 / 字看不见 / 样式没生效 / 跑起来给我看看"
- 你要改 QSS、自绘 `paintEvent`、主题令牌，需要证明改对了
- 光跑测试不够——测试通常只断言布局数值，不覆盖真实渲染

## 铁律

**1. 绝不用缩略图肉眼判断像素。**
我踩过这个坑：截图上"剪影变浅了"，逐像素采样发现中心是 `#050608`（纯黑），是我看错了缩略图。
凡是"颜色/对比度/是否生效"的结论，必须来自像素采样或控件级 `grab()`，不能来自肉眼看图。

**2. QSS 不生效是静默的。**
花括号写错、选择器挂错控件，都不会报错，只是整段样式表失效。
排查顺序：打印 `widget.styleSheet()` → 看选择器是否匹配该控件的父链 → **抓这个控件本身**看主色。

**3. 不要在真实用户数据上跑。**
复制源码到临时目录，用独立 save_root，再启动。

## 标准流程

### 步骤 1：复制到临时副本

```bash
TMP="/c/Users/<user>/AppData/Local/Temp/<proj>-verify"
mkdir -p "$TMP"
cd /path/to/project && cp -r <源码目录> main.py "$TMP"/
find "$TMP" -name __pycache__ -type d -exec rm -rf {} + 2>/dev/null
```

### 步骤 2：注入截图探针（不修改被测代码）

用 `sitecustomize.py` + `PYTHONPATH` 包装 `QApplication.exec`，按时间点抓帧后自动退出。
这样跑的是**真实入口**，`main()`、窗口类、启动逻辑都没被替换。

```python
# sitecustomize.py
import os, sys
sys.path.insert(0, os.getcwd())   # 关键：启动早期脚本目录还没进 sys.path

from PySide6.QtCore import QTimer
from PySide6.QtWidgets import QApplication

OUT = os.environ["SHOT_DIR"]
TIMES = [int(x) for x in os.environ["SHOT_TIMES"].split(",")]

def _shoot(app, t):
    def run():
        for w in app.topLevelWidgets():
            if w.isVisible() and w.width() > 100:
                w.grab().save(os.path.join(OUT, "t%04d.png" % t))
    return run

def _finish(app):
    def run():
        for w in list(app.topLevelWidgets()):
            w.close()
        app.quit()
    return run

_original_exec = QApplication.exec

def observed_exec(app):
    for t in TIMES:
        QTimer.singleShot(t, _shoot(app, t))
    QTimer.singleShot(max(TIMES) + 1500, _finish(app))
    return _original_exec()      # 静态方法，必须无参调用

QApplication.exec = observed_exec
```

运行：

```bash
cd "$TMP" && PYTHONPATH="C:/.../shot" SHOT_DIR="C:/.../out" SHOT_TIMES=800,2000,4000 \
  QT_QPA_PLATFORM=windows python -X utf8 main.py
```

### 步骤 3：若需要固定内容而非真实数据，注入假依赖

在 `sitecustomize` 里提前 import 目标模块并替换工厂函数，比 mock 框架更可靠：

```python
import game.session.game_session as gs   # 触发真实模块加载
gs.create_responder = lambda: (FakeResponder(), None)
```

要点：被替换的函数必须是**调用方模块命名空间里的名字**（这里是 `gs.create_responder`），
不是定义处的名字。

### 步骤 4：逐像素核对样式

```python
image = widget.grab().toImage()
colors = {}
for y in range(image.height()):
    for x in range(image.width()):
        c = image.pixelColor(x, y).name()
        colors[c] = colors.get(c, 0) + 1
print(sorted(colors.items(), key=lambda kv: -kv[1])[:4])
```

判读：
- 主色是 `#f3f3f3` / `#efefef` 这类 → **样式表没生效**（拿到的是默认底）
- 出现少量 `#4590d3` `#b26c1a` 之类 → 是文字 ClearType 次像素抗锯齿的边缘色，不是异常
- 想要的颜色出现在前几名 → 生效

## 平台与环境坑（Windows 实测）

| 坑 | 现象 | 处理 |
|---|---|---|
| Git Bash 路径给原生 Python | `/c/Users/...` 被当字面量 | 一律写 `C:/Users/...` |
| `QApplication.exec` 是静态方法 | `takes no arguments (1 given)` | 包装后无参调用 `original_exec()` |
| `sitecustomize` 执行时机 | import 项目模块失败 | 先 `sys.path.insert(0, os.getcwd())` |
| `offscreen` 平台 | 字体列表返回 0、字形出方框 | **不能用于视觉验收**，只用 `QT_QPA_PLATFORM=windows` |
| Python 版本 | 不同解释器装的 PySide6 不同 | 先探测哪个解释器 `import PySide6` 成功 |
| `rm -rf` 临时目录 | 可能被安全策略拦掉 | 用 `mkdir -p` 复用目录，不要清理 |

## 常见 QSS 失效根因

1. **选择器挂在错误的祖先上**。样式表只对自身及其子控件生效。
   挂在兄弟控件上 = 永不匹配。规则要挂到共同祖先，或直接下发到目标控件自身。
2. **`QScrollArea` 的 viewport 是独立子控件**。
   `QScrollArea { background: transparent; }` **不覆盖**它，必须补
   `QScrollArea > QWidget > QWidget { background: transparent; border: none; }`。
   这是"文字压在白底上不可见"的最常见原因。
3. **花括号写错**。`%` 格式化不要写 `{{ }}`（那是 `str.format()` 语法），
   两套语法混用会产出非法 QSS 且**不报错**。
   建议在模块导入期加配平自检：

```python
def _validate_qss(text, source):
    if text.count("{") != text.count("}"):
        raise RuntimeError(f"{source} 的 QSS 花括号不配平，会静默失效")
```

## 交付惯例

- 抓帧产物放临时目录，**不要写进仓库**
- 给用户看**前后对比**（改前 vs 改后），比只给改后更有说服力
- 报告里写清：用的是什么平台、什么分辨率、有没有联网
- 明确区分「自动抓帧通过」和「真人观感验收通过」——前者不等于后者
