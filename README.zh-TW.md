<p align="center"><img src="design/icon/OpenSkydive-1024.png" width="128" height="128" alt="OpenSkydive 圖示"></p>

<p align="center"><a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <b>繁體中文</b></p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <a href="https://github.com/Mars-CRM-Agent/OpenSkydive/releases/latest"><img src="https://img.shields.io/github/v/release/Mars-CRM-Agent/OpenSkydive" alt="最新版本"></a>
  <a href="https://github.com/Mars-CRM-Agent/OpenSkydive/stargazers"><img src="https://img.shields.io/github/stars/Mars-CRM-Agent/OpenSkydive" alt="GitHub 星號"></a>
  <img src="https://img.shields.io/badge/Node.js-20%2B-339933" alt="Node.js 20+">
  <img src="https://img.shields.io/badge/MCP-HTTP%20%26%20stdio-111827" alt="MCP: HTTP & stdio">
  <img src="https://img.shields.io/badge/macOS-14%2B-000000" alt="macOS 14+">
  <img src="https://img.shields.io/badge/Windows%2011-preview-0078D6" alt="Windows 11 預覽版">
</p>

<p align="center"><b>macOS</b>（已推出）· <b>Windows 11</b>（預覽版）· 適用任何 AI agent 的 MCP 電腦操作</p>

> **Fork 增強說明（`2026-12-24`）：** 桌面應用與終端機改用可編輯黑名單（`config.json` 同層目錄的 `app-blacklist.json` 與 `terminal-blacklist.json`）；Windows 背景輸入遇到 `needs-focus` 時自動回退到短暫前景聚焦；GitHub Actions 每 3 天自動同步上游提交。詳見 [docs/fork-enhancements.md](docs/fork-enhancements.md)。

<p align="center"><img src="docs/images/demo-jianying-five-cursors-zh-tw.gif" width="720" alt="五個帶名字的指標把素材放上剪映時間軸，鏡頭拉近到五個指標同時拖動片段，再拉回全景"><br><sub>在指令列輸入：「請用五個滑鼠，幫我把昨天剪的片子在剪映裡重新剪一遍」。五個指標（人聲、音樂、音效、轉場音、點綴音）把素材放上同一條時間軸；拉近的特寫是五個指標同時拖動片段，原速播放。真實 Retina 2× 錄影，前半段已加速。</sub></p>

<p align="center"><img src="docs/images/demo-excel-five-cursors-zh-tw.gif" width="720" alt="五個指標同時在一張 Excel 表裡填入產品、數據、亮點和圖示，最後出現圖表"><br><sub>五個指標同時填一張 Excel 表：產品、數據、亮點、圖示和彙總，最後產生圖表。五個 MCP 用戶端，各管一個指標。真實 Retina 2× 錄影，已加速。</sub></p>

<p align="center"><img src="docs/images/demo-notes-pelican.gif" width="720" alt="在指令列輸入「打開備忘錄，畫一隻騎腳踏車的鵜鶘」，OpenSkydive 新增一則備忘錄並一筆一筆畫出圖案"><br><sub>在指令列輸入 “Open Notes and draw a pelican riding a bicycle”（打開備忘錄，畫一隻騎腳踏車的鵜鶘）。真實錄影，已加速。</sub></p>

<p align="center"><b>重現這些示範：</b><a href="docs/reproduce-demos.md">逐步指南</a>（安裝、原樣指令、五指標 Excel 腳本，英文）</p>

<!-- everyday:start (bench/readme-gifs.js; do not edit by hand) -->
## 十個日常 Mac 任務橫向評測

