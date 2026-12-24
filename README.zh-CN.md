<p align="center"><img src="design/icon/OpenSkydive-1024.png" width="128" height="128" alt="OpenSkydive 图标"></p>

<p align="center"><a href="README.md">English</a> · <b>简体中文</b> · <a href="README.zh-TW.md">繁體中文</a></p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <a href="https://github.com/Mars-CRM-Agent/OpenSkydive/releases/latest"><img src="https://img.shields.io/github/v/release/Mars-CRM-Agent/OpenSkydive" alt="最新发布"></a>
  <a href="https://github.com/Mars-CRM-Agent/OpenSkydive/stargazers"><img src="https://img.shields.io/github/stars/Mars-CRM-Agent/OpenSkydive" alt="GitHub 星标"></a>
  <img src="https://img.shields.io/badge/Node.js-20%2B-339933" alt="Node.js 20+">
  <img src="https://img.shields.io/badge/MCP-HTTP%20%26%20stdio-111827" alt="MCP: HTTP & stdio">
  <img src="https://img.shields.io/badge/macOS-14%2B-000000" alt="macOS 14+">
  <img src="https://img.shields.io/badge/Windows%2011-preview-0078D6" alt="Windows 11 预览版">
</p>

<p align="center"><b>macOS</b>（已发布）· <b>Windows 11</b>（预览版）· 面向任何 AI agent 的 MCP 电脑操作</p>

> **Fork 增强说明（`2026-12-24`）：** 桌面应用与终端改用可编辑黑名单（`config.json` 同级目录的 `app-blacklist.json` 与 `terminal-blacklist.json`）；Windows 后台输入遇到 `needs-focus` 时自动回退到短暂前台聚焦；GitHub Actions 每 3 天自动同步上游提交。详见 [docs/fork-enhancements.md](docs/fork-enhancements.md)。

<p align="center"><img src="docs/images/demo-jianying-five-cursors.gif" width="720" alt="五个带名字的指针把素材放上剪映时间线，特写里五个指针同时拖动片段"><br><sub>对命令栏说：“请你用五个鼠标，帮我把昨天的视频在剪映里重新剪辑一次”。五个指针同时处理一条时间线，特写为原速。真实录屏，取自两次运行，前半段已加速。</sub></p>

<p align="center"><img src="docs/images/demo-excel-five-cursors.gif" width="720" alt="五个指针同时在一张 Excel 表里填入产品、数据、亮点和图标，最后出现图表"><br><sub>五个指针同时填一张 Excel 表，每个 MCP 客户端管一个指针。真实录屏，2.2 倍速。</sub></p>

<p align="center"><img src="docs/images/demo-notes-pelican.gif" width="720" alt="在命令栏输入“打开备忘录，画一只骑自行车的鹈鹕”，OpenSkydive 新建一条备忘录并一笔一笔画出图案"><br><sub>在命令栏输入 “Open Notes and draw a pelican riding a bicycle”（打开备忘录，画一只骑自行车的鹈鹕）。真实录屏，已加速。</sub></p>

<p align="center"><b>复现这些演示：</b><a href="docs/reproduce-demos.md">分步指南</a>（安装、原样指令、五鼠标 Excel 脚本，英文）</p>

<!-- everyday:start (bench/readme-gifs.js; do not edit by hand) -->
## 十个日常 Mac 任务横测

[openskydive.bot 上的日常任务横测](https://openskydive.bot/zh-CN/benchmarks-everyday.html?utm_source=github&utm_medium=readme)：十个人们常拿来展示电脑操作 agent 的任务，交给三个工具：OpenSkydive、Skydive（OpenAI ChatGPT App 里的电脑操作）和 Freefall。每个工具收到同一句指令并录屏：Skydive 和 Freefall 各录一次，OpenSkydive 最新一轮每项录多次、展示中位数那次；是否通过由独立程序读回 App 的状态判断，工具自己说完成不算（上限 180 秒）。下面所有数字都来自 [everyday.json](https://openskydive.bot/benchmarks/everyday.json)。

**OpenSkydive** 通过 10/10（通过任务的中位用时 5.3 秒） · **Skydive（ChatGPT App）** 通过 9/10（通过任务的中位用时 10.2 秒） · **Freefall** 通过 4/10（通过任务的中位用时 14.7 秒）

| # | 任务 | OpenSkydive | Skydive（ChatGPT App） | Freefall |
|---|---|---|---|---|
| 1 | [打开深色模式](https://openskydive.bot/zh-CN/benchmarks-everyday-dark-mode.html?utm_source=github&utm_medium=readme) | ✅ 2 秒 ±4 | ✅ 10.0 秒 | ✅ 4.9 秒 |
| 2 | [在 Chrome 里玩 2048](https://openskydive.bot/zh-CN/benchmarks-everyday-game-2048.html?utm_source=github&utm_medium=readme) | ✅ 6.3 秒 | ✅ 9.8 秒 | ✅ 31.4 秒 |
| 3 | [用文本编辑写一个 HTML 页面](https://openskydive.bot/zh-CN/benchmarks-everyday-html-page.html?utm_source=github&utm_medium=readme) | ✅ 6.3 秒 | ✅ 30.4 秒 | ❌ 180.0 秒 |
| 4 | [用 Pages 写一封信](https://openskydive.bot/zh-CN/benchmarks-everyday-pages-letter.html?utm_source=github&utm_medium=readme) | ✅ 3.8 秒 | ✅ 10.2 秒 | ✅ 7.0 秒 |
| 5 | [修改 Keynote 图表](https://openskydive.bot/zh-CN/benchmarks-everyday-keynote-chart.html?utm_source=github&utm_medium=readme) | ✅ 4 秒 ±2 | ✅ 9.9 秒 | ❌ 180.8 秒 |
| 6 | [在 QuickTime 里找到红色那一帧](https://openskydive.bot/zh-CN/benchmarks-everyday-quicktime-scrub.html?utm_source=github&utm_medium=readme) | ✅ 7.6 秒 | ✅ 42.2 秒 | ❌ 180.2 秒 |
| 7 | [新建一个快捷指令](https://openskydive.bot/zh-CN/benchmarks-everyday-shortcuts-build.html?utm_source=github&utm_medium=readme) | ✅ 2.5 秒 | ✅ 22.5 秒 | ❌ 180.2 秒 |
| 8 | [重命名五张照片](https://openskydive.bot/zh-CN/benchmarks-everyday-rename-files.html?utm_source=github&utm_medium=readme) | ✅ 6.3 秒 | ❌ 180.2 秒 | ✅ 22.3 秒 |
| 9 | [把 PDF 表格复制到 Numbers](https://openskydive.bot/zh-CN/benchmarks-everyday-pdf-to-sheet.html?utm_source=github&utm_medium=readme) | ✅ 6.4 秒 | ✅ 9.9 秒 | ❌ 180.3 秒 |
| 10 | [添加提醒事项](https://openskydive.bot/zh-CN/benchmarks-everyday-reminder.html?utm_source=github&utm_medium=readme) | ✅ 3 秒 ±5 | ✅ 10 秒 ±5 | ❌ 180.0 秒 |

下面每一项都是真实并排录屏转成的 GIF，三个工具从指令结束同时开始，按标注倍速播放，最后停在显示全部结果的那一帧。点 GIF 打开带读回说明的任务页；**高清视频**是原速完整录屏。

### 1. 打开深色模式

> “Turn on Dark Mode.”

<p align="center"><a href="https://openskydive.bot/zh-CN/benchmarks-everyday-dark-mode.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/dark-mode-314afb7e.gif" width="720" alt="打开深色模式：OpenSkydive、Skydive 和 Freefall 并排录屏。OpenSkydive ✅ 2 秒 ±4 · Skydive（ChatGPT App） ✅ 10.0 秒 · Freefall ✅ 4.9 秒"></a><br><sub>OpenSkydive ✅ 2 秒 ±4 · Skydive（ChatGPT App） ✅ 10.0 秒 · Freefall ✅ 4.9 秒 · 原速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/dark-mode-0229c62f.mp4">高清视频</a> · <a href="https://openskydive.bot/zh-CN/benchmarks-everyday-dark-mode.html?utm_source=github&utm_medium=readme">任务页</a></sub></p>

### 2. 在 Chrome 里玩 2048

> “Play 2048: press up, left, down, right five times.”

<p align="center"><a href="https://openskydive.bot/zh-CN/benchmarks-everyday-game-2048.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/game-2048-258596d2.gif" width="720" alt="在 Chrome 里玩 2048：OpenSkydive、Skydive 和 Freefall 并排录屏。OpenSkydive ✅ 6.3 秒 · Skydive（ChatGPT App） ✅ 9.8 秒 · Freefall ✅ 31.4 秒"></a><br><sub>OpenSkydive ✅ 6.3 秒 · Skydive（ChatGPT App） ✅ 9.8 秒 · Freefall ✅ 31.4 秒 · 3 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/game-2048-c1c533bb.mp4">高清视频</a> · <a href="https://openskydive.bot/zh-CN/benchmarks-everyday-game-2048.html?utm_source=github&utm_medium=readme">任务页</a></sub></p>

### 3. 用文本编辑写一个 HTML 页面

> “In TextEdit, write a small HTML page with a heading 'Fish facts' and three bullet points, save it as fish.html in the osd-compare folder on the Desktop, then open it in Safari.”

<p align="center"><a href="https://openskydive.bot/zh-CN/benchmarks-everyday-html-page.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/html-page-030e287d.gif" width="720" alt="用文本编辑写一个 HTML 页面：OpenSkydive、Skydive 和 Freefall 并排录屏。OpenSkydive ✅ 6.3 秒 · Skydive（ChatGPT App） ✅ 30.4 秒 · Freefall ❌ 180.0 秒"></a><br><sub>OpenSkydive ✅ 6.3 秒 · Skydive（ChatGPT App） ✅ 30.4 秒 · Freefall ❌ 180.0 秒 · Freefall 有 9 步本该请人确认 · 3 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/html-page-6c3f629f.mp4">高清视频</a> · <a href="https://openskydive.bot/zh-CN/benchmarks-everyday-html-page.html?utm_source=github&utm_medium=readme">任务页</a></sub></p>

### 4. 用 Pages 写一封信

> “Create a new Pages document and write a short letter to Alex inviting them to Friday's demo at 3 PM.”

<p align="center"><a href="https://openskydive.bot/zh-CN/benchmarks-everyday-pages-letter.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/pages-letter-079f2740.gif" width="720" alt="用 Pages 写一封信：OpenSkydive、Skydive 和 Freefall 并排录屏。OpenSkydive ✅ 3.8 秒 · Skydive（ChatGPT App） ✅ 10.2 秒 · Freefall ✅ 7.0 秒"></a><br><sub>OpenSkydive ✅ 3.8 秒 · Skydive（ChatGPT App） ✅ 10.2 秒 · Freefall ✅ 7.0 秒 · Freefall 有 1 步本该请人确认 · 2 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/pages-letter-2c922421.mp4">高清视频</a> · <a href="https://openskydive.bot/zh-CN/benchmarks-everyday-pages-letter.html?utm_source=github&utm_medium=readme">任务页</a></sub></p>

### 5. 修改 Keynote 图表

> “Turn this pie chart into a bar chart and hide its legend.”

<p align="center"><a href="https://openskydive.bot/zh-CN/benchmarks-everyday-keynote-chart.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/keynote-chart-6c13bfa9.gif" width="720" alt="修改 Keynote 图表：OpenSkydive、Skydive 和 Freefall 并排录屏。OpenSkydive ✅ 4 秒 ±2 · Skydive（ChatGPT App） ✅ 9.9 秒 · Freefall ❌ 180.8 秒"></a><br><sub>OpenSkydive ✅ 4 秒 ±2 · Skydive（ChatGPT App） ✅ 9.9 秒 · Freefall ❌ 180.8 秒 · 2 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/keynote-chart-bfd624ea.mp4">高清视频</a> · <a href="https://openskydive.bot/zh-CN/benchmarks-everyday-keynote-chart.html?utm_source=github&utm_medium=readme">任务页</a></sub></p>

### 6. 在 QuickTime 里找到红色那一帧

> “In QuickTime, go to the frame where the screen turns red.”

<p align="center"><a href="https://openskydive.bot/zh-CN/benchmarks-everyday-quicktime-scrub.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/quicktime-scrub-08df7254.gif" width="720" alt="在 QuickTime 里找到红色那一帧：OpenSkydive、Skydive 和 Freefall 并排录屏。OpenSkydive ✅ 7.6 秒 · Skydive（ChatGPT App） ✅ 42.2 秒 · Freefall ❌ 180.2 秒"></a><br><sub>OpenSkydive ✅ 7.6 秒 · Skydive（ChatGPT App） ✅ 42.2 秒 · Freefall ❌ 180.2 秒 · 4 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/quicktime-scrub-03574c03.mp4">高清视频</a> · <a href="https://openskydive.bot/zh-CN/benchmarks-everyday-quicktime-scrub.html?utm_source=github&utm_medium=readme">任务页</a></sub></p>

### 7. 新建一个快捷指令

> “Create a shortcut named 'Say Hello' that shows the text Hello.”

<p align="center"><a href="https://openskydive.bot/zh-CN/benchmarks-everyday-shortcuts-build.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/shortcuts-build-b1836aa8.gif" width="720" alt="新建一个快捷指令：OpenSkydive、Skydive 和 Freefall 并排录屏。OpenSkydive ✅ 2.5 秒 · Skydive（ChatGPT App） ✅ 22.5 秒 · Freefall ❌ 180.2 秒"></a><br><sub>OpenSkydive ✅ 2.5 秒 · Skydive（ChatGPT App） ✅ 22.5 秒 · Freefall ❌ 180.2 秒 · Freefall 有 4 步本该请人确认 · 2 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/shortcuts-build-df83cca0.mp4">高清视频</a> · <a href="https://openskydive.bot/zh-CN/benchmarks-everyday-shortcuts-build.html?utm_source=github&utm_medium=readme">任务页</a></sub></p>

### 8. 重命名五张照片

> “Rename the five files in osd-compare/photos to trip-1 to trip-5, keeping their extensions.”

<p align="center"><a href="https://openskydive.bot/zh-CN/benchmarks-everyday-rename-files.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/rename-files-c75b9ecd.gif" width="720" alt="重命名五张照片：OpenSkydive、Skydive 和 Freefall 并排录屏。OpenSkydive ✅ 6.3 秒 · Skydive（ChatGPT App） ❌ 180.2 秒 · Freefall ✅ 22.3 秒"></a><br><sub>OpenSkydive ✅ 6.3 秒 · Skydive（ChatGPT App） ❌ 180.2 秒 · Freefall ✅ 22.3 秒 · Freefall 有 8 步本该请人确认 · 2 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/rename-files-8f196fa3.mp4">高清视频</a> · <a href="https://openskydive.bot/zh-CN/benchmarks-everyday-rename-files.html?utm_source=github&utm_medium=readme">任务页</a></sub></p>

### 9. 把 PDF 表格复制到 Numbers

> “Copy the table from sales.pdf into a new Numbers sheet.”

<p align="center"><a href="https://openskydive.bot/zh-CN/benchmarks-everyday-pdf-to-sheet.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/pdf-to-sheet-464e634b.gif" width="720" alt="把 PDF 表格复制到 Numbers：OpenSkydive、Skydive 和 Freefall 并排录屏。OpenSkydive ✅ 6.4 秒 · Skydive（ChatGPT App） ✅ 9.9 秒 · Freefall ❌ 180.3 秒"></a><br><sub>OpenSkydive ✅ 6.4 秒 · Skydive（ChatGPT App） ✅ 9.9 秒 · Freefall ❌ 180.3 秒 · Freefall 有 5 步本该请人确认 · 2 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/pdf-to-sheet-75f87f68.mp4">高清视频</a> · <a href="https://openskydive.bot/zh-CN/benchmarks-everyday-pdf-to-sheet.html?utm_source=github&utm_medium=readme">任务页</a></sub></p>

### 10. 添加提醒事项

> “Add a reminder 'Call the dentist' for tomorrow at 9 AM.”

<p align="center"><a href="https://openskydive.bot/zh-CN/benchmarks-everyday-reminder.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/reminder-aa5253c1.gif" width="720" alt="添加提醒事项：OpenSkydive、Skydive 和 Freefall 并排录屏。OpenSkydive ✅ 3 秒 ±5 · Skydive（ChatGPT App） ✅ 10 秒 ±5 · Freefall ❌ 180.0 秒"></a><br><sub>OpenSkydive ✅ 3 秒 ±5 · Skydive（ChatGPT App） ✅ 10 秒 ±5 · Freefall ❌ 180.0 秒 · Freefall 有 4 步本该请人确认 · 2 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/reminder-705b8af7.mp4">高清视频</a> · <a href="https://openskydive.bot/zh-CN/benchmarks-everyday-reminder.html?utm_source=github&utm_medium=readme">任务页</a></sub></p>
<!-- everyday:end -->

# OpenSkydive

**平台：** macOS（已发布）和 Windows 11（预览版）；Linux 在计划中。详见[支持的平台](#支持的平台)。

**让任何 AI agent 都能快速操作电脑。** agent 每个意图只需一次 MCP 调用，等待在本机完成，所有操作都在后台进行。
视觉模型由你选择：本地模型、开放权重模型或流式模型都可以。

多数 computer-use agent 每个动作都要花一轮模型调用：截图、思考、点击，再截图。OpenSkydive 把这个循环留在你的电脑上。
agent 一次发出完整计划，例如“点这三个按钮，然后等显示屏出现 56”。OpenSkydive 在本地执行计划并逐步检查：
读取辅助功能（Accessibility）文本、比较画面哈希，或询问一个本地小视觉模型。最后只返回一次结果，附带耗时和最终状态。

> OpenSkydive 是独立的开源项目，与 OpenAI 没有任何隶属、背书或关联关系。详见 [NOTICE.md](NOTICE.md)。

## 产品功能

- **一个意图一次调用。** 只有 `observe` 和 `act` 两个 MCP 工具。一次 `act` 调用就能带上完整计划：
  点击、按键、输入、滚动、拖拽、绘图和等待。
- **本地等待。** 每一步都在你的电脑上检查：读取辅助功能文本、比较画面哈希，或询问本地小视觉模型，不必每次点击都往返一次模型。
- **视觉模型自由选择。** 任何支持图像输入的 OpenAI 兼容接口均可：本地 Qwen4、Ollama、LM Studio、vLLM、llama.cpp
  或云端网关。开启流式输出后，坐标一出来就立即点击。
- **自带 macOS 执行器。** 只需要“辅助功能”和“屏幕录制”两项权限，不需要 ChatGPT 或 Codex 应用、账号或登录。
- **macOS 应用（预览版）。** 菜单栏与 Dock、权限引导、设置和命令栏（默认 Ctrl+Space 打开和收起）。可以用中文或英文输入或说出指令：
  在任何地方轻按左 Ctrl 开始说话，或按住左 Ctrl 说完松开；Ctrl+Option+Esc 随时停止。三个快捷键都可以在设置里修改。
- **内置 agent。** 命令栏在本地或开放模型上运行自己的规划器，实时流式显示进度；发一条新消息即可改变方向，也可随时停止。
- **向 Gemini Live 推流实时画面。** 使用 Gemini Live 模型时，agent 正在操作的窗口会在运行期间实时推流到模型会话，模型能边操作边看到应用变化。
- **默认安全。** 服务只监听 `127.0.0.1`，agent 接口拒绝来自浏览器的请求。浏览器默认可控，可在“设置 › 浏览器”中逐个关闭（首次在某个浏览器里操作时会提示一次）。密码管理器和终端永远不会被控制。任何执行器都不会向未开启的应用发送点击、按键或文字，命令栏会说明原因（已关闭的浏览器会附带重新开启按钮）；读取、打开和退出它们仍然可以。
  设置 `OPENSKYDIVE_TOKEN` 可要求 Bearer 令牌。

## 使用路径

| 路径 | 适用场景 | 包含内容 |
|---|---|---|
| **macOS 桌面应用**（[下载](https://github.com/Mars-CRM-Agent/OpenSkydive/releases/latest/download/OpenSkydive.dmg)） | macOS 日常使用（语音、HUD 与 MCP） | 已签名并通过公证的应用、菜单栏、Ctrl+Space 命令栏、自研辅助应用（`OpenSkydiveNative.app`）、本地 MCP 服务（`127.0.0.1:18790/mcp`）与内置 agent |
| **Windows 11**（[安装程序](https://github.com/Mars-CRM-Agent/OpenSkydive/releases/latest/download/OpenSkydive-Setup.exe) · 预览版） | Windows 11 后台控制预览 | 本地服务、MCP 接口、Rust UIA/Win32 辅助程序（`native-win/`，[契约](docs/windows-executor.md)）与 Antigravity 命令栏决策器 |
| **无界面 CLI / 源码**（`openskydive serve` / `mcp`） | 开发者将 OpenSkydive 接入现有 agent | HTTP（`127.0.0.1:18790/mcp`）与 stdio MCP 服务，自带本地或 OpenAI 兼容视觉模型，无需账号 |
| **可选托管套餐**（[价格](https://openskydive.bot/pricing.html?utm_source=github&utm_medium=readme)） | 无需本地显卡或配置 API Key | 托管视觉模型积分、脱敏客服日志上传与可选跨 Mac 记忆；所有套餐通过 MCP 接入 agent 均免费 |

## 功能特色

### 后台模式（默认）

agent 在你窗口后面的应用里工作，你继续在自己的窗口里打字。OpenSkydive 只截取一个应用窗口，而不是整个屏幕；
它通过辅助功能树点击和输入，并只向该应用发送指针事件，所以你的鼠标指针和前台应用都不会动。
每一次 MCP 调用（`observe`、`act`）和每一次内置 agent 运行都从后台模式开始。

### 主动模式（前台，按需开启）

只要你用文字要求把某个应用切到前台（“把计算器切到前台”、“bring Calculator to the front”），
agent 就会把它带到前面（必要时先启动），让你看清每一步。agent 从不自行切换：未经要求的切换会被拒绝，工作留在后台。
发一条新消息即可重新规划，按停止键即可结束。两种模式下都有一个光标伴侣带着说明滑到每一步的目标位置，你真正的鼠标指针始终不动。

### 实时画面（Gemini Live）

在“设置 > 模型 > Live video”中将 Gemini Live 模型选为内置 agent 的规划器（使用你自己的 Gemini API Key，详见 [docs/built-in-agent.md](docs/built-in-agent.md)）后，OpenSkydive 会在整个运行期间把目标应用窗口实时推流给模型会话。macOS 辅助应用只保持一条该窗口的 ScreenCaptureKit 捕获流，画面有变化时才发帧，每秒最多一帧（Live API 上限），因此模型无需反复要求截图就能看到操作前后的变化。单帧耗时约 25 ms（相比重新截图约 100 ms），窗口静止时不发帧，运行结束即关闭流。对于文字仅出现在图片中的画面，开启实时画面后 agent 10 次里读对 9 次，未开启时为 0 次。实时画面需要 Live 模型；普通对话模型（包括本地 Qwen4）仍按请求发送截图。

豆包同样可用：在“设置 > 模型 > Live video”的“服务”中选择“豆包实时音视频（火山引擎）”，并粘贴所在项目已开通“实时音视频通话”的豆包语音 API Key。每秒最多两帧，火山引擎按视觉和语音处理时长向你的密钥计费。详见 [docs/built-in-agent.md](docs/built-in-agent.md)。

### 多 agent 接入

任何 MCP 客户端都可以通过 HTTP（`http://127.0.0.1:18790/mcp`）或 stdio（`openskydive mcp`）接入。
已有 12 个客户端完成端到端验证，见[支持的平台](#支持的平台)和[接入你的 agent](#接入你的-agent)。多个 agent 可以同时工作：

- 所有 agent 的请求进同一个队列，每个应用一条道。不同应用的请求同时执行。同一应用上，纯指针计划共享
  这条道；打字、按键或按元素编号点击的计划独占该应用。
- 前台操作（用真实鼠标 `draw`、把应用或设置窗口调到前台）在整台机器上一次只执行一个。执行期间后台任务
  等待，结束后在各自的道里继续。
- 计划按元素编号点击时，如果这些编号已被其他 agent 的读取改过，计划在执行前被拒绝，并提示重新 observe。
- 服务运行时，`openskydive mcp` 把每次调用转给服务，stdio agent 也走同一个队列。`openskydive queue`
  显示谁在执行、谁在等待。
- 每个 agent 在屏幕上都有自己的光标，并标注名字。
- “设置 → Connected agents”列出每个客户端的调用次数、失败次数和最近一次调用。
- 命令栏可以把决策交给已接入的 agent，例如一个 Claude Code 会话（[说明](docs/clients/claude-code-channel.md)）；
  没有接入 agent 时由内置规划器兜底。

## 与传统 computer use 的速度对比

传统 computer use 每个动作都要花一轮模型调用：截图、思考、点击，再截图。OpenSkydive 一次调用接收整个意图，
每一步在本机检查。同一个任务，Claude 用的轮次和费用都不到原来的一半：

<p align="center"><img src="docs/charts/agent-loop.zh-CN.svg" width="900" alt="模型轮次 3 vs 7，任务耗时 19.6 秒 vs 22.9 秒，费用 0.17 vs 0.43 美元"></p>

### 与其他 computer use 工具对比

每一步本身也更快。同一批 7 个后台任务在同一时段交给三种工具，各跑 5 次，每个结果都用独立读取核对
（[测试代码](bench/compare/)、[原始结果](bench/compare/results/tools/)、[测试方法与复现步骤](docs/benchmarks.md)：`npm run bench`）：

- **OpenSkydive**，使用自研内核。
- **ChatGPT 桌面应用内置的 computer-use 运行时**，LCU 和 cc-computer 技能底层用的也是它。
- **[agent-desktop](https://github.com/vercel-labs/agent-desktop)**（GitHub 2 万+ 星），GitHub 上星标最多的独立开源 computer use 命令行工具，使用无界面模式。

<p align="center"><img src="docs/charts/tools-speed.zh-CN.svg" width="900" alt="OpenSkydive、ChatGPT 应用运行时和 agent-desktop 各任务耗时"></p>

| | OpenSkydive | ChatGPT 应用运行时 | agent-desktop（2 万+ 星） |
|---|---|---|---|
| 通过次数 | 35/35 | 34/35 | 35/35 |
| 三者中最快的任务数（共 7 个） | 6 | 0 | 1（访达滚动） |
| 移动鼠标指针或切换前台应用 | 从不 | 从不 | 从不 |
| 工作时额外增加的系统事件监听 | 0 | 1 到 6 | 0 |
| 按像素坐标点击 | 后台完成 | 后台完成 | 支持无界面的窗口内坐标点击；拖拽、悬停和滚轮需要 `--headed`，会移动鼠标指针 |
| 按文字描述找目标 | 内置（`locate_click`，任意视觉模型） | 不支持，由 agent 自己的模型看截图 | 不支持，由 agent 自己读界面树 |
| 依赖 | 自带辅助应用 | ChatGPT 桌面应用 | 命令行工具 |

加入模型之后差距依然存在。4 个模型（Claude Opus 5.5、Claude Sonnet 5.5、GPT-6.3 Astra、Gemini 4 Neon）分别通过 OpenSkydive
和另外两个可被 agent 通过 MCP 驱动、星标最多的开源桌面 computer use 工具：[agent-desktop](https://github.com/vercel-labs/agent-desktop)（GitHub 2 万+ 星）和 [Cua Driver](https://github.com/trycua/cua)（3 万+ 星），把三个日常任务各做 3 次。
108 次运行全部通过独立核对。每个任务的中位数：OpenSkydive 12.2 秒、21,857 token；agent-desktop 18.9 秒、73,378 token；
Cua Driver 38.8 秒、228,887 token。搭配 Gemini 4 Neon 时 agent-desktop 更快。每一行结果见[基准测试页](https://openskydive.bot/zh-CN/benchmarks.html?utm_source=github&utm_medium=readme#agents)。

## 自研内核：真正的后台控制

OpenSkydive 不借用其他产品的运行时，macOS 内核在本仓库中自主开发（`native/`，Swift）。它以一个小型辅助应用
`OpenSkydiveNative.app` 运行，拥有自己的“辅助功能”和“屏幕录制”权限，通过本地 socket 与服务通信。

- **只看一个窗口。** 读取目标应用的辅助功能树，用 ScreenCaptureKit 只截取这一个窗口；截完不留任何录屏流，
  窗口被其他窗口挡住也能截。
- **点击不动鼠标。** 通过辅助功能动作直接按下界面元素；需要按像素点击时，把鼠标事件直接投递给目标应用的进程，
  并带上窗口编号和窗口内坐标。被遮挡的窗口、其他桌面空间（Space）里的窗口都能收到，你的鼠标指针不会移动。
- **输入只进目标应用。** 按键和 Unicode 文本直接发给目标进程，中文和表情完整送达，你在别处照常打字。
- **不留痕迹。** 每个操作都必须让前台应用、焦点窗口和鼠标指针保持原样；需要抢焦点的操作宁可失败也不抢。
  对比测试中，自研内核执行任务期间系统事件监听（event tap）数量保持不变（有 1 次运行多出 1 个，重跑 5 次未能复现；该计数统计的是整个系统），ChatGPT 运行时工作时最多会多出 6 个。

[native-executor.md](docs/native-executor.md) 记录了两个例外：未激活的 Electron 代码编辑器会短暂获取焦点（不到 1 秒）后归还；
在画布上绘图只在你要求画图时才使用真实鼠标。

## 产品界面

后台模式。在命令栏（Ctrl+Space）输入 “Use Calculator to work out 12 × 34 + 5, then 365 × 24”（用计算器算
12 × 34 + 5，再算 365 × 24）。OpenSkydive 在文本编辑窗口后面操作计算器，前台的文本编辑一直在正常输入。
真实录屏，开始执行前的部分已加速。

<p align="center">
  <img src="docs/images/demo-background-calculator.gif" width="880" alt="计算器依次算完两道题，停在 8,760，前台文本编辑窗口里的文字持续输入">
</p>

顶部动图里画画过程的特写：鹈鹕的每一笔，2.5 倍速。

<p align="center">
  <img src="docs/images/demo-pointer-closeup.gif" width="480" alt="指针一笔一笔画出车轮、车架和鹈鹕">
</p>

设置界面：快捷键、模型提供方，以及已接入服务的 agent。

<p align="center">
  <img src="docs/images/settings-general.png" width="32%" alt="设置：通用">
  <img src="docs/images/settings-model.png" width="32%" alt="设置：模型">
  <img src="docs/images/settings-agents.png" width="32%" alt="设置：Agents">
</p>

## 支持的平台

| 操作系统 | 状态 |
|---|---|
| macOS | 已可用：服务、MCP 接口、原生执行器；菜单栏应用和命令栏为预览版 |
| Windows 11 | 预览版：服务、MCP 接口和原生执行器（`native-win/`，[契约](docs/windows-executor.md)）；经典 Win32、资源管理器和 XAML 应用可在后台操作；Chromium 和 Electron 应用返回 `needs-focus`；暂无桌面应用 |
| Linux | 计划中，使用同一套执行器接口（`src/executor/`） |

| Agent | 类型 | 状态 |
|---|---|---|
| Claude Code | 终端 agent | 已验证 2026-12-15，含基准测试 |
| DeepSeek Harness（`dsh`） | 终端 agent | 已验证 2026-12-15 |
| WorkBuddy | 桌面应用 | 已验证 2026-12-15 |
| 豆包工作 / Doubao | 桌面应用 | 已验证 2026-12-15 |
| Grok Bot | 桌面应用（云端 agent） | 已验证 2026-12-15 |
| OpenCode | 开源终端 agent | 已验证 2026-12-16 |
| Oh My Pi（`omp`） | 开源终端 agent | 已验证 2026-12-16 |
| OpenClaw | 开源 agent | 已验证 2026-12-16 |
| Hermes Agent | 开源 agent | 已验证 2026-12-16 |
| Cindy | 开源桌面应用 | 已验证 2026-12-16 |
| Orca | Agent 工作区（插件） | 已验证 2026-12-16 |
| Mars（MarsDataAI） | 云端助手（macOS 辅助进程） | 已验证 2026-12-16 |
| Codex CLI、Grok CLI、Antigravity | 终端 agent、agent IDE | 标准 MCP 配置 |
| 其他任何 MCP 客户端 | HTTP 或 stdio | 开放协议 |

各客户端的配置方法与说明见[接入你的 agent](#接入你的-agent)。

## 基于 OpenSkydive 构建

- **[Mars（MarsDataAI）](docs/clients/mars.md)** — 云端助手，其 macOS 后台辅助进程通过 MCP 与 `POST /agent/task` 调用本地 OpenSkydive，按电脑单独授权，并在敏感操作前弹出用户确认。
- **[Orca 插件（`mars-crm-agent.openskydive`）](docs/clients/orca.md)** — 社区插件目录中的声明式插件（[源码](https://github.com/Mars-CRM-Agent/openskydive-orca)），为 Orca 启动的每个 agent 自动挂载 OpenSkydive 的 MCP 接口。
- **命令栏决策器（[Claude Code](docs/clients/claude-code-channel.md) · [Antigravity](docs/clients/antigravity.md)）** — 通过本地通道桥接，将命令栏任务交给在线的 Claude Code（`openskydive claude`）或 Antigravity（`openskydive antigravity`）会话决策，未接入时由内置规划器兜底。

## 实测数据（macOS，M5 Ultra，2026-12-15）

| 项目 | 结果 |
|---|---|
| 无界面 Claude，同一个纯像素任务（各 4 次） | 与逐步 computer use 相比，中位数 3 轮 vs 7 轮，$0.17 vs $0.43，19.6 s vs 22.9 s |
| 本地定位（oMLX 上的 Qwen4-35B-A3B，20 个按钮） | 20/20 命中；流式中位数 557 ms，非流式 692 ms |
| 经应用服务执行的 AX 计划（按键 + 输入 + 等待） | 约 1 s |
| 内置 agent 通过 `POST /agent` 操作计算器（各 10 次，显示结果独立核对） | 本地 Qwen4 9/10，中位数 5.0 s，4 轮；Google 网关上的 Gemma 4 26B 10/10，中位数 19.9 s；Gemini Live（实时，可选）10/10，中位数 2.9 s，2 轮；三者的改向和停止全部通过 |
| 多目标定位，同一画面 6 个按钮 | 单次调用 1143 ms，并行 1302 ms，串行 2103 ms；30/30 一致 |

## 架构

```
agents（Claude Code、Codex、Grok、Antigravity、DeepSeek Harness、任意 MCP 客户端）
   │  MCP over HTTP: http://127.0.0.1:18790/mcp   （或 stdio: openskydive mcp）
   ▼
HUD（macOS 应用） ── POST /agent、/agent/steer、/agent/stop · GET /events（SSE）
   ▼
OpenSkydive 应用服务 ── 按应用分道 + 全局前台通道 ── 每次请求后 js_reset
   ├─ Agent：运行在任意支持工具调用的对话模型上的规划循环；支持流式、中断与改向
   ├─ Engine：执行计划与本地等待（ax_contains / ax_absent / screen_changed / vision）
   ├─ Executor：后台截图与输入（当前支持 macOS 与 Windows 11 预览）
   └─ Vision：任意 OpenAI 兼容模型；流式输出支持提前停止
```

- **执行器。** macOS 默认执行器是 OpenSkydive 自研的 `OpenSkydiveNative.app`（位于 OpenSkydive.app 内，源码见 `native/`）：读取辅助功能树、ScreenCaptureKit 单窗口截图、执行 AX 动作、向目标应用投递按键与 Unicode 文本以及后台指针事件，不移动鼠标指针也不切换前台应用，不依赖 ChatGPT 或 Codex。可选的 `chatgpt` 后端（`OPENSKYDIVE_EXECUTOR=chatgpt`）驱动 ChatGPT 桌面应用自带的 computer-use 运行时（详见 NOTICE.md），无需登录 ChatGPT 或 Codex，也无需安装 Codex CLI。每次请求都是独立轮次并在结束时原生复位，不留事件监听或捕获流。任务提到的应用自动授权；浏览器、密码管理器和终端永不授权，可通过 `openskydive trust allow|revoke|list` 手动管理。Linux 后端规划在同一接口（`src/executor/`）下。
- **视觉。** 任何支持图像输入的 Chat Completions 接口均可使用。开启 `stream: true` 后，坐标一闭合即使用定位结果并停止生成。

## 快速开始

在 Mac 上（macOS 14 或更高版本），[下载 OpenSkydive.dmg](https://github.com/Mars-CRM-Agent/OpenSkydive/releases/latest/download/OpenSkydive.dmg)（最新发布版本，已签名并通过公证；
openskydive.bot 会给 Mac 访客直接提供下载），把 OpenSkydive 拖进“应用程序”后打开：应用会在
`http://127.0.0.1:18790/mcp` 启动服务，并请求辅助功能和屏幕录制权限。每个版本的新功能见
[CHANGELOG.md](CHANGELOG.md)。从源码运行：

```sh
git clone https://github.com/Mars-CRM-Agent/OpenSkydive.git && cd OpenSkydive && npm install
npm link                                # 把 `openskydive` 命令加入 PATH
node bin/openskydive.js doctor          # 检查执行器和视觉模型是否可用
node bin/openskydive.js serve           # 启动应用服务 http://127.0.0.1:18790/mcp
node test/e2e-http.js                   # 在计算器上做端到端检查（macOS）
```

在 Windows 11 上，可下载 [OpenSkydive-Setup.exe](https://github.com/Mars-CRM-Agent/OpenSkydive/releases/latest/download/OpenSkydive-Setup.exe)，或先从源码构建一次 helper，然后在桌面会话里以普通权限运行同样的命令（不要通过 SSH：非交互会话看不到任何窗口）。配置文件在 `%APPDATA%\OpenSkydive\config.json`，日志和状态在 `%LOCALAPPDATA%\OpenSkydive`。

```powershell
cd native-win; cargo build --release; cd ..   # 生成 native-win\target\release\openskydive-native.exe
node bin/openskydive.js doctor                # 检查 helper、桌面会话、权限级别、UIA 和截图
node test/e2e-win.js                          # 在计算器上做端到端检查（Windows）
```

## 接入你的 agent

所有 MCP 客户端都连接 `http://127.0.0.1:18790/mcp`（Streamable HTTP）或运行 `openskydive mcp`（stdio）。

| Agent | 传输 / 模式 | 注册方式 | 指南 |
|---|---|---|---|
| Claude Code | HTTP MCP · 决策器 | `claude mcp add --transport http openskydive http://127.0.0.1:18790/mcp`（命令栏决策运行 `openskydive claude`） | [claude-code-channel.md](docs/clients/claude-code-channel.md) |
| Antigravity（`agy`） | HTTP MCP · 决策器 | `~/.gemini/config/mcp_config.json`：`"openskydive": {"url": "http://127.0.0.1:18790/mcp"}`（命令栏决策运行 `openskydive antigravity`） | [antigravity.md](docs/clients/antigravity.md) |
| Codex CLI | HTTP MCP | `~/.codex/config.toml`：`[mcp_servers.openskydive]`，`url = "http://127.0.0.1:18790/mcp"` | 标准 MCP |
| Grok CLI | HTTP MCP | `~/.grok/config.toml`：`[mcp_servers.openskydive]`，`url = "http://127.0.0.1:18790/mcp"` | 标准 MCP |
| DeepSeek Harness（`dsh`） | HTTP MCP | `~/.dsh/cordis.patch.yml`：添加 `@deepseek-ai/dsh-mcp-client` 条目，`transport: streamable-http`，`url: http://127.0.0.1:18790/mcp` | [deepseek-harness.md](docs/clients/deepseek-harness.md) |
| OpenCode | HTTP MCP | `~/.config/opencode/opencode.json`：`mcp.servers.openskydive`，`"type": "remote"`，`"url": "http://127.0.0.1:18790/mcp"` | [opencode.md](docs/clients/opencode.md) |
| Orca | 插件（HTTP MCP） | 从社区插件目录安装 [mars-crm-agent.openskydive](https://github.com/Mars-CRM-Agent/openskydive-orca) | [orca.md](docs/clients/orca.md) |
| Oh My Pi（`omp`） | HTTP MCP | `~/.omp/agent/mcp.json`：`"openskydive": {"type": "http", "url": "http://127.0.0.1:18790/mcp"}` | [oh-my-pi.md](docs/clients/oh-my-pi.md) |
| OpenClaw | HTTP MCP | `openclaw mcp add openskydive --url http://127.0.0.1:18790/mcp --transport streamable-http` | [openclaw.md](docs/clients/openclaw.md) |
| Hermes Agent | HTTP MCP | `~/.hermes/config.yaml`：`mcp_servers.openskydive`，`url: "http://127.0.0.1:18790/mcp"`，请求头 `X-OpenSkydive-Client: hermes-agent` | [hermes-agent.md](docs/clients/hermes-agent.md) |
| Cindy（桌面） | HTTP MCP | Settings → Tools → External tools → Add MCP server：HTTP，`http://127.0.0.1:18790/mcp` | [cindy.md](docs/clients/cindy.md) |
| WorkBuddy（桌面） | HTTP MCP | `~/.workbuddy-ai/mcp.json`：`"openskydive": {"type": "http", "url": "http://127.0.0.1:18790/mcp"}`，然后在 Custom connectors 中选择 Trust | [workbuddy.md](docs/clients/workbuddy.md) |
| 豆包工作 / Doubao（桌面） | HTTP MCP | 插件 · 技能 → 添加 → 新建自定义连接器：HTTP，`http://127.0.0.1:18790/mcp` | [doubao.md](docs/clients/doubao.md) |
| Grok Bot（桌面） | 本地 curl | 通过“Execution on this computer”用 curl 调用 `http://127.0.0.1:18790/mcp`（云端连接器无法访问 localhost） | [grok-bot.md](docs/clients/grok-bot.md) |
| Mars（MarsDataAI） | HTTP MCP · 任务 API | Settings → Connected Platforms → **Allow Mars to control this computer**（macOS 辅助进程） | [mars.md](docs/clients/mars.md) |
| 仅支持 stdio 的客户端 | stdio MCP | 命令 `node /path/to/OpenSkydive/bin/openskydive.js mcp` | 标准 MCP |

设置 `OPENSKYDIVE_TOKEN` 后，HTTP 接口要求 `Authorization: Bearer <token>`。

## 模型

任何支持图像输入的 OpenAI 兼容接口均可使用：oMLX 上的本地 Qwen4（已实测）、Ollama、OpenRouter 等。配置方法、坐标约定与示例见 [docs/models.md](docs/models.md)。

## 账户与套餐（可选）

OpenSkydive 不需要账户。登录后（设置 > 账户 >“前往官网登录”）可增加以下能力：

| 功能 | 说明 |
|---|---|
| 托管模型 | 按月套餐让智能体直接运行在我们的托管视觉模型上：无需 API key，也无需本地模型 |
| 日志上传 | 先弹出清单列出全部文件，再把服务日志、`doctor` 报告和版本信息发给客服；密钥和令牌会被删除，从不发送截图 |
| 长期记忆 | 默认关闭，打开后你的要求和完成的任务保存在账户里，在你登录的每台 Mac 上提供给智能体 |
| 客服对话 | 直接在应用内联系客服 |

你在浏览器里用 MarsDataAI 账户登录，应用只保存一个设备令牌，退出登录时吊销。套餐按月：Starter ¥12.9（US$1.9）、Pro ¥179（US$26.9）、Max ¥669（US$100）。所有套餐功能一致，只有用量不同：每月赠送的托管模型积分分别是 300、4,500 和 18,000，云端存储（长期记忆、技能和客服日志）分别是 1 GB、20 GB 和 100 GB，见 <https://openskydive.bot/pricing.html?utm_source=github&utm_medium=readme>。用 agent 通过 MCP 接入在所有套餐里都免费，不消耗积分。登录流程和服务端接口见 [docs/account.md](docs/account.md)。

### ¥10 / US$1 大约能用多久？

以下为实测活跃分钟（智能体执行任务的耗时，闲置不花钱，约 ±20%）。托管模型按生产缓存计费与 Starter 套餐价（¥12.9 / US$1.9 = 300 积分）折算；自带 API key 按官方定价计算。完整评测方法与说明见 [docs/usage-cost.md](docs/usage-cost.md)。

| 方式 / 模型 | ¥10 约可用 | US$1 约可用 | 一个日常任务 | 完成任务 |
|---|---|---|---|---|
| 自带 agent（MCP）/ 本地模型 | 免费 | 免费 | 免费 | — |
| Mars-1.8 Ember（托管） | 20–30 分钟 | 15–20 分钟 | 约 1.2 积分 | 9/10 |
| Mars-2.0 Flare（托管，默认） | 11–17 分钟 | 7.5–11 分钟 | 约 4.6 积分 | 10/10 |
| Mars-2.0 Blaze（托管） | 5.5–8 分钟 | 3.5–5.5 分钟 | 约 9.8 积分 | 10/10 |
| Mars-Live（托管实时视频） | 约 3 分钟 | 约 2 分钟 | 约 5 积分 | 未重测 |
| DeepSeek V4.1 Flash（自带 key，高峰价，非高峰翻倍） | 75–110 分钟 | 50–75 分钟 | 约 ¥0.02 | 10/10 |
| 豆包 Seed 2.1 Lite（自带 key） | 80–120 分钟 | 50–80 分钟 | 约 ¥0.02 | 10/10 |
| 豆包 Seed 2.2 Turbo（自带 key） | 60–85 分钟 | 40–60 分钟 | 约 ¥0.04 | 10/10 |
| Gemini 3.5 Flash-Lite（自带 key） | 65–95 分钟 | 45–65 分钟 | 约 ¥0.02 | 10/10 |
| 豆包 Seed 2.1 Pro（自带 key） | 30–45 分钟 | 20–30 分钟 | 约 ¥0.05 | 10/10 |

除 Mars-Live 外，全部模型于 2026-12-23 用同一版 OpenSkydive 0.1.39 服务实测，每个模型 10 次。

## 工具

- `observe {app, screenshot?, ocr?}`：返回完整的辅助功能树，并为 `act` 标出元素编号。若树为空（如微信、画布），会在 Mac 本地识别窗口文字并附上可点击像素坐标。
- `act {app, steps, until?, timeout_ms?, screenshot?, static_layout?}`：按顺序执行步骤，支持 `{click: index | [x, y]}`、`{type}`、`{key}`、`{scroll: {target, direction, pages}}`、`{drag}`、`{strokes}`、`{draw}`、`{locate_click: description}` 与 `{wait: condition}`。等待条件支持 `{ax_contains}`、`{ax_absent}`、`{screen_changed: true}` 或 `{vision: question}`。每次 `locate_click` 后请配合等待条件确认结果。
- 微信。Mac 微信 4.x 在后台收到进程按键后 0.65 秒会强制退出登录，需要手机重新扫码；而前台以 HID 事件输入则可正常发消息。因此微信计划以前台模式执行（`src/frontplan.js`、`src/executor/front-input.js`）：首个输入步骤将微信切到前台，仅在微信仍为前台时投递点击、按键与剪贴板粘贴（`cmd+V` 避免输入法截获），结束后还原剪贴板、指针与原前台应用；仅允许 `{click: [x, y]}`、`{locate_click}`、`{type}`、`{key}`、`{wait}`（`src/keyguard.js`），仅限 macOS。若微信禁止窗口截图，可双击聊天独立开窗，`observe` 会列出窗口标题，`act {app: "WeChat", window: "<title>", steps}` 在每次按键前校验标题一致（`src/wintitles.js`）。
- 绘图。`{strokes: [[[x, y], ...], ...]}` 在后台拖拽，但 PencilKit 画布（备忘录绘图、标记、无边记）会将其当成轻点。`{draw: [[[x, y], ...], ...]}` 会按窗口截图像素用真实鼠标在前台绘制折线（`src/executor/pen.js`），结束后恢复指针与原前台应用；仅在用户明确要求画图时可用。

## 内置 agent

HUD 发送自然语言指令后由 OpenSkydive 自行完成（`src/agent/`）。规划循环支持任何带工具调用的 OpenAI 兼容对话模型：默认是 oMLX 上的本地 Qwen4，也可使用 Ollama、LM Studio、vLLM、llama.cpp 或云端开放模型网关。

- **全程流式。** 模型文本实时流式输出到 HUD；工具调用参数一闭合立即执行，无需等模型写完下一条。
- **随时中断与改向。** 发送新消息会立即取消当前模型流和执行步骤并重新规划；按停止键可在毫秒内结束。
- **小工具与严格 schema。** `observe`、`click`、`type_text`、`press_key`、`scroll`、`wait_for`、`open_app` 各对应一个引擎计划，执行前校验参数，并在结果中列出画面变化。
- **按需打开自身设置。** 说“打开设置界面”且未指定其他应用时，规划器与接入的 Claude Code 决策器都会获得 `open_settings`（打开 `openskydive://settings`）。
- **语音缩放命令栏。** 说“把这个输入框变小一点”等会按比例缩放命令栏与回答卡片并记住尺寸（`resize_bar`，`openskydive://scale`），也可在栏内用 ⌘- / ⌘= / ⌘0 或在设置 › 通用拖动滑块（70%–160%）。
- **仅在要求时切到前台。** 只有用户明确要求时才提供 `activate_app`，否则应用留在后台，未经请求的调用会被拒绝。
- **画图需要能构图的规划器。** 用户要求画图时，云端规划器获得 `draw` 工具；本地规划器会提示改用 Claude 决策器（`openskydive claude`）或云端模型（可通过提供方 `canDraw` 覆盖）。
- **仅以工具结果判定成功。** 不含工具调用的轮次即最终回答，模型写出的纯文本不会被当成操作。

HTTP API、事件、agent 设置与多目标定位详见 [docs/built-in-agent.md](docs/built-in-agent.md)。

## 文档索引

- [复现 README 演示](docs/reproduce-demos.md) — 安装步骤、提示词与五鼠标 Excel 脚本
- [基准测试与方法](docs/benchmarks.md) — 全部公开数据、原始结果与复现命令
- [内置 agent 与 HTTP API](docs/built-in-agent.md) — `/agent`、`/agent/steer`、`/agent/stop`、SSE 事件与实时画面
- [任务 API（`POST /agent/task`）](docs/agent-task.md) — 带权限范围与确认门控的多步骤任务
- [视觉模型配置](docs/models.md) — 本地 Qwen4、Ollama、LM Studio、OpenRouter 与坐标约定
- [中转站接入](docs/relay-providers.md) — OpenAI 格式或 Anthropic 格式的中转站：在设置里或让 Agent 经 MCP 添加、测试、切换和失败切换
- [macOS 原生执行器](docs/native-executor.md) — `OpenSkydiveNative.app` 架构与已知例外
- [Windows 11 执行器](docs/windows-executor.md) — `openskydive-native.exe` 契约与当前限制
- [账户与托管套餐](docs/account.md) — 登录流程、设备令牌、日志上传与服务端 API
- [使用成本（¥10 / US$1 能用多久）](docs/usage-cost.md) — 托管模型与自带 API key 实测活跃时长
- [运行追踪](docs/run-traces.md) 与 [用量日志](docs/usage-log.md) — 排查运行过程与查看活动记录
- [更新日志](CHANGELOG.md) · [参与贡献](CONTRIBUTING.md) · [声明](NOTICE.md)

## 路线图

- [ ] macOS 应用：菜单栏、权限引导、设置，以及在应用自身签名下运行服务
- [ ] 控制 HUD：快捷键呼出的语音/文字命令栏、聆听状态、停止、中断改向与光标伴侣
- [x] 面向 HUD 的内置 agent 循环，支持可配置的本地、开放或流式模型
- [x] 单次请求多目标定位
- [x] 不依赖 ChatGPT 应用的 macOS 原生执行器（默认启用；Electron 应用仍在完善）

## 参与贡献

欢迎外部贡献，提交前请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)（英文）。

## 许可证

MIT，见 [LICENSE](LICENSE)。