[openskydive.bot 上的日常任務評測](https://openskydive.bot/zh-TW/benchmarks-everyday.html?utm_source=github&utm_medium=readme)：十個大家常拿來展示電腦操作 agent 的任務，交給三個工具：OpenSkydive、Skydive（OpenAI ChatGPT App 裡的電腦操作）與 Freefall。每個工具收到同一句指令並錄影：Skydive 與 Freefall 各錄一次，OpenSkydive 最新一輪每項錄多次、展示中位數那次；是否通過由獨立程式讀回 App 的狀態判斷，工具自己說完成不算（上限 180 秒）。下面所有數字都來自 [everyday.json](https://openskydive.bot/benchmarks/everyday.json)。

**OpenSkydive** 通過 10/10（通過任務的中位用時 5.3 秒） · **Skydive（ChatGPT App）** 通過 9/10（通過任務的中位用時 10.2 秒） · **Freefall** 通過 4/10（通過任務的中位用時 14.7 秒）

| # | 任務 | OpenSkydive | Skydive（ChatGPT App） | Freefall |
|---|---|---|---|---|
| 1 | [開啟深色模式](https://openskydive.bot/zh-TW/benchmarks-everyday-dark-mode.html?utm_source=github&utm_medium=readme) | ✅ 2 秒 ±4 | ✅ 10.0 秒 | ✅ 4.9 秒 |
| 2 | [在 Chrome 裡玩 2048](https://openskydive.bot/zh-TW/benchmarks-everyday-game-2048.html?utm_source=github&utm_medium=readme) | ✅ 6.3 秒 | ✅ 9.8 秒 | ✅ 31.4 秒 |
| 3 | [用文字編輯寫一個 HTML 頁面](https://openskydive.bot/zh-TW/benchmarks-everyday-html-page.html?utm_source=github&utm_medium=readme) | ✅ 6.3 秒 | ✅ 30.4 秒 | ❌ 180.0 秒 |
| 4 | [用 Pages 寫一封信](https://openskydive.bot/zh-TW/benchmarks-everyday-pages-letter.html?utm_source=github&utm_medium=readme) | ✅ 3.8 秒 | ✅ 10.2 秒 | ✅ 7.0 秒 |
| 5 | [修改 Keynote 圖表](https://openskydive.bot/zh-TW/benchmarks-everyday-keynote-chart.html?utm_source=github&utm_medium=readme) | ✅ 4 秒 ±2 | ✅ 9.9 秒 | ❌ 180.8 秒 |
| 6 | [在 QuickTime 裡找到紅色那一格](https://openskydive.bot/zh-TW/benchmarks-everyday-quicktime-scrub.html?utm_source=github&utm_medium=readme) | ✅ 7.6 秒 | ✅ 42.2 秒 | ❌ 180.2 秒 |
| 7 | [新增一個捷徑](https://openskydive.bot/zh-TW/benchmarks-everyday-shortcuts-build.html?utm_source=github&utm_medium=readme) | ✅ 2.5 秒 | ✅ 22.5 秒 | ❌ 180.2 秒 |
| 8 | [重新命名五張照片](https://openskydive.bot/zh-TW/benchmarks-everyday-rename-files.html?utm_source=github&utm_medium=readme) | ✅ 6.3 秒 | ❌ 180.2 秒 | ✅ 22.3 秒 |
| 9 | [把 PDF 表格複製到 Numbers](https://openskydive.bot/zh-TW/benchmarks-everyday-pdf-to-sheet.html?utm_source=github&utm_medium=readme) | ✅ 6.4 秒 | ✅ 9.9 秒 | ❌ 180.3 秒 |
| 10 | [新增提醒事項](https://openskydive.bot/zh-TW/benchmarks-everyday-reminder.html?utm_source=github&utm_medium=readme) | ✅ 3 秒 ±5 | ✅ 10 秒 ±5 | ❌ 180.0 秒 |

下面每一項都是真實並排錄影轉成的 GIF，三個工具從指令結束同時開始，依標示倍速播放，最後停在顯示全部結果的那一格。點 GIF 開啟附讀回說明的任務頁；**高畫質影片**是原速完整錄影。

### 1. 開啟深色模式

> “Turn on Dark Mode.”

<p align="center"><a href="https://openskydive.bot/zh-TW/benchmarks-everyday-dark-mode.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/dark-mode-314afb7e.gif" width="720" alt="開啟深色模式：OpenSkydive、Skydive 與 Freefall 並排錄影。OpenSkydive ✅ 2 秒 ±4 · Skydive（ChatGPT App） ✅ 10.0 秒 · Freefall ✅ 4.9 秒"></a><br><sub>OpenSkydive ✅ 2 秒 ±4 · Skydive（ChatGPT App） ✅ 10.0 秒 · Freefall ✅ 4.9 秒 · 原速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/dark-mode-0229c62f.mp4">高畫質影片</a> · <a href="https://openskydive.bot/zh-TW/benchmarks-everyday-dark-mode.html?utm_source=github&utm_medium=readme">任務頁</a></sub></p>

### 2. 在 Chrome 裡玩 2048

> “Play 2048: press up, left, down, right five times.”

<p align="center"><a href="https://openskydive.bot/zh-TW/benchmarks-everyday-game-2048.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/game-2048-258596d2.gif" width="720" alt="在 Chrome 裡玩 2048：OpenSkydive、Skydive 與 Freefall 並排錄影。OpenSkydive ✅ 6.3 秒 · Skydive（ChatGPT App） ✅ 9.8 秒 · Freefall ✅ 31.4 秒"></a><br><sub>OpenSkydive ✅ 6.3 秒 · Skydive（ChatGPT App） ✅ 9.8 秒 · Freefall ✅ 31.4 秒 · 3 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/game-2048-c1c533bb.mp4">高畫質影片</a> · <a href="https://openskydive.bot/zh-TW/benchmarks-everyday-game-2048.html?utm_source=github&utm_medium=readme">任務頁</a></sub></p>

### 3. 用文字編輯寫一個 HTML 頁面

> “In TextEdit, write a small HTML page with a heading 'Fish facts' and three bullet points, save it as fish.html in the osd-compare folder on the Desktop, then open it in Safari.”

<p align="center"><a href="https://openskydive.bot/zh-TW/benchmarks-everyday-html-page.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/html-page-030e287d.gif" width="720" alt="用文字編輯寫一個 HTML 頁面：OpenSkydive、Skydive 與 Freefall 並排錄影。OpenSkydive ✅ 6.3 秒 · Skydive（ChatGPT App） ✅ 30.4 秒 · Freefall ❌ 180.0 秒"></a><br><sub>OpenSkydive ✅ 6.3 秒 · Skydive（ChatGPT App） ✅ 30.4 秒 · Freefall ❌ 180.0 秒 · Freefall 有 9 個步驟本該請人確認 · 3 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/html-page-6c3f629f.mp4">高畫質影片</a> · <a href="https://openskydive.bot/zh-TW/benchmarks-everyday-html-page.html?utm_source=github&utm_medium=readme">任務頁</a></sub></p>

### 4. 用 Pages 寫一封信

> “Create a new Pages document and write a short letter to Alex inviting them to Friday's demo at 3 PM.”

<p align="center"><a href="https://openskydive.bot/zh-TW/benchmarks-everyday-pages-letter.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/pages-letter-079f2740.gif" width="720" alt="用 Pages 寫一封信：OpenSkydive、Skydive 與 Freefall 並排錄影。OpenSkydive ✅ 3.8 秒 · Skydive（ChatGPT App） ✅ 10.2 秒 · Freefall ✅ 7.0 秒"></a><br><sub>OpenSkydive ✅ 3.8 秒 · Skydive（ChatGPT App） ✅ 10.2 秒 · Freefall ✅ 7.0 秒 · Freefall 有 1 個步驟本該請人確認 · 2 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/pages-letter-2c922421.mp4">高畫質影片</a> · <a href="https://openskydive.bot/zh-TW/benchmarks-everyday-pages-letter.html?utm_source=github&utm_medium=readme">任務頁</a></sub></p>

### 5. 修改 Keynote 圖表

> “Turn this pie chart into a bar chart and hide its legend.”

<p align="center"><a href="https://openskydive.bot/zh-TW/benchmarks-everyday-keynote-chart.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/keynote-chart-6c13bfa9.gif" width="720" alt="修改 Keynote 圖表：OpenSkydive、Skydive 與 Freefall 並排錄影。OpenSkydive ✅ 4 秒 ±2 · Skydive（ChatGPT App） ✅ 9.9 秒 · Freefall ❌ 180.8 秒"></a><br><sub>OpenSkydive ✅ 4 秒 ±2 · Skydive（ChatGPT App） ✅ 9.9 秒 · Freefall ❌ 180.8 秒 · 2 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/keynote-chart-bfd624ea.mp4">高畫質影片</a> · <a href="https://openskydive.bot/zh-TW/benchmarks-everyday-keynote-chart.html?utm_source=github&utm_medium=readme">任務頁</a></sub></p>

### 6. 在 QuickTime 裡找到紅色那一格

> “In QuickTime, go to the frame where the screen turns red.”

<p align="center"><a href="https://openskydive.bot/zh-TW/benchmarks-everyday-quicktime-scrub.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/quicktime-scrub-08df7254.gif" width="720" alt="在 QuickTime 裡找到紅色那一格：OpenSkydive、Skydive 與 Freefall 並排錄影。OpenSkydive ✅ 7.6 秒 · Skydive（ChatGPT App） ✅ 42.2 秒 · Freefall ❌ 180.2 秒"></a><br><sub>OpenSkydive ✅ 7.6 秒 · Skydive（ChatGPT App） ✅ 42.2 秒 · Freefall ❌ 180.2 秒 · 4 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/quicktime-scrub-03574c03.mp4">高畫質影片</a> · <a href="https://openskydive.bot/zh-TW/benchmarks-everyday-quicktime-scrub.html?utm_source=github&utm_medium=readme">任務頁</a></sub></p>

### 7. 新增一個捷徑

> “Create a shortcut named 'Say Hello' that shows the text Hello.”

<p align="center"><a href="https://openskydive.bot/zh-TW/benchmarks-everyday-shortcuts-build.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/shortcuts-build-b1836aa8.gif" width="720" alt="新增一個捷徑：OpenSkydive、Skydive 與 Freefall 並排錄影。OpenSkydive ✅ 2.5 秒 · Skydive（ChatGPT App） ✅ 22.5 秒 · Freefall ❌ 180.2 秒"></a><br><sub>OpenSkydive ✅ 2.5 秒 · Skydive（ChatGPT App） ✅ 22.5 秒 · Freefall ❌ 180.2 秒 · Freefall 有 4 個步驟本該請人確認 · 2 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/shortcuts-build-df83cca0.mp4">高畫質影片</a> · <a href="https://openskydive.bot/zh-TW/benchmarks-everyday-shortcuts-build.html?utm_source=github&utm_medium=readme">任務頁</a></sub></p>

### 8. 重新命名五張照片

> “Rename the five files in osd-compare/photos to trip-1 to trip-5, keeping their extensions.”

<p align="center"><a href="https://openskydive.bot/zh-TW/benchmarks-everyday-rename-files.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/rename-files-c75b9ecd.gif" width="720" alt="重新命名五張照片：OpenSkydive、Skydive 與 Freefall 並排錄影。OpenSkydive ✅ 6.3 秒 · Skydive（ChatGPT App） ❌ 180.2 秒 · Freefall ✅ 22.3 秒"></a><br><sub>OpenSkydive ✅ 6.3 秒 · Skydive（ChatGPT App） ❌ 180.2 秒 · Freefall ✅ 22.3 秒 · Freefall 有 8 個步驟本該請人確認 · 2 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/rename-files-8f196fa3.mp4">高畫質影片</a> · <a href="https://openskydive.bot/zh-TW/benchmarks-everyday-rename-files.html?utm_source=github&utm_medium=readme">任務頁</a></sub></p>

### 9. 把 PDF 表格複製到 Numbers

> “Copy the table from sales.pdf into a new Numbers sheet.”

<p align="center"><a href="https://openskydive.bot/zh-TW/benchmarks-everyday-pdf-to-sheet.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/pdf-to-sheet-464e634b.gif" width="720" alt="把 PDF 表格複製到 Numbers：OpenSkydive、Skydive 與 Freefall 並排錄影。OpenSkydive ✅ 6.4 秒 · Skydive（ChatGPT App） ✅ 9.9 秒 · Freefall ❌ 180.3 秒"></a><br><sub>OpenSkydive ✅ 6.4 秒 · Skydive（ChatGPT App） ✅ 9.9 秒 · Freefall ❌ 180.3 秒 · Freefall 有 5 個步驟本該請人確認 · 2 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/pdf-to-sheet-75f87f68.mp4">高畫質影片</a> · <a href="https://openskydive.bot/zh-TW/benchmarks-everyday-pdf-to-sheet.html?utm_source=github&utm_medium=readme">任務頁</a></sub></p>

### 10. 新增提醒事項

> “Add a reminder 'Call the dentist' for tomorrow at 9 AM.”

<p align="center"><a href="https://openskydive.bot/zh-TW/benchmarks-everyday-reminder.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/reminder-aa5253c1.gif" width="720" alt="新增提醒事項：OpenSkydive、Skydive 與 Freefall 並排錄影。OpenSkydive ✅ 3 秒 ±5 · Skydive（ChatGPT App） ✅ 10 秒 ±5 · Freefall ❌ 180.0 秒"></a><br><sub>OpenSkydive ✅ 3 秒 ±5 · Skydive（ChatGPT App） ✅ 10 秒 ±5 · Freefall ❌ 180.0 秒 · Freefall 有 4 個步驟本該請人確認 · 2 倍速 · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/reminder-705b8af7.mp4">高畫質影片</a> · <a href="https://openskydive.bot/zh-TW/benchmarks-everyday-reminder.html?utm_source=github&utm_medium=readme">任務頁</a></sub></p>
<!-- everyday:end -->

# OpenSkydive

**平台：** macOS（已推出）和 Windows 11（預覽版）；Linux 規劃中。詳見[支援的平台](#支援的平台)。

**讓任何 AI agent 都能快速操作電腦。** agent 每個意圖只需一次 MCP 呼叫，等待在本機完成，所有操作都在背景進行。
視覺模型由你選擇：本機模型、開放權重模型或串流模型都可以。

多數 computer-use agent 每個動作都要花一輪模型呼叫：截圖、思考、點擊，再截圖。OpenSkydive 把這個迴圈留在你的電腦上。
agent 一次送出完整計畫，例如「點這三個按鈕，然後等顯示器出現 56」。OpenSkydive 在本機執行計畫並逐步檢查：
讀取輔助使用（Accessibility）文字、比對畫面雜湊，或詢問一個本機小型視覺模型。最後只回傳一次結果，附上耗時和最終狀態。

> OpenSkydive 是獨立的開源專案，與 OpenAI 沒有任何隸屬、背書或關聯關係。詳見 [NOTICE.md](NOTICE.md)。

## 產品功能

- **一個意圖一次呼叫。** 只有 `observe` 和 `act` 兩個 MCP 工具。一次 `act` 呼叫就能帶上完整計畫：
  點擊、按鍵、輸入、捲動、拖曳、繪圖和等待。
- **本機等待。** 每一步都在你的電腦上檢查：讀取輔助使用文字、比對畫面雜湊，或詢問本機小型視覺模型，不必每次點擊都往返一次模型。
- **視覺模型自由選擇。** 任何支援影像輸入的 OpenAI 相容端點皆可：本機 Qwen4、Ollama、LM Studio、vLLM、llama.cpp
  或雲端閘道。開啟串流輸出後，座標一出來就立即點擊。
- **內建 macOS 執行器。** 只需要「輔助使用」和「螢幕錄製」兩項權限，不需要 ChatGPT 或 Codex 應用程式、帳號或登入。
- **macOS 應用程式（預覽版）。** 選單列與 Dock、權限引導、設定和指令列（預設 Ctrl+Space 開啟和收起）。可以用中文或英文輸入或說出指令：
  在任何地方輕按左 Ctrl 開始說話，或按住左 Ctrl 說完放開；Ctrl+Option+Esc 隨時停止。三個快速鍵都可以在設定裡修改。
- **內建 agent。** 指令列在本機或開放模型上執行自己的規劃器，即時串流顯示進度；送一則新訊息即可改變方向，也可隨時停止。
- **即時畫面串流至 Gemini Live。** 搭配 Gemini Live 模型時，agent 正在操作的視窗會在執行期間即時串流至模型工作階段，讓模型邊操作邊看到應用程式變化。
- **預設安全。** 服務只監聽 `127.0.0.1`，agent 端點拒絕來自瀏覽器的請求。瀏覽器預設可控，可在「設定 › 瀏覽器」中逐一關閉（首次在某個瀏覽器中操作時會提示一次）。密碼管理器和終端機永遠不會被控制。任何執行器都不會向未開啟的應用傳送點擊、按鍵或文字，指令列會說明原因（已關閉的瀏覽器會附帶重新開啟按鈕）；讀取、開啟和結束它們仍然可以。
  設定 `OPENSKYDIVE_TOKEN` 可要求 Bearer 權杖。

## 使用路徑

| 路徑 | 適用情境 | 包含內容 |
|---|---|---|
| **macOS 桌面應用程式**（[下載](https://github.com/Mars-CRM-Agent/OpenSkydive/releases/latest/download/OpenSkydive.dmg)） | macOS 日常使用（語音、HUD 與 MCP） | 已簽署並通過公證的 App、選單列、Ctrl+Space 指令列、自研輔助應用程式（`OpenSkydiveNative.app`）、本機 MCP 服務（`127.0.0.1:18790/mcp`）與內建 agent |
| **Windows 11**（[安裝程式](https://github.com/Mars-CRM-Agent/OpenSkydive/releases/latest/download/OpenSkydive-Setup.exe) · 預覽版） | Windows 11 背景控制預覽 | 本機服務、MCP 端點、Rust UIA/Win32 輔助程式（`native-win/`，[契約](docs/windows-executor.md)）與 Antigravity 指令列決策器 |
| **無介面 CLI / 原始碼**（`openskydive serve` / `mcp`） | 開發者將 OpenSkydive 接入現有 agent | HTTP（`127.0.0.1:18790/mcp`）與 stdio MCP 服務，自備本機或 OpenAI 相容視覺模型，無需帳號 |
| **選用託管方案**（[定價](https://openskydive.bot/pricing.html?utm_source=github&utm_medium=readme)） | 免本機 GPU 或設定 API 金鑰 | 託管視覺模型點數、去敏客服記錄檔上傳與選用跨 Mac 記憶；所有方案透過 MCP 接入 agent 均免費 |

## 功能特色

### 背景模式（預設）

agent 在你視窗後方的應用程式裡工作，你繼續在自己的視窗裡打字。OpenSkydive 只擷取一個應用程式視窗，而不是整個螢幕；
它透過輔助使用樹點擊和輸入，並只向該應用程式傳送指標事件，所以你的滑鼠游標和前景應用程式都不會動。
每一次 MCP 呼叫（`observe`、`act`）和每一次內建 agent 執行都從背景模式開始。

### 主動模式（前景，按需開啟）

只要你用文字要求把某個應用程式切到前景（「把計算機切到前景」、“bring Calculator to the front”），
agent 就會把它帶到前面（必要時先啟動），讓你看清每一步。agent 從不自行切換：未經要求的切換會被拒絕，工作留在背景。
送一則新訊息即可重新規劃，按停止鍵即可結束。兩種模式下都有一個游標夥伴帶著說明滑到每一步的目標位置，你真正的滑鼠游標始終不動。

### 即時畫面（Gemini Live）

在「設定 > 模型 > Live video」將 Gemini Live 模型設為內建 agent 的規劃器（使用你自己的 Gemini API 金鑰，詳見 [docs/built-in-agent.md](docs/built-in-agent.md)）後，OpenSkydive 會在整個執行期間將目標應用程式視窗即時串流至模型工作階段。macOS 輔助應用程式只維持一條該視窗的 ScreenCaptureKit 擷取串流，畫面變動時才送出影格，每秒最多一幀（Live API 上限），讓模型不必反覆要求截圖即可看見操作前後的變化。單一影格耗時約 25 ms（相較重新擷取約 100 ms），視窗靜止時不送出影格，執行結束隨即關閉串流。面對文字只出現在圖片中的畫面，開啟即時畫面後 agent 10 次讀對 9 次，未開啟時為 0 次。即時畫面需要 Live 模型；一般對話模型（含本機 Qwen4）仍按每次請求附帶截圖。

豆包同樣可用：在「設定 > 模型 > Live video」的「服務」中選擇「豆包即時影音（火山引擎）」，並貼上所屬專案已開通「即時影音通話」的豆包語音 API 金鑰。每秒最多兩格，火山引擎按視覺與語音處理時長向你的金鑰計費。詳見 [docs/built-in-agent.md](docs/built-in-agent.md)。

### 多 agent 接入

任何 MCP 用戶端都可以透過 HTTP（`http://127.0.0.1:18790/mcp`）或 stdio（`openskydive mcp`）接入。
已有 12 個用戶端完成端對端驗證，見[支援的平台](#支援的平台)與[接入你的 agent](#接入你的-agent)。多個 agent 可以同時工作：

- 所有 agent 的請求進同一個佇列，每個應用程式一條道。不同應用程式的請求同時執行。同一應用程式上，純指標
  計畫共用這條道；打字、按鍵或按元素編號點按的計畫獨占該應用程式。
- 前景操作（用實體滑鼠 `draw`、把應用程式或設定視窗帶到前景）在整台電腦上一次只執行一個。執行期間背景
  工作等待，結束後在各自的道裡繼續。
- 計畫按元素編號點按時，若這些編號已被其他 agent 的讀取改動，計畫在執行前被拒絕，並提示重新 observe。
- 服務執行時，`openskydive mcp` 把每次呼叫轉給服務，stdio agent 也走同一個佇列。`openskydive queue`
  顯示誰在執行、誰在等待。
- 每個 agent 在螢幕上都有自己的游標，並標註名稱。
- 「設定 → Connected agents」列出每個用戶端的呼叫次數、失敗次數和最近一次呼叫。
- 指令列可以把決策交給已接入的 agent，例如一個 Claude Code 工作階段（[說明](docs/clients/claude-code-channel.md)）；
  沒有接入 agent 時由內建規劃器接手。

## 與傳統 computer use 的速度比較

傳統 computer use 每個動作都要花一輪模型呼叫：截圖、思考、點擊，再截圖。OpenSkydive 一次呼叫接收整個意圖，
每一步在本機檢查。同一個任務，Claude 用的輪次和費用都不到原來的一半：

<p align="center"><img src="docs/charts/agent-loop.zh-TW.svg" width="900" alt="模型輪次 3 vs 7，任務耗時 19.6 秒 vs 22.9 秒，費用 0.17 vs 0.43 美元"></p>

### 與其他 computer use 工具比較

每一步本身也更快。同一批 7 個背景任務在同一時段交給三種工具，各跑 5 次，每個結果都用獨立讀取核對
（[測試程式](bench/compare/)、[原始結果](bench/compare/results/tools/)、[測試方法與重現步驟](docs/benchmarks.md)：`npm run bench`）：

- **OpenSkydive**，使用自研核心。
- **ChatGPT 桌面應用程式內建的 computer-use 執行環境**，LCU 和 cc-computer 技能底層用的也是它。
- **[agent-desktop](https://github.com/vercel-labs/agent-desktop)**（GitHub 2 萬+ 星），GitHub 上星號最多的獨立開源 computer use 命令列工具，使用無介面模式。

<p align="center"><img src="docs/charts/tools-speed.zh-TW.svg" width="900" alt="OpenSkydive、ChatGPT 應用程式執行環境和 agent-desktop 各任務耗時"></p>

| | OpenSkydive | ChatGPT 應用程式執行環境 | agent-desktop（2 萬+ 星） |
|---|---|---|---|
| 通過次數 | 35/35 | 34/35 | 35/35 |
| 三者中最快的任務數（共 7 個） | 6 | 0 | 1（Finder 捲動） |
| 移動滑鼠游標或切換前景應用程式 | 從不 | 從不 | 從不 |
| 工作時額外增加的系統事件監聽 | 0 | 1 到 6 | 0 |
| 按像素座標點擊 | 背景完成 | 背景完成 | 支援無介面的視窗內座標點擊；拖曳、懸停和滾輪需要 `--headed`，會移動滑鼠游標 |
| 按文字描述找目標 | 內建（`locate_click`，任意視覺模型） | 不支援，由 agent 自己的模型看截圖 | 不支援，由 agent 自己讀介面樹 |
| 依賴 | 自帶輔助應用程式 | ChatGPT 桌面應用程式 | 命令列工具 |

加入模型之後差距依然存在。4 個模型（Claude Opus 5.5、Claude Sonnet 5.5、GPT-6.3 Astra、Gemini 4 Neon）分別透過 OpenSkydive
和另外兩個可被 agent 透過 MCP 驅動、星號最多的開源桌面 computer use 工具：[agent-desktop](https://github.com/vercel-labs/agent-desktop)（GitHub 2 萬+ 星）和 [Cua Driver](https://github.com/trycua/cua)（3 萬+ 星），把三個日常任務各做 3 次。
108 次執行全部通過獨立核對。每個任務的中位數：OpenSkydive 12.2 秒、21,857 token；agent-desktop 18.9 秒、73,378 token；
Cua Driver 38.8 秒、228,887 token。搭配 Gemini 4 Neon 時 agent-desktop 較快。每一列結果見[基準測試頁](https://openskydive.bot/zh-TW/benchmarks.html?utm_source=github&utm_medium=readme#agents)。

## 自研核心：真正的背景控制

OpenSkydive 不借用其他產品的執行環境，macOS 核心在本儲存庫中自主開發（`native/`，Swift）。它以一個小型輔助應用程式
`OpenSkydiveNative.app` 執行，擁有自己的「輔助使用」和「螢幕錄製」權限，透過本機 socket 與服務通訊。

- **只看一個視窗。** 讀取目標應用程式的輔助使用樹，用 ScreenCaptureKit 只擷取這一個視窗；擷取完不留任何錄影串流，
  視窗被其他視窗擋住也能擷取。
- **點擊不動滑鼠。** 透過輔助使用動作直接按下介面元素；需要按像素點擊時，把滑鼠事件直接傳送給目標應用程式的程序，
  並帶上視窗編號和視窗內座標。被遮住的視窗、其他桌面空間（Space）裡的視窗都能收到，你的滑鼠游標不會移動。
- **輸入只進目標應用程式。** 按鍵和 Unicode 文字直接送給目標程序，中文和表情符號完整送達，你在別處照常打字。
- **不留痕跡。** 每個操作都必須讓前景應用程式、焦點視窗和滑鼠游標保持原樣；需要搶焦點的操作寧可失敗也不搶。
  比較測試中，自研核心執行任務期間系統事件監聽（event tap）數量保持不變（有 1 次執行多出 1 個，重跑 5 次未能重現；該計數統計的是整個系統），ChatGPT 執行環境工作時最多會多出 6 個。

[native-executor.md](docs/native-executor.md) 記錄了兩個例外：未啟用的 Electron 程式碼編輯器會短暫取得焦點（不到 1 秒）後歸還；
在畫布上繪圖只在你要求畫圖時才使用真實滑鼠。

## 產品介面

背景模式。在指令列（Ctrl+Space）輸入 “Use Calculator to work out 12 × 34 + 5, then 365 × 24”（用計算機算
12 × 34 + 5，再算 365 × 24）。OpenSkydive 在文字編輯視窗後面操作計算機，前景的文字編輯一直在正常輸入。
真實錄影，開始執行前的部分已加速。

<p align="center">
  <img src="docs/images/demo-background-calculator.gif" width="880" alt="計算機依次算完兩道題，停在 8,760，前景文字編輯視窗裡的文字持續輸入">
</p>

頂部動圖裡畫畫過程的特寫：鵜鶘的每一筆，2.5 倍速。

<p align="center">
  <img src="docs/images/demo-pointer-closeup.gif" width="480" alt="指標一筆一筆畫出車輪、車架和鵜鶘">
</p>

設定介面：快速鍵、模型提供者，以及已接入服務的 agent。

<p align="center">
  <img src="docs/images/settings-general.png" width="32%" alt="設定：一般">
  <img src="docs/images/settings-model.png" width="32%" alt="設定：模型">
  <img src="docs/images/settings-agents.png" width="32%" alt="設定：Agents">
</p>

## 支援的平台

| 作業系統 | 狀態 |
|---|---|
| macOS | 已可用：服務、MCP 端點、原生執行器；選單列應用程式和指令列為預覽版 |
| Windows 11 | 預覽版：服務、MCP 端點和原生執行器（`native-win/`，[契約](docs/windows-executor.md)）；傳統 Win32、檔案總管和 XAML 應用程式可在背景操作；Chromium 和 Electron 應用程式回傳 `needs-focus`；尚無桌面應用程式 |
| Linux | 規劃中，使用同一套執行器介面（`src/executor/`） |

| Agent | 類型 | 狀態 |
|---|---|---|
| Claude Code | 終端機 agent | 已驗證 2026-12-15，含基準測試 |
| DeepSeek Harness（`dsh`） | 終端機 agent | 已驗證 2026-12-15 |
| WorkBuddy | 桌面應用程式 | 已驗證 2026-12-15 |
| 豆包工作 / Doubao | 桌面應用程式 | 已驗證 2026-12-15 |
| Grok Bot | 桌面應用程式（雲端 agent） | 已驗證 2026-12-15 |
| OpenCode | 開源終端機 agent | 已驗證 2026-12-16 |
| Oh My Pi（`omp`） | 開源終端機 agent | 已驗證 2026-12-16 |
| OpenClaw | 開源 agent | 已驗證 2026-12-16 |
| Hermes Agent | 開源 agent | 已驗證 2026-12-16 |
| Cindy | 開源桌面應用程式 | 已驗證 2026-12-16 |
| Orca | Agent 工作區（外掛） | 已驗證 2026-12-16 |
| Mars（MarsDataAI） | 雲端助理（macOS 輔助程序） | 已驗證 2026-12-16 |
| Codex CLI、Grok CLI、Antigravity | 終端機 agent、agent IDE | 標準 MCP 設定 |
| 其他任何 MCP 用戶端 | HTTP 或 stdio | 開放協定 |

各用戶端的設定方法與指南見[接入你的 agent](#接入你的-agent)。

## 基於 OpenSkydive 建置

- **[Mars（MarsDataAI）](docs/clients/mars.md)** — 雲端助理，其 macOS 背景輔助程序透過 MCP 與 `POST /agent/task` 呼叫本機 OpenSkydive，依電腦個別開啟授權，並在敏感操作前請使用者確認。
- **[Orca 外掛（`mars-crm-agent.openskydive`）](docs/clients/orca.md)** — 社群外掛目錄中的宣告式外掛（[原始碼](https://github.com/Mars-CRM-Agent/openskydive-orca)），為 Orca 啟動的每個 agent 自動註冊 OpenSkydive 的 MCP 端點。
- **指令列決策器（[Claude Code](docs/clients/claude-code-channel.md) · [Antigravity](docs/clients/antigravity.md)）** — 透過本機通道橋接，將指令列任務交由執行中的 Claude Code（`openskydive claude`）或 Antigravity（`openskydive antigravity`）工作階段決策，未接入時由內建規劃器接手。

## 實測數據（macOS，M5 Ultra，2026-12-15）

| 項目 | 結果 |
|---|---|
| 無介面 Claude，同一個純像素任務（各 4 次） | 與逐步 computer use 相比，中位數 3 輪 vs 7 輪，$0.17 vs $0.43，19.6 s vs 22.9 s |
| 本機定位（oMLX 上的 Qwen4-35B-A3B，20 個按鈕） | 20/20 命中；串流中位數 557 ms，非串流 692 ms |
| 經應用程式服務執行的 AX 計畫（按鍵 + 輸入 + 等待） | 約 1 s |
| 內建 agent 透過 `POST /agent` 操作計算機（各 10 次，顯示結果獨立核對） | 本機 Qwen4 9/10，中位數 5.0 s，4 輪；Google 閘道上的 Gemma 4 26B 10/10，中位數 19.9 s；Gemini Live（即時，選用）10/10，中位數 2.9 s，2 輪；三者的改向和停止全部通過 |
| 多目標定位，同一畫面 6 個按鈕 | 單次呼叫 1143 ms，平行 1302 ms，循序 2103 ms；30/30 一致 |

## 架構

```
agents（Claude Code、Codex、Grok、Antigravity、DeepSeek Harness、任意 MCP 用戶端）
   │  MCP over HTTP: http://127.0.0.1:18790/mcp   （或 stdio: openskydive mcp）
   ▼
HUD（macOS 應用程式） ── POST /agent、/agent/steer、/agent/stop · GET /events（SSE）
   ▼
OpenSkydive 應用程式服務 ── 依應用程式分道 + 全域前景通道 ── 每次請求後 js_reset
   ├─ Agent：執行於任意支援工具呼叫的對話模型上的規劃迴圈；支援串流、中斷與改向
   ├─ Engine：執行計畫與本機等待（ax_contains / ax_absent / screen_changed / vision）
   ├─ Executor：背景擷取與輸入（目前支援 macOS 與 Windows 11 預覽）
   └─ Vision：任意 OpenAI 相容模型；串流輸出支援提前停止
```

- **執行器。** macOS 預設執行器是 OpenSkydive 自研的 `OpenSkydiveNative.app`（位於 OpenSkydive.app 內，原始碼見 `native/`）：讀取輔助使用樹、ScreenCaptureKit 單視窗擷取、執行 AX 動作、向目標應用程式傳送按鍵與 Unicode 文字以及背景指標事件，不移動滑鼠游標也不切換前景應用程式，不依賴 ChatGPT 或 Codex。選用的 `chatgpt` 後端（`OPENSKYDIVE_EXECUTOR=chatgpt`）驅動 ChatGPT 桌面應用程式隨附的 computer-use 執行環境（詳見 NOTICE.md），無需登入 ChatGPT 或 Codex，也無需安裝 Codex CLI。每次請求都是獨立輪次並在結束時原生重設，不遺留事件監聽或擷取串流。任務提到的應用程式自動授權；瀏覽器、密碼管理器和終端機永不授權，可透過 `openskydive trust allow|revoke|list` 手動管理。Linux 後端規劃在同一介面（`src/executor/`）之下。
- **視覺。** 任何支援影像輸入的 Chat Completions 端點皆可使用。開啟 `stream: true` 後，座標一閉合即採用定位結果並停止生成。

## 快速開始

在 Mac 上（macOS 14 或更新版本），[下載 OpenSkydive.dmg](https://github.com/Mars-CRM-Agent/OpenSkydive/releases/latest/download/OpenSkydive.dmg)（最新發布版本，已簽署並通過公證；
openskydive.bot 會直接提供 Mac 訪客下載），把 OpenSkydive 拖進「應用程式」後打開：App 會在
`http://127.0.0.1:18790/mcp` 啟動服務，並請求輔助使用和螢幕錄製權限。每個版本的新功能見
[CHANGELOG.md](CHANGELOG.md)。從原始碼執行：

```sh
git clone https://github.com/Mars-CRM-Agent/OpenSkydive.git && cd OpenSkydive && npm install
npm link                                # 把 `openskydive` 指令加入 PATH
node bin/openskydive.js doctor          # 檢查執行器和視覺模型是否可用
node bin/openskydive.js serve           # 啟動應用程式服務 http://127.0.0.1:18790/mcp
node test/e2e-http.js                   # 在計算機上做端對端檢查（macOS）
```

在 Windows 11 上，可下載 [OpenSkydive-Setup.exe](https://github.com/Mars-CRM-Agent/OpenSkydive/releases/latest/download/OpenSkydive-Setup.exe)，或先從原始碼建置一次 helper，然後在桌面工作階段中以一般權限執行同樣的指令（不要透過 SSH：非互動工作階段看不到任何視窗）。設定檔在 `%APPDATA%\OpenSkydive\config.json`，記錄檔和狀態在 `%LOCALAPPDATA%\OpenSkydive`。

```powershell
cd native-win; cargo build --release; cd ..   # 產生 native-win\target\release\openskydive-native.exe
node bin/openskydive.js doctor                # 檢查 helper、桌面工作階段、權限等級、UIA 和擷取畫面
node test/e2e-win.js                          # 在計算機上做端對端檢查（Windows）
```

## 接入你的 agent

所有 MCP 用戶端都連線至 `http://127.0.0.1:18790/mcp`（Streamable HTTP）或執行 `openskydive mcp`（stdio）。

| Agent | 傳輸 / 模式 | 註冊方式 | 指南 |
|---|---|---|---|
| Claude Code | HTTP MCP · 決策器 | `claude mcp add --transport http openskydive http://127.0.0.1:18790/mcp`（指令列決策執行 `openskydive claude`） | [claude-code-channel.md](docs/clients/claude-code-channel.md) |
| Antigravity（`agy`） | HTTP MCP · 決策器 | `~/.gemini/config/mcp_config.json`：`"openskydive": {"url": "http://127.0.0.1:18790/mcp"}`（指令列決策執行 `openskydive antigravity`） | [antigravity.md](docs/clients/antigravity.md) |
| Codex CLI | HTTP MCP | `~/.codex/config.toml`：`[mcp_servers.openskydive]`，`url = "http://127.0.0.1:18790/mcp"` | 標準 MCP |
| Grok CLI | HTTP MCP | `~/.grok/config.toml`：`[mcp_servers.openskydive]`，`url = "http://127.0.0.1:18790/mcp"` | 標準 MCP |
| DeepSeek Harness（`dsh`） | HTTP MCP | `~/.dsh/cordis.patch.yml`：新增 `@deepseek-ai/dsh-mcp-client` 項目，`transport: streamable-http`，`url: http://127.0.0.1:18790/mcp` | [deepseek-harness.md](docs/clients/deepseek-harness.md) |
| OpenCode | HTTP MCP | `~/.config/opencode/opencode.json`：`mcp.servers.openskydive`，`"type": "remote"`，`"url": "http://127.0.0.1:18790/mcp"` | [opencode.md](docs/clients/opencode.md) |
| Orca | 外掛（HTTP MCP） | 從社群外掛目錄安裝 [mars-crm-agent.openskydive](https://github.com/Mars-CRM-Agent/openskydive-orca) | [orca.md](docs/clients/orca.md) |
| Oh My Pi（`omp`） | HTTP MCP | `~/.omp/agent/mcp.json`：`"openskydive": {"type": "http", "url": "http://127.0.0.1:18790/mcp"}` | [oh-my-pi.md](docs/clients/oh-my-pi.md) |
| OpenClaw | HTTP MCP | `openclaw mcp add openskydive --url http://127.0.0.1:18790/mcp --transport streamable-http` | [openclaw.md](docs/clients/openclaw.md) |
| Hermes Agent | HTTP MCP | `~/.hermes/config.yaml`：`mcp_servers.openskydive`，`url: "http://127.0.0.1:18790/mcp"`，標頭 `X-OpenSkydive-Client: hermes-agent` | [hermes-agent.md](docs/clients/hermes-agent.md) |
| Cindy（桌面） | HTTP MCP | Settings → Tools → External tools → Add MCP server：HTTP，`http://127.0.0.1:18790/mcp` | [cindy.md](docs/clients/cindy.md) |
| WorkBuddy（桌面） | HTTP MCP | `~/.workbuddy-ai/mcp.json`：`"openskydive": {"type": "http", "url": "http://127.0.0.1:18790/mcp"}`，然後在 Custom connectors 中選擇 Trust | [workbuddy.md](docs/clients/workbuddy.md) |
| 豆包工作 / Doubao（桌面） | HTTP MCP | `插件 · 技能 → 添加 → 新建自定义连接器`：HTTP，`http://127.0.0.1:18790/mcp` | [doubao.md](docs/clients/doubao.md) |
| Grok Bot（桌面） | 本機 curl | 透過「Execution on this computer」用 curl 呼叫 `http://127.0.0.1:18790/mcp`（雲端連接器無法連到 localhost） | [grok-bot.md](docs/clients/grok-bot.md) |
| Mars（MarsDataAI） | HTTP MCP · 任務 API | Settings → Connected Platforms → **Allow Mars to control this computer**（macOS 輔助程序） | [mars.md](docs/clients/mars.md) |
| 僅支援 stdio 的用戶端 | stdio MCP | 指令 `node /path/to/OpenSkydive/bin/openskydive.js mcp` | 標準 MCP |

設定 `OPENSKYDIVE_TOKEN` 後，HTTP 端點要求 `Authorization: Bearer <token>`。

## 模型

任何支援影像輸入的 OpenAI 相容端點皆可使用：oMLX 上的本機 Qwen4（已實測）、Ollama、OpenRouter 等。設定方式、座標約定與範例見 [docs/models.md](docs/models.md)。

## 帳號與方案（選用）

OpenSkydive 不需要帳號。登入後（設定 > 帳號 >「前往官網登入」）可啟用下列功能：

| 功能 | 說明 |
|---|---|
| 託管模型 | 按月方案讓代理程式直接執行於我們的託管視覺模型上：無需 API 金鑰，也無需本機模型 |
| 記錄檔上傳 | 先彈出清單列出全部檔案，再將服務記錄檔、`doctor` 報告與版本資訊傳給客服；金鑰與權杖會先移除，從不傳送截圖 |
| 長期記憶 | 預設關閉，開啟後你的要求與完成的任務保存在帳號裡，於你登入的每台 Mac 提供給代理程式 |
| 客服對話 | 直接在 App 內聯絡客服 |

你在瀏覽器裡用 MarsDataAI 帳號登入，App 只保存一個裝置權杖，登出時撤銷。方案按月：Starter US$1.9（¥12.9）、Pro US$26.9（¥179）、Max US$100（¥669）。所有方案功能一致，只有用量不同：每月贈送的託管模型點數分別是 300、4,500 和 18,000，雲端儲存空間（長期記憶、技能和客服記錄檔）分別是 1 GB、20 GB 和 100 GB，見 <https://openskydive.bot/pricing.html?utm_source=github&utm_medium=readme>。用 agent 透過 MCP 接入在所有方案裡都免費，不消耗點數。登入流程和伺服器介面見 [docs/account.md](docs/account.md)。

### ¥10 / US$1 大約能用多久？

以下為實測活躍分鐘（代理程式執行任務的耗時，閒置不花錢，約 ±20%）。託管模型依正式環境快取計費與 Starter 方案價（US$1.9 / ¥12.9 = 300 點）折算；自備 API key 依官方定價計算。完整評測方法與說明見 [docs/usage-cost.md](docs/usage-cost.md)。

| 方式 / 模型 | US$1 約可用 | ¥10 約可用 | 一個日常任務 | 完成任務 |
|---|---|---|---|---|
| 自備 agent（MCP）/ 本機模型 | 免費 | 免費 | 免費 | — |
| Mars-1.8 Ember（託管） | 15–20 分鐘 | 20–30 分鐘 | 約 1.2 點 | 9/10 |
| Mars-2.0 Flare（託管，預設） | 7.5–11 分鐘 | 11–17 分鐘 | 約 4.6 點 | 10/10 |
| Mars-2.0 Blaze（託管） | 3.5–5.5 分鐘 | 5.5–8 分鐘 | 約 9.8 點 | 10/10 |
| Mars-Live（託管即時影片） | 約 2 分鐘 | 約 3 分鐘 | 約 5 點 | 未重測 |
| DeepSeek V4.1 Flash（自備 key，尖峰價，離峰加倍） | 50–75 分鐘 | 75–110 分鐘 | 約 ¥0.02 | 10/10 |
| 豆包 Seed 2.1 Lite（自備 key） | 50–80 分鐘 | 80–120 分鐘 | 約 ¥0.02 | 10/10 |
| 豆包 Seed 2.2 Turbo（自備 key） | 40–60 分鐘 | 60–85 分鐘 | 約 ¥0.04 | 10/10 |
| Gemini 3.5 Flash-Lite（自備 key） | 45–65 分鐘 | 65–95 分鐘 | 約 ¥0.02 | 10/10 |
| 豆包 Seed 2.1 Pro（自備 key） | 20–30 分鐘 | 30–45 分鐘 | 約 ¥0.05 | 10/10 |

除 Mars-Live 外，全部模型於 2026-12-23 以同一版 OpenSkydive 0.1.39 服務實測，每個模型 10 次。

## 工具

- `observe {app, screenshot?, ocr?}`：回傳完整的輔助使用樹，並為 `act` 標出元素編號。若樹無內容（如微信、畫布），會在 Mac 本機辨識視窗文字並附上可點擊像素座標。
- `act {app, steps, until?, timeout_ms?, screenshot?, static_layout?}`：依序執行步驟，支援 `{click: index | [x, y]}`、`{type}`、`{key}`、`{scroll: {target, direction, pages}}`、`{drag}`、`{strokes}`、`{draw}`、`{locate_click: description}` 與 `{wait: condition}`。等待條件支援 `{ax_contains}`、`{ax_absent}`、`{screen_changed: true}` 或 `{vision: question}`。每次 `locate_click` 後請搭配等待條件確認結果。
- 微信。Mac 微信 4.x 在背景收到程序按鍵後 0.65 秒會強制登出，需手機重新登入；而在前景以 HID 事件輸入則可正常傳訊。因此微信計畫採前景模式執行（`src/frontplan.js`、`src/executor/front-input.js`）：第一個輸入步驟會將微信帶到前景，僅在微信仍為前景時送出點擊、按鍵與剪貼簿貼上（`cmd+V` 避免輸入法攔截），結束後還原剪貼簿、指標與原前景應用程式；僅允許 `{click: [x, y]}`、`{locate_click}`、`{type}`、`{key}`、`{wait}`（`src/keyguard.js`），僅限 macOS。若微信封鎖視窗截圖，可雙擊聊天獨立開窗，`observe` 會列出視窗標題，`act {app: "WeChat", window: "<title>", steps}` 會在每次按鍵前確認標題一致（`src/wintitles.js`）。
- 繪圖。`{strokes: [[[x, y], ...], ...]}` 在背景拖曳，但 PencilKit 畫布（備忘錄繪圖、標示、無邊記）會將其視為輕點。`{draw: [[[x, y], ...], ...]}` 會依視窗截圖像素使用真實滑鼠在前景繪製折線（`src/executor/pen.js`），結束後恢復指標與原前景應用程式；僅在使用者明確要求畫圖時可用。

## 內建 agent

HUD 送出自然語言指令後由 OpenSkydive 自行完成（`src/agent/`）。規劃迴圈支援任何具備工具呼叫能力的 OpenAI 相容對話模型：預設為 oMLX 上的本機 Qwen4，也可搭配 Ollama、LM Studio、vLLM、llama.cpp 或雲端開放模型閘道。

- **全程串流。** 模型文字即時串流至 HUD；工具呼叫參數一閉合便立即執行，不必等模型寫完下一則。
- **隨時中斷與改向。** 送出新訊息會立即取消執行中的模型串流與步驟並重新規劃；按停止鍵可在毫秒內結束。
- **精簡工具與嚴格 schema。** `observe`、`click`、`type_text`、`press_key`、`scroll`、`wait_for`、`open_app` 各對應一個引擎計畫，執行前驗證參數，並在結果中列出畫面變動。
- **依要求開啟自身設定。** 說「打開設定介面」且未指定其他應用程式時，規劃器與接入的 Claude Code 決策器都會取得 `open_settings`（開啟 `openskydive://settings`）。
- **語音縮放指令列。** 說「把這個輸入框變小一點」等會等比例縮放指令列與回答卡片並記住大小（`resize_bar`，`openskydive://scale`），也可在指令列使用 ⌘- / ⌘= / ⌘0 或於設定 › 一般拖動滑桿（70%–160%）。
- **僅在要求時切到前景。** 只有使用者明確要求時才提供 `activate_app`，否則應用程式留在背景，未經請求的呼叫會被拒絕。
- **畫圖需要能構圖的規劃器。** 使用者要求畫圖時，雲端規劃器會取得 `draw` 工具；本機規劃器會回覆需改用 Claude 決策器（`openskydive claude`）或雲端模型（可由提供者 `canDraw` 覆寫）。
- **僅以工具結果判定成功。** 不含工具呼叫的輪次即最終回答，模型寫出的純文字不會被當作操作。

HTTP API、事件、agent 設定與多目標定位詳見 [docs/built-in-agent.md](docs/built-in-agent.md)。

## 文件索引

- [重現 README 示範](docs/reproduce-demos.md) — 安裝步驟、提示詞與五指標 Excel 腳本
- [基準測試與方法](docs/benchmarks.md) — 全部公開數據、原始結果與重現指令
- [內建 agent 與 HTTP API](docs/built-in-agent.md) — `/agent`、`/agent/steer`、`/agent/stop`、SSE 事件與即時畫面
- [任務 API（`POST /agent/task`）](docs/agent-task.md) — 具權限範圍與確認門檻的多步驟任務
- [視覺模型設定](docs/models.md) — 本機 Qwen4、Ollama、LM Studio、OpenRouter 與座標約定
- [中轉站接入](docs/relay-providers.md) — OpenAI 格式或 Anthropic 格式的中轉站：在設定中或讓 Agent 透過 MCP 新增、測試、切換和失敗切換
- [macOS 原生執行器](docs/native-executor.md) — `OpenSkydiveNative.app` 架構與已知例外
- [Windows 11 執行器](docs/windows-executor.md) — `openskydive-native.exe` 契約與目前限制
- [帳號與託管方案](docs/account.md) — 登入流程、裝置權杖、記錄檔上傳與伺服器 API
- [使用成本（US$1 / ¥10 能用多久）](docs/usage-cost.md) — 託管模型與自備 API key 實測活躍時長
- [執行追蹤](docs/run-traces.md) 與 [用量記錄](docs/usage-log.md) — 除錯執行過程與檢視活動記錄
- [更新記錄](CHANGELOG.md) · [參與貢獻](CONTRIBUTING.md) · [聲明](NOTICE.md)

## 路線圖

- [ ] macOS 應用程式：選單列、權限引導、設定，以及於應用程式自身簽章下執行服務
- [ ] 控制 HUD：快速鍵呼出的語音/文字指令列、聆聽狀態、停止、中斷改向與游標夥伴
- [x] 面向 HUD 的內建 agent 迴圈，支援可設定的本機、開放或串流模型
- [x] 單次請求多目標定位
- [x] 不依賴 ChatGPT 應用程式的 macOS 原生執行器（預設啟用；Electron 應用程式仍持續完善）

## 參與貢獻

歡迎外部貢獻，提交前請先閱讀 [CONTRIBUTING.md](CONTRIBUTING.md)（英文）。

## 授權條款

MIT，見 [LICENSE](LICENSE)。
