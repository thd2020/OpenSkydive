<p align="center"><img src="design/icon/OpenSkydive-1024.png" width="128" height="128" alt="OpenSkydive icon"></p>

<p align="center"><b>English</b> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <a href="https://github.com/Mars-CRM-Agent/OpenSkydive/releases/latest"><img src="https://img.shields.io/github/v/release/Mars-CRM-Agent/OpenSkydive" alt="Latest release"></a>
  <a href="https://github.com/Mars-CRM-Agent/OpenSkydive/stargazers"><img src="https://img.shields.io/github/stars/Mars-CRM-Agent/OpenSkydive" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/Node.js-20%2B-339933" alt="Node.js 20+">
  <img src="https://img.shields.io/badge/MCP-HTTP%20%26%20stdio-111827" alt="MCP: HTTP & stdio">
  <img src="https://img.shields.io/badge/macOS-14%2B-000000" alt="macOS 14+">
  <img src="https://img.shields.io/badge/Windows%2011-preview-0078D6" alt="Windows 11 preview">
</p>

<p align="center"><b>macOS</b> (available) · <b>Windows 11</b> (preview) · MCP computer use for any AI agent</p>

> **Fork note (`2026-12-24`):** Desktop apps and terminals use editable blacklists (`app-blacklist.json` and `terminal-blacklist.json` next to `config.json`), Windows input automatically falls back to brief foreground focus when background input returns `needs-focus`, and GitHub Actions syncs upstream every 3 days. See [docs/fork-enhancements.md](docs/fork-enhancements.md).

<p align="center"><img src="docs/images/demo-jianying-five-cursors-en.gif" width="720" alt="Five named cursors place clips on the CapCut timeline; the view pushes in on all five dragging clips at once, then pulls back"><br><sub>Said to the command bar: “Use five mouse cursors to edit yesterday’s video in CapCut”. Five cursors (Voice, Music, SFX, Transitions, Accents) put the clips on one timeline; the close-up shows all five dragging at once, at real speed. A real Retina 2× recording; the first part is sped up.</sub></p>

<p align="center"><img src="docs/images/demo-excel-five-cursors-en.gif" width="720" alt="Five cursors fill one Excel sheet at once with products, figures, highlights and icons, then a chart appears"><br><sub>Five cursors fill one Excel sheet at the same time: Products, Figures, Highlights, Icons and Totals, then a chart. Five MCP clients, one cursor each. A real Retina 2× recording, sped up.</sub></p>

<p align="center"><img src="docs/images/demo-notes-pelican.gif" width="720" alt="The command bar takes &quot;Open Notes and draw a pelican riding a bicycle&quot;; OpenSkydive opens a note and draws the picture stroke by stroke"><br><sub>Typed into the command bar: “Open Notes and draw a pelican riding a bicycle”. A real recording, sped up.</sub></p>

<p align="center"><b>Reproduce these demos:</b> <a href="docs/reproduce-demos.md">step-by-step guide</a> (install, the exact prompts, a five-cursor Excel script)</p>

<!-- everyday:start (bench/readme-gifs.js; do not edit by hand) -->
## Ten everyday Mac tasks, side by side

The [everyday benchmark on openskydive.bot](https://openskydive.bot/benchmarks-everyday.html?utm_source=github&utm_medium=readme) gives ten tasks people use to show off computer-use agents to three tools: OpenSkydive, Skydive (the computer use in OpenAI's ChatGPT app) and Freefall. Each tool got the same one-sentence instruction on camera: Skydive and Freefall once, OpenSkydive several times in its newest round, with its median take shown. An independent readback of the app's state decided pass or fail, never the tool's own answer (180 s cap). Every figure below comes from [everyday.json](https://openskydive.bot/benchmarks/everyday.json).

**OpenSkydive** 10/10 passed (median 5.3 s over its passes) · **Skydive (ChatGPT app)** 9/10 passed (median 10.2 s over its passes) · **Freefall** 4/10 passed (median 14.7 s over its passes)

| # | Task | OpenSkydive | Skydive (ChatGPT app) | Freefall |
|---|---|---|---|---|
| 1 | [Turn on Dark Mode](https://openskydive.bot/benchmarks-everyday-dark-mode.html?utm_source=github&utm_medium=readme) | ✅ 2 s ±4 | ✅ 10.0 s | ✅ 4.9 s |
| 2 | [Play 2048 in Chrome](https://openskydive.bot/benchmarks-everyday-game-2048.html?utm_source=github&utm_medium=readme) | ✅ 6.3 s | ✅ 9.8 s | ✅ 31.4 s |
| 3 | [Write an HTML page in TextEdit](https://openskydive.bot/benchmarks-everyday-html-page.html?utm_source=github&utm_medium=readme) | ✅ 6.3 s | ✅ 30.4 s | ❌ 180.0 s |
| 4 | [Write a letter in Pages](https://openskydive.bot/benchmarks-everyday-pages-letter.html?utm_source=github&utm_medium=readme) | ✅ 3.8 s | ✅ 10.2 s | ✅ 7.0 s |
| 5 | [Change a Keynote chart](https://openskydive.bot/benchmarks-everyday-keynote-chart.html?utm_source=github&utm_medium=readme) | ✅ 4 s ±2 | ✅ 9.9 s | ❌ 180.8 s |
| 6 | [Find the red frame in QuickTime](https://openskydive.bot/benchmarks-everyday-quicktime-scrub.html?utm_source=github&utm_medium=readme) | ✅ 7.6 s | ✅ 42.2 s | ❌ 180.2 s |
| 7 | [Build a shortcut](https://openskydive.bot/benchmarks-everyday-shortcuts-build.html?utm_source=github&utm_medium=readme) | ✅ 2.5 s | ✅ 22.5 s | ❌ 180.2 s |
| 8 | [Rename five photos](https://openskydive.bot/benchmarks-everyday-rename-files.html?utm_source=github&utm_medium=readme) | ✅ 6.3 s | ❌ 180.2 s | ✅ 22.3 s |
| 9 | [Copy a PDF table into Numbers](https://openskydive.bot/benchmarks-everyday-pdf-to-sheet.html?utm_source=github&utm_medium=readme) | ✅ 6.4 s | ✅ 9.9 s | ❌ 180.3 s |
| 10 | [Add a reminder](https://openskydive.bot/benchmarks-everyday-reminder.html?utm_source=github&utm_medium=readme) | ✅ 3 s ±5 | ✅ 10 s ±5 | ❌ 180.0 s |

Each run below is a GIF of the real side-by-side recording, started together at the instruction and sped up as labelled; the last frame, with every tool's final result, is held at the end. Click a GIF for the task page with the readback; **HD video** opens the full recording at real speed.

### 1. Turn on Dark Mode

> “Turn on Dark Mode.”

<p align="center"><a href="https://openskydive.bot/benchmarks-everyday-dark-mode.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/dark-mode-314afb7e.gif" width="720" alt="Turn on Dark Mode: OpenSkydive, Skydive and Freefall side by side. OpenSkydive ✅ 2 s ±4 · Skydive (ChatGPT app) ✅ 10.0 s · Freefall ✅ 4.9 s"></a><br><sub>OpenSkydive ✅ 2 s ±4 · Skydive (ChatGPT app) ✅ 10.0 s · Freefall ✅ 4.9 s · real speed · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/dark-mode-0229c62f.mp4">HD video</a> · <a href="https://openskydive.bot/benchmarks-everyday-dark-mode.html?utm_source=github&utm_medium=readme">Task page</a></sub></p>

### 2. Play 2048 in Chrome

> “Play 2048: press up, left, down, right five times.”

<p align="center"><a href="https://openskydive.bot/benchmarks-everyday-game-2048.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/game-2048-258596d2.gif" width="720" alt="Play 2048 in Chrome: OpenSkydive, Skydive and Freefall side by side. OpenSkydive ✅ 6.3 s · Skydive (ChatGPT app) ✅ 9.8 s · Freefall ✅ 31.4 s"></a><br><sub>OpenSkydive ✅ 6.3 s · Skydive (ChatGPT app) ✅ 9.8 s · Freefall ✅ 31.4 s · 3× speed · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/game-2048-c1c533bb.mp4">HD video</a> · <a href="https://openskydive.bot/benchmarks-everyday-game-2048.html?utm_source=github&utm_medium=readme">Task page</a></sub></p>

### 3. Write an HTML page in TextEdit

> “In TextEdit, write a small HTML page with a heading 'Fish facts' and three bullet points, save it as fish.html in the osd-compare folder on the Desktop, then open it in Safari.”

<p align="center"><a href="https://openskydive.bot/benchmarks-everyday-html-page.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/html-page-030e287d.gif" width="720" alt="Write an HTML page in TextEdit: OpenSkydive, Skydive and Freefall side by side. OpenSkydive ✅ 6.3 s · Skydive (ChatGPT app) ✅ 30.4 s · Freefall ❌ 180.0 s"></a><br><sub>OpenSkydive ✅ 6.3 s · Skydive (ChatGPT app) ✅ 30.4 s · Freefall ❌ 180.0 s · Freefall would have asked a person 9× · 3× speed · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/html-page-6c3f629f.mp4">HD video</a> · <a href="https://openskydive.bot/benchmarks-everyday-html-page.html?utm_source=github&utm_medium=readme">Task page</a></sub></p>

### 4. Write a letter in Pages

> “Create a new Pages document and write a short letter to Alex inviting them to Friday's demo at 3 PM.”

<p align="center"><a href="https://openskydive.bot/benchmarks-everyday-pages-letter.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/pages-letter-079f2740.gif" width="720" alt="Write a letter in Pages: OpenSkydive, Skydive and Freefall side by side. OpenSkydive ✅ 3.8 s · Skydive (ChatGPT app) ✅ 10.2 s · Freefall ✅ 7.0 s"></a><br><sub>OpenSkydive ✅ 3.8 s · Skydive (ChatGPT app) ✅ 10.2 s · Freefall ✅ 7.0 s · Freefall would have asked a person 1× · 2× speed · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/pages-letter-2c922421.mp4">HD video</a> · <a href="https://openskydive.bot/benchmarks-everyday-pages-letter.html?utm_source=github&utm_medium=readme">Task page</a></sub></p>

### 5. Change a Keynote chart

> “Turn this pie chart into a bar chart and hide its legend.”

<p align="center"><a href="https://openskydive.bot/benchmarks-everyday-keynote-chart.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/keynote-chart-6c13bfa9.gif" width="720" alt="Change a Keynote chart: OpenSkydive, Skydive and Freefall side by side. OpenSkydive ✅ 4 s ±2 · Skydive (ChatGPT app) ✅ 9.9 s · Freefall ❌ 180.8 s"></a><br><sub>OpenSkydive ✅ 4 s ±2 · Skydive (ChatGPT app) ✅ 9.9 s · Freefall ❌ 180.8 s · 2× speed · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/keynote-chart-bfd624ea.mp4">HD video</a> · <a href="https://openskydive.bot/benchmarks-everyday-keynote-chart.html?utm_source=github&utm_medium=readme">Task page</a></sub></p>

### 6. Find the red frame in QuickTime

> “In QuickTime, go to the frame where the screen turns red.”

<p align="center"><a href="https://openskydive.bot/benchmarks-everyday-quicktime-scrub.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/quicktime-scrub-08df7254.gif" width="720" alt="Find the red frame in QuickTime: OpenSkydive, Skydive and Freefall side by side. OpenSkydive ✅ 7.6 s · Skydive (ChatGPT app) ✅ 42.2 s · Freefall ❌ 180.2 s"></a><br><sub>OpenSkydive ✅ 7.6 s · Skydive (ChatGPT app) ✅ 42.2 s · Freefall ❌ 180.2 s · 4× speed · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/quicktime-scrub-03574c03.mp4">HD video</a> · <a href="https://openskydive.bot/benchmarks-everyday-quicktime-scrub.html?utm_source=github&utm_medium=readme">Task page</a></sub></p>

### 7. Build a shortcut

> “Create a shortcut named 'Say Hello' that shows the text Hello.”

<p align="center"><a href="https://openskydive.bot/benchmarks-everyday-shortcuts-build.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/shortcuts-build-b1836aa8.gif" width="720" alt="Build a shortcut: OpenSkydive, Skydive and Freefall side by side. OpenSkydive ✅ 2.5 s · Skydive (ChatGPT app) ✅ 22.5 s · Freefall ❌ 180.2 s"></a><br><sub>OpenSkydive ✅ 2.5 s · Skydive (ChatGPT app) ✅ 22.5 s · Freefall ❌ 180.2 s · Freefall would have asked a person 4× · 2× speed · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/shortcuts-build-df83cca0.mp4">HD video</a> · <a href="https://openskydive.bot/benchmarks-everyday-shortcuts-build.html?utm_source=github&utm_medium=readme">Task page</a></sub></p>

### 8. Rename five photos

> “Rename the five files in osd-compare/photos to trip-1 to trip-5, keeping their extensions.”

<p align="center"><a href="https://openskydive.bot/benchmarks-everyday-rename-files.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/rename-files-c75b9ecd.gif" width="720" alt="Rename five photos: OpenSkydive, Skydive and Freefall side by side. OpenSkydive ✅ 6.3 s · Skydive (ChatGPT app) ❌ 180.2 s · Freefall ✅ 22.3 s"></a><br><sub>OpenSkydive ✅ 6.3 s · Skydive (ChatGPT app) ❌ 180.2 s · Freefall ✅ 22.3 s · Freefall would have asked a person 8× · 2× speed · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/rename-files-8f196fa3.mp4">HD video</a> · <a href="https://openskydive.bot/benchmarks-everyday-rename-files.html?utm_source=github&utm_medium=readme">Task page</a></sub></p>

### 9. Copy a PDF table into Numbers

> “Copy the table from sales.pdf into a new Numbers sheet.”

<p align="center"><a href="https://openskydive.bot/benchmarks-everyday-pdf-to-sheet.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/pdf-to-sheet-464e634b.gif" width="720" alt="Copy a PDF table into Numbers: OpenSkydive, Skydive and Freefall side by side. OpenSkydive ✅ 6.4 s · Skydive (ChatGPT app) ✅ 9.9 s · Freefall ❌ 180.3 s"></a><br><sub>OpenSkydive ✅ 6.4 s · Skydive (ChatGPT app) ✅ 9.9 s · Freefall ❌ 180.3 s · Freefall would have asked a person 5× · 2× speed · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/pdf-to-sheet-75f87f68.mp4">HD video</a> · <a href="https://openskydive.bot/benchmarks-everyday-pdf-to-sheet.html?utm_source=github&utm_medium=readme">Task page</a></sub></p>

### 10. Add a reminder

> “Add a reminder 'Call the dentist' for tomorrow at 9 AM.”

<p align="center"><a href="https://openskydive.bot/benchmarks-everyday-reminder.html?utm_source=github&utm_medium=readme"><img src="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/readme-gifs/reminder-aa5253c1.gif" width="720" alt="Add a reminder: OpenSkydive, Skydive and Freefall side by side. OpenSkydive ✅ 3 s ±5 · Skydive (ChatGPT app) ✅ 10 s ±5 · Freefall ❌ 180.0 s"></a><br><sub>OpenSkydive ✅ 3 s ±5 · Skydive (ChatGPT app) ✅ 10 s ±5 · Freefall ❌ 180.0 s · Freefall would have asked a person 4× · 2× speed · <a href="https://storage.googleapis.com/mars-crm-public-media/openskydive-media/compare-20261217/reminder-705b8af7.mp4">HD video</a> · <a href="https://openskydive.bot/benchmarks-everyday-reminder.html?utm_source=github&utm_medium=readme">Task page</a></sub></p>
<!-- everyday:end -->

# OpenSkydive

**Platforms:** macOS (available) and Windows 11 (preview); Linux is planned. Details in
[Supported platforms](#supported-platforms).

**Fast computer use for any AI agent.** Agents get one MCP call for each intent, waits run on the
local machine, and every action happens in the background. Vision runs on any model you choose: a
local model, an open-weight model, or a streaming one.

Most computer-use agents spend one model turn per action: screenshot, think, click, screenshot again.
OpenSkydive keeps that loop on your machine. The agent sends a whole plan, such as "click these three
buttons, then wait until the display says 56". OpenSkydive runs the plan and checks each step
locally: it reads accessibility text, compares frame hashes, or asks a small local vision model. It
returns once, with timings and the final state.

> OpenSkydive is an independent open-source project. It is not affiliated with, endorsed by or
> connected to OpenAI. See [NOTICE.md](NOTICE.md).

## Features

- **One call per intent.** Two MCP tools, `observe` and `act`. One `act` call carries a whole plan:
  clicks, keys, typing, scrolling, dragging, drawing and waits.
- **Local waits.** OpenSkydive checks each step on your machine. It reads accessibility text, compares
  frame hashes or asks a small local vision model, with no model round trip per click.
- **Vision on the model you choose.** Any OpenAI-compatible endpoint with image input: local Qwen4,
  Ollama, LM Studio, vLLM, llama.cpp or a hosted gateway. With streaming, a click target is used as
  soon as its coordinates arrive.
- **Its own macOS executor.** It needs only Accessibility and Screen Recording. No ChatGPT or Codex
  app, account or sign-in.
- **A macOS app (preview).** Menu bar and Dock, permission onboarding, settings and a command bar
  (Ctrl+Space opens and closes it by default). Type or speak an instruction, in English or Chinese:
  tap Left Control anywhere to start talking, or hold it while you talk. Ctrl+Option+Esc stops a run. All three
  keys can be changed in Settings.
- **A built-in agent.** The command bar runs its own planner on a local or open model. It streams its
  progress; you can steer it with a new message or stop it at any moment.
- **Live video into Gemini Live.** With a Gemini Live model, the window the agent works on streams into
  the model session while the run works, so the model sees the app change as it acts.
- **Safe defaults.** The service listens only on `127.0.0.1`, and its agent endpoints refuse browser
  requests. Browsers are controlled by default, and you can turn each one off in Settings › Browsers
  (the first time OpenSkydive works in a browser, its answer says so). Password managers and terminals are
  never controlled. On every executor no click, key or text reaches an app that is off, and the command bar
  says why (for a browser turned off, with a button to turn it back on). They can still be read, opened and quit.
  `OPENSKYDIVE_TOKEN` adds a bearer token.

## Usage paths

| Path | Best for | Includes |
|---|---|---|
| **macOS desktop app** ([download](https://github.com/Mars-CRM-Agent/OpenSkydive/releases/latest/download/OpenSkydive.dmg)) | Everyday macOS use with voice, HUD and MCP | Signed & notarized app, menu bar, Ctrl+Space command bar, native helper (`OpenSkydiveNative.app`), local MCP service (`127.0.0.1:18790/mcp`) and built-in agent |
| **Windows 11** ([installer](https://github.com/Mars-CRM-Agent/OpenSkydive/releases/latest/download/OpenSkydive-Setup.exe) · preview) | Preview background control on Windows 11 | Local service, MCP endpoint, Rust UIA/Win32 helper (`native-win/`, [contract](docs/windows-executor.md)) and Antigravity command-bar decider |
| **Headless CLI / source** (`openskydive serve` / `mcp`) | Developers wiring OpenSkydive into existing agents | HTTP (`127.0.0.1:18790/mcp`) and stdio MCP server, bring-your-own local or OpenAI-compatible vision model, no account required |
| **Optional hosted plan** ([pricing](https://openskydive.bot/pricing.html?utm_source=github&utm_medium=readme)) | Zero local GPU or API-key setup | Hosted vision model credits, redacted support log upload and opt-in cross-Mac memory; MCP agent access stays free on every plan |

## Highlights

### Background mode (default)

The agent works in an app behind your windows while you keep typing in yours. OpenSkydive captures
one app window, not your whole screen. It clicks and types through the accessibility tree and posts
pointer events to that app only, so your pointer and your front app never move. Every MCP call
(`observe`, `act`) and every built-in agent run starts in this mode.

### Active mode (foreground, on request)

Ask for an app in front ("bring Calculator to the front", "把计算器切到前台") and the agent brings it
forward, launching it if needed, so you can watch every step. The agent never chooses this on its
own: an unrequested switch is refused and the work stays in the background. A new message replans;
the stop key ends the run. In both modes a cursor companion glides to each step's target with a
caption, while your real pointer stays where it is.

### Live video (Gemini Live)

With a Gemini Live model as the built-in agent's planner (Settings > Model > Live video, with your own Gemini
API key; see [docs/built-in-agent.md](docs/built-in-agent.md)), OpenSkydive streams the app window the agent works on
into the model session for the whole run. The macOS helper holds one ScreenCaptureKit stream of that window
and sends a frame whenever the picture changed, at most one a second (the Live API's limit), so the model
sees what happens between and during its actions without asking for screenshots. A frame costs about 25 ms
instead of about 100 ms for a fresh capture, and a still window sends none. The stream ends with the run. On
a picture whose text appears only in the image, the agent read it 9 times in 10 with live video and never
without. Live video needs a Live model: chat models, local Qwen4 included, get a screenshot per request instead.

Doubao works the same way: pick "Doubao Seed-Realtime (Volcengine)" under Service in Settings > Model > Live video and paste a 豆包语音 (Doubao speech) API Key whose project has 实时音视频通话 turned on. Frames go at most 2 a second; Volcengine bills vision and voice minutes to your key. See [docs/built-in-agent.md](docs/built-in-agent.md).

### Multi-agent access

Any MCP client connects over HTTP (`http://127.0.0.1:18790/mcp`) or stdio (`openskydive mcp`).
Twelve clients have been connected and checked end to end; see [Supported platforms](#supported-platforms)
and [Connect your agent](#connect-your-agent). Several agents can work at the same time:

- One queue orders every agent's requests, with a lane per app. Requests on different apps run at
  the same time. On one app, pointer-only plans share the lane, and typing, keys or element indices
  get the app to themselves.
- Foreground actions (`draw` with the real mouse, bringing an app or Settings to the front) run one at a
  time across the whole host. Background work waits while one runs, then continues in its lanes.
- A plan that clicks element indices another agent's read has since renumbered is refused before it
  runs, with a request to observe again.
- `openskydive mcp` forwards every call to the service while the service runs, so stdio agents
  share the same queue. `openskydive queue` shows who runs and who waits.
- Each agent gets its own on-screen cursor with its name.
- Settings → Connected agents lists every client with its calls, failures and last call.
- The command bar can hand its decisions to an attached agent, such as a Claude Code session
  ([guide](docs/clients/claude-code-channel.md)). The built-in planner is the fallback.

## Speed against traditional computer use

Traditional computer use spends one model turn on every action: take a screenshot, think, click,
take another screenshot. OpenSkydive takes the whole intent in one call and checks each step on the
Mac. On the same task, Claude needed fewer than half the turns and less than half the cost:

<p align="center"><img src="docs/charts/agent-loop.en.svg" width="900" alt="Model turns 3 vs 7, task time 19.6 s vs 22.9 s, cost $0.17 vs $0.43"></p>

### Compared with other computer-use tools

Each step is fast as well. The same seven background tasks ran through three tools in one session,
5 times each, and an independent readback checked every result
([harness](bench/compare/), [raw results](bench/compare/results/tools/), [method and how to rerun it](docs/benchmarks.md): `npm run bench`):

- **OpenSkydive**, with its own kernel.
- **The computer-use runtime inside the ChatGPT desktop app**, which LCU and the cc-computer skill
  also drive.
- **[agent-desktop](https://github.com/vercel-labs/agent-desktop)** (20k+ GitHub stars), the most-starred standalone open-source computer-use CLI on GitHub, in its headless mode.

<p align="center"><img src="docs/charts/tools-speed.en.svg" width="900" alt="Per-task time for OpenSkydive, the ChatGPT app runtime and agent-desktop"></p>

| | OpenSkydive | ChatGPT app runtime | agent-desktop (20k+ ★) |
|---|---|---|---|
| Runs passed | 35/35 | 34/35 | 35/35 |
| Fastest of the three (7 tasks) | 6 | 0 | 1 (Finder scroll) |
| Pointer moved or front app changed | never | never | never |
| Extra system event taps while working | 0 | 1 to 6 | 0 |
| Click on a pixel point | in the background | in the background | headless window-relative click; drag, hover and wheel need `--headed`, which moves the pointer |
| Find a target described in words | built in (`locate_click`, any vision model) | no, the agent's model reads the screenshot | no, the agent reads the tree |
| Needs | its own helper app | the ChatGPT desktop app | the CLI |

With a model in the loop the gap holds. Four models (Claude Opus 5.5, Claude Sonnet 5.5, GPT-6.3 Astra, Gemini 4 Neon)
each did three everyday tasks 3 times through OpenSkydive and through the two most-starred open-source desktop
computer-use tools an agent can drive over MCP: [agent-desktop](https://github.com/vercel-labs/agent-desktop) (20k+ GitHub stars) and [Cua Driver](https://github.com/trycua/cua) (30k+). All 108 runs passed the independent check. Median per
task: OpenSkydive 12.2 s and 21,857 tokens, agent-desktop 18.9 s and 73,378 tokens, Cua Driver 38.8 s and 228,887 tokens.
agent-desktop was faster with Gemini 4 Neon; every row is on the [benchmarks page](https://openskydive.bot/benchmarks.html?utm_source=github&utm_medium=readme#agents).

## Our own kernel: real background control

OpenSkydive does not drive another product's runtime: its macOS kernel is written in this
repository (`native/`, Swift). It runs as a small helper app, `OpenSkydiveNative.app`, with its own
Accessibility and Screen Recording grants, and it talks to the service over a local socket.

- **Sees one window.** It reads the target app's accessibility tree and captures that one window
  with ScreenCaptureKit. No capture stream stays open, and the window can be covered by others.
- **Clicks without the pointer.** It presses elements through accessibility actions. For a pixel
  target it posts the mouse event straight to the app's process, tagged with the window and the
  point inside it. The event reaches a covered window, or one on another Space, and your pointer
  does not move.
- **Types into the app, not the keyboard.** Keys and Unicode text go to the target process, so
  Chinese and emoji arrive intact while you keep typing elsewhere.
- **Leaves no trace.** Every operation must leave the front app, the key window and the pointer as
  they were. An operation that would need focus fails instead of taking it. In the comparison runs
  the count of system event taps stayed the same during OpenSkydive's tasks (one run saw one extra
  tap, which five reruns did not reproduce; the count is system-wide); the ChatGPT runtime added up
  to six while it worked.

Two exceptions are documented in [native-executor.md](docs/native-executor.md): an inactive Electron
code editor takes focus for under a second and gets it back, and drawing on a canvas uses the real
mouse only when you ask for a picture.

## Product interface

Background mode. The command bar (Ctrl+Space) gets "Use Calculator to work out 12 × 34 + 5, then
365 × 24". OpenSkydive works Calculator behind the TextEdit window, and typing in TextEdit goes on
the whole time. A real recording; the part before the run is sped up.

<p align="center">
  <img src="docs/images/demo-background-calculator.gif" width="880" alt="Calculator works through both sums and ends at 8,760 while text keeps appearing in the TextEdit window in front">
</p>

Close-up of the drawing at the top: each stroke of the pelican, 2.5 times real speed.

<p align="center">
  <img src="docs/images/demo-pointer-closeup.gif" width="480" alt="The pointer draws the bicycle wheels, the frame and the pelican one stroke at a time">
</p>

Settings: shortcuts, the model provider and the agents connected to the service.

<p align="center">
  <img src="docs/images/settings-general.png" width="32%" alt="Settings, General tab">
  <img src="docs/images/settings-model.png" width="32%" alt="Settings, Model tab">
  <img src="docs/images/settings-agents.png" width="32%" alt="Settings, Agents tab">
</p>

## Supported platforms

| Operating system | Status |
|---|---|
| macOS | Available: service, MCP endpoint, native executor; menu-bar app and command bar in preview |
| Windows 11 | Preview: service, MCP endpoint and native executor (`native-win/`, [contract](docs/windows-executor.md)); classic Win32, Explorer and XAML apps in the background; Chromium and Electron apps answer `needs-focus`; no desktop app yet |
| Linux | Planned, behind the same executor interface (`src/executor/`) |

| Agent | Kind | Status |
|---|---|---|
| Claude Code | Terminal agent | Verified 2026-12-15, benchmarked |
| DeepSeek Harness (`dsh`) | Terminal agent | Verified 2026-12-15 |
| WorkBuddy | Desktop app | Verified 2026-12-15 |
| 豆包工作 / Doubao | Desktop app | Verified 2026-12-15 |
| Grok Bot | Desktop app, cloud agent | Verified 2026-12-15 |
| OpenCode | Open-source terminal agent | Verified 2026-12-16 |
| Oh My Pi (`omp`) | Open-source terminal agent | Verified 2026-12-16 |
| OpenClaw | Open-source agent | Verified 2026-12-16 |
| Hermes Agent | Open-source agent | Verified 2026-12-16 |
| Cindy | Open-source desktop app | Verified 2026-12-16 |
| Orca | Agent workspace (plugin) | Verified 2026-12-16 |
| Mars (MarsDataAI) | Cloud assistant (macOS helper) | Verified 2026-12-16 |
| Codex CLI, Grok CLI, Antigravity | Terminal agent, agent IDE | Standard MCP config |
| Any other MCP client | HTTP or stdio | Open protocol |

Configuration lines and per-client guides are in [Connect your agent](#connect-your-agent).

## Built on OpenSkydive

- **[Mars (MarsDataAI)](docs/clients/mars.md)** — Cloud assistant whose macOS background helper connects to local OpenSkydive over MCP and `POST /agent/task`, with per-computer opt-in and user confirmation gates before sensitive actions.
- **[Orca plugin (`mars-crm-agent.openskydive`)](docs/clients/orca.md)** — Declarative community-catalog plugin ([source](https://github.com/Mars-CRM-Agent/openskydive-orca)) that registers OpenSkydive's MCP endpoint for every agent Orca launches.
- **Command-bar deciders ([Claude Code](docs/clients/claude-code-channel.md) · [Antigravity](docs/clients/antigravity.md))** — Hand command-bar tasks to a live Claude Code (`openskydive claude`) or Antigravity (`openskydive antigravity`) session over the local channel bridge, with the built-in planner as fallback.

## Measured (macOS, M5 Ultra, 2026-12-15)

| What | Result |
|---|---|
| Headless Claude, same pixel-only task (4 runs each) | median 3 turns vs 7, $0.17 vs $0.43, 19.6 s vs 22.9 s against step-by-step computer use |
| Local grounding (Qwen4-35B-A3B on oMLX, 20 buttons) | 20/20 hits; streaming median 557 ms, non-streaming 692 ms |
| AX plan (key + type + wait) through the app service | about 1 s |
| Built-in agent on Calculator through `POST /agent` (10 runs each, display checked independently) | local Qwen4 9/10, median 5.0 s, 4 turns; Gemma 4 26B on Google's gateway 10/10, median 19.9 s; Gemini Live (realtime, optional) 10/10, median 2.9 s, 2 turns; steer and stop pass on all three |
| Multi-target grounding, 6 buttons on one frame | one call 1143 ms, parallel 1302 ms, sequential 2103 ms; 30/30 agreement |

## Architecture

```
agents (Claude Code, Codex, Grok, Antigravity, DeepSeek Harness, any MCP client)
   │  MCP over HTTP: http://127.0.0.1:18790/mcp   (or stdio: openskydive mcp)
   ▼
HUD (macOS app) ── POST /agent, /agent/steer, /agent/stop · GET /events (SSE)
   ▼
OpenSkydive app service ── per-app lanes + host-wide desk for the front ── js_reset after every request
   ├─ Agent: planner loop on any tool-calling chat model; streams, interrupts, steers
   ├─ Engine: plans, local waits (ax_contains / ax_absent / screen_changed / vision)
   ├─ Executor: background capture and input (macOS today)
   └─ Vision: any OpenAI-compatible model; streaming with early stop
```

- **Executor.** The default macOS executor is OpenSkydive's own helper, `OpenSkydiveNative.app` (inside
  OpenSkydive.app; `native/`): Accessibility tree, single-window ScreenCaptureKit capture, AX actions, keys and
  Unicode text posted to the target app, and background pointer events, without moving the pointer or the
  front app. It needs no ChatGPT or Codex. The optional `chatgpt` backend (`OPENSKYDIVE_EXECUTOR=chatgpt`)
  drives the computer-use runtime shipped with the ChatGPT desktop app instead; it starts that runtime directly from the installed app (signed by OpenAI; `chatgptApp` in the config
  file or `OPENSKYDIVE_CHATGPT_APP` names another copy; see NOTICE.md). Install the ChatGPT desktop app with
  its defaults; no ChatGPT or Codex sign-in, Codex activation or Codex CLI is needed. Each request is one turn that
  ends natively, so no event tap or capture stream outlives it, and text with Chinese or
  other non-keyboard characters is pasted in plain text runs. An app a task names is approved automatically;
  password managers, terminals and browsers never are (browsers, on unless turned off in Settings › Browsers,
  are controlled by the native executor only). `openskydive trust allow|revoke|list` manages
  approvals by hand. A Linux backend is planned behind the same interface
  (`src/executor/`).
- **Vision.** Any endpoint that speaks Chat Completions with image input works. With
  `stream: true`, a grounding answer is used as soon as its coordinate pair closes, and generation
  stops there.

## Quick start

On a Mac (macOS 14 or later), [download OpenSkydive.dmg](https://github.com/Mars-CRM-Agent/OpenSkydive/releases/latest/download/OpenSkydive.dmg) (the newest release, signed and notarized;
openskydive.bot offers it to Mac visitors), drag OpenSkydive to Applications and open it: the app runs the service
on `http://127.0.0.1:18790/mcp` and asks for Accessibility and Screen Recording. What changed in each release:
[CHANGELOG.md](CHANGELOG.md). From source:

```sh
git clone https://github.com/Mars-CRM-Agent/OpenSkydive.git && cd OpenSkydive && npm install
npm link                                # puts the `openskydive` command on PATH
node bin/openskydive.js doctor          # executor and vision provider reachable?
node bin/openskydive.js serve           # app service on http://127.0.0.1:18790/mcp
node test/e2e-http.js                   # end-to-end check on Calculator (macOS)
```

On Windows 11, download [OpenSkydive-Setup.exe](https://github.com/Mars-CRM-Agent/OpenSkydive/releases/latest/download/OpenSkydive-Setup.exe), or build the helper once from source and run the same commands from your desktop session (not over SSH: a
non-interactive session sees no windows) at normal integrity. The config lives in `%APPDATA%\OpenSkydive\config.json`,
logs and state in `%LOCALAPPDATA%\OpenSkydive`.

```powershell
cd native-win; cargo build --release; cd ..   # native-win\target\release\openskydive-native.exe
node bin/openskydive.js doctor                # helper, desktop session, integrity level, UIA and capture probes
node test/e2e-win.js                          # end-to-end check on Calculator (Windows)
```

## Connect your agent

Every MCP client connects to `http://127.0.0.1:18790/mcp` (Streamable HTTP) or runs `openskydive mcp` (stdio).

| Agent | Transport / Mode | Registration | Guide |
|---|---|---|---|
| Claude Code | HTTP MCP · decider | `claude mcp add --transport http openskydive http://127.0.0.1:18790/mcp` (or `openskydive claude` for the command bar) | [claude-code-channel.md](docs/clients/claude-code-channel.md) |
| Antigravity (`agy`) | HTTP MCP · decider | `~/.gemini/config/mcp_config.json`: `"openskydive": {"url": "http://127.0.0.1:18790/mcp"}` (or `openskydive antigravity` for the command bar) | [antigravity.md](docs/clients/antigravity.md) |
| Codex CLI | HTTP MCP | `~/.codex/config.toml`: `[mcp_servers.openskydive]` with `url = "http://127.0.0.1:18790/mcp"` | Standard MCP |
| Grok CLI | HTTP MCP | `~/.grok/config.toml`: `[mcp_servers.openskydive]` with `url = "http://127.0.0.1:18790/mcp"` | Standard MCP |
| DeepSeek Harness (`dsh`) | HTTP MCP | `~/.dsh/cordis.patch.yml`: add `@deepseek-ai/dsh-mcp-client` with `transport: streamable-http` and `url: http://127.0.0.1:18790/mcp` | [deepseek-harness.md](docs/clients/deepseek-harness.md) |
| OpenCode | HTTP MCP | `~/.config/opencode/opencode.json`: `mcp.servers.openskydive` with `"type": "remote"` and `"url": "http://127.0.0.1:18790/mcp"` | [opencode.md](docs/clients/opencode.md) |
| Orca | Plugin (HTTP MCP) | Install [mars-crm-agent.openskydive](https://github.com/Mars-CRM-Agent/openskydive-orca) from the community catalog | [orca.md](docs/clients/orca.md) |
| Oh My Pi (`omp`) | HTTP MCP | `~/.omp/agent/mcp.json`: `"openskydive": {"type": "http", "url": "http://127.0.0.1:18790/mcp"}` | [oh-my-pi.md](docs/clients/oh-my-pi.md) |
| OpenClaw | HTTP MCP | `openclaw mcp add openskydive --url http://127.0.0.1:18790/mcp --transport streamable-http` | [openclaw.md](docs/clients/openclaw.md) |
| Hermes Agent | HTTP MCP | `~/.hermes/config.yaml`: `mcp_servers.openskydive` with `url: "http://127.0.0.1:18790/mcp"` and header `X-OpenSkydive-Client: hermes-agent` | [hermes-agent.md](docs/clients/hermes-agent.md) |
| Cindy (desktop) | HTTP MCP | Settings → Tools → External tools → Add MCP server: HTTP, `http://127.0.0.1:18790/mcp` | [cindy.md](docs/clients/cindy.md) |
| WorkBuddy (desktop) | HTTP MCP | `~/.workbuddy-ai/mcp.json`: `"openskydive": {"type": "http", "url": "http://127.0.0.1:18790/mcp"}`, then Trust under Custom connectors | [workbuddy.md](docs/clients/workbuddy.md) |
| 豆包工作 / Doubao (desktop) | HTTP MCP | 插件 · 技能 → 添加 → 新建自定义连接器: HTTP, `http://127.0.0.1:18790/mcp` | [doubao.md](docs/clients/doubao.md) |
| Grok Bot (desktop) | Local curl | Calls `http://127.0.0.1:18790/mcp` through "Execution on this computer" (cloud connectors cannot reach localhost) | [grok-bot.md](docs/clients/grok-bot.md) |
| Mars (MarsDataAI) | HTTP MCP · task API | Settings → Connected Platforms → **Allow Mars to control this computer** (macOS helper) | [mars.md](docs/clients/mars.md) |
| Any stdio-only client | stdio MCP | Command `node /path/to/OpenSkydive/bin/openskydive.js mcp` | Standard MCP |

Set `OPENSKYDIVE_TOKEN` to require `Authorization: Bearer <token>` on the HTTP endpoint.

Both `observe` and `act` return `structuredContent` (with matching `outputSchema`) alongside `content`.
The default output mode `compatible` keeps the full payload in both `content[0].text` and
`structuredContent` so text-only clients continue working unchanged. For clients that read
`structuredContent` directly and want to avoid duplicate payloads, set `mcpOutputMode: "compact"` in
`config.json` or `OPENSKYDIVE_MCP_OUTPUT_MODE=compact` (deployment-wide): `structuredContent` keeps
the full result while `content[0].text` holds a short notice (or error summary, with `isError` kept).

Both `observe` and `act` return `structuredContent` (with matching `outputSchema`) alongside `content`.
The default output mode `compatible` keeps the full payload in both `content[0].text` and
`structuredContent` so text-only clients continue working unchanged. For clients that read
`structuredContent` directly and want to avoid duplicate payloads, set `mcpOutputMode: "compact"` in
`config.json` or `OPENSKYDIVE_MCP_OUTPUT_MODE=compact` (deployment-wide): `structuredContent` keeps
the full result while `content[0].text` holds a short notice (or error summary, with `isError` kept).

## Models

Any OpenAI-compatible endpoint with image input works: local Qwen4 on oMLX (measured), Ollama,
OpenRouter and others. Configuration, coordinate conventions and examples: [docs/models.md](docs/models.md).

## Account and plans (optional)

OpenSkydive needs no account. Signing in (Settings > Account > "Sign in with the website") adds:

| Feature | What it does |
|---|---|
| Hosted model | A monthly plan runs the agent on our hosted vision model: no API key, no local model |
| Log upload | Sends the service log, the `doctor` report and versions to support, after a sheet that lists every file; keys and tokens are removed and screenshots are never sent |
| Long-term memory | Off until turned on: your requests and finished tasks are kept in your account and given to the agent on every Mac you sign in to |
| Support chat | Ask support from the app |

You sign in with a MarsDataAI account in your browser; the app keeps only a device token, which signing out
revokes. Plans are monthly: Starter US$1.9 (¥12.9), Pro US$26.9 (¥179) and Max US$100 (¥669). Every plan has the
same features and differs only in usage: 300, 4,500 and 18,000 free hosted-model credits every month
and 1 GB, 20 GB and 100 GB of cloud storage for memory, skills and support logs; see <https://openskydive.bot/pricing.html?utm_source=github&utm_medium=readme>.
Connecting an agent over MCP is free on every plan and uses no credits. The sign-in flow and server
API are in [docs/account.md](docs/account.md).

### How long does US$1 / ¥10 last?

Measured active minutes (time the agent is working; idle costs nothing, ±20 %). Hosted rows use production
cached-rate billing at the Starter plan rate (US$1.9 / ¥12.9 = 300 credits); own-key rows use official list prices.
Full method and footnotes: [docs/usage-cost.md](docs/usage-cost.md).

| Route / model | US$1 lasts about | ¥10 lasts about | One everyday task | Tasks done |
|---|---|---|---|---|
| Your own agent over MCP / local model | Free | Free | Free | — |
| Mars-1.8 Ember (hosted) | 15–20 min | 20–30 min | ~1.2 credits | 9/10 |
| Mars-2.0 Flare (hosted, default) | 7.5–11 min | 11–17 min | ~4.6 credits | 10/10 |
| Mars-2.0 Blaze (hosted) | 3.5–5.5 min | 5.5–8 min | ~9.8 credits | 10/10 |
| Mars-Live (hosted live video) | ~2 min | ~3 min | ~5 credits | not re-measured |
| DeepSeek V4.1 Flash (own key, peak; 2× off-peak) | 50–75 min | 75–110 min | ~¥0.02 | 10/10 |
| Doubao Seed 2.1 Lite (own key) | 50–80 min | 80–120 min | ~¥0.02 | 10/10 |
| Doubao Seed 2.2 Turbo (own key) | 40–60 min | 60–85 min | ~¥0.04 | 10/10 |
| Gemini 3.5 Flash-Lite (own key) | 45–65 min | 65–95 min | ~¥0.02 | 10/10 |
| Doubao Seed 2.1 Pro (own key) | 20–30 min | 30–45 min | ~¥0.05 | 10/10 |

Every model except Mars-Live was measured on 2026-12-23 with the same OpenSkydive 0.1.39 service, 10 runs each.

## Tools

- `observe {app, screenshot?, ocr?}`: full accessibility tree, with element indices for `act`. When the tree
  has no content (WeChat, canvases) it adds the window's text, recognized on the Mac, with click pixels.
- `act {app, steps, until?, timeout_ms?, screenshot?, static_layout?}`: steps run in order. Each step is
  `{click: index | [x, y]}`, `{type}`, `{key}`, `{scroll: {target, direction, pages}}`,
  `{drag}`, `{strokes}`, `{draw}`, `{locate_click: description}` or `{wait: condition}`. A condition is `{ax_contains}`, `{ax_absent}`,
  `{screen_changed: true}` or `{vision: question}`. Always follow a `locate_click` with a wait: vision
  answers are leads, not proof.
- WeChat. Mac WeChat 4.x logged the account out ("For account security, log in again.") 0.65 s after
  a key posted to its process in the background, and logging back in needs the phone. The same input
  posted as HID events with WeChat in front sent messages and kept the session. So a WeChat plan runs
  in the foreground (`src/frontplan.js`, `src/executor/front-input.js`): at its first input step
  WeChat comes to the front; each click, key and paste is posted only while WeChat is still the front
  app; text goes in through the clipboard (one cmd+V, so an input method does not take it as pinyin);
  afterwards the clipboard, the pointer and the previous front app come back. Such a plan takes only
  `{click: [x, y]}`, `{locate_click}`, `{type}`, `{key}` and `{wait}`; any other step refuses
  it before anything runs (`src/keyguard.js`). macOS only; elsewhere WeChat stays read-only.
  WeChat can also block every screenshot of its windows (it sets their sharing type to none), so
  nothing on screen tells which chat is open. A chat opened as its own window (double-click it in
  the chat list) is titled with the chat's name: `observe` lists those titles, and
  `act {app: "WeChat", window: "<title>", steps}` sends text and keys to that window only, after
  checking before every key that the window still has that title (`src/wintitles.js`). Such a
  plan takes only `{type}`, `{key}` and `{wait}`.
- Drawing. `{strokes: [[[x, y], ...], ...]}` drags in the background, which PencilKit canvases (Notes
  drawings, Markup, Freeform) take as taps. `{draw: [[[x, y], ...], ...]}` draws the same polylines,
  in window screenshot pixels, with the real mouse: the app comes to the front, each line is posted
  as HID events (`src/executor/pen.js`), then the pointer and the previous front app come back. Use
  it only when the user asks for a picture; a delegated run refuses it otherwise.

## Built-in agent

The HUD sends a plain-language instruction and OpenSkydive carries it out itself (`src/agent/`). A
planner loop runs on any OpenAI-compatible chat model with tool calling: local Qwen4 on oMLX by
default, or Ollama, LM Studio, vLLM, llama.cpp or a hosted open-model gateway.

- **Streaming throughout.** Model text streams to the HUD. Each tool call runs the moment its
  arguments are complete, while the model is still writing the next one.
- **Interrupt and steer.** A new message cancels the running model stream and the running step, then
  the agent replans with it. Stop ends the run within milliseconds.
- **Small tools, strict schemas.** `observe`, `click` (element index, description or pixels),
  `type_text`, `press_key`, `scroll`, `wait_for` and `open_app` each map to one engine plan. The
  arguments are validated before anything runs. Every result lists what changed on screen since the
  model last looked.
- **Its own settings on request.** "Open settings" ("打开设置界面") without another app named means
  OpenSkydive's own Settings window: the planner gets `open_settings` once the user mentions settings,
  and an attached Claude Code decider has it too. It opens `openskydive://settings`.
- **A command bar sized by voice.** "把这个输入框变小一点" or "make the bar bigger" scales the command
  bar, its answer card and task rows in proportion, text and size together, and keeps the size. The
  planner gets `resize_bar` once the user speaks about size; it opens `openskydive://scale`. In the bar,
  ⌘- / ⌘= / ⌘0 do the same, and Settings › General has a slider (70% to 160%).
- **Front only on request.** `activate_app` brings an app to the front. The model is offered it only
  after the user asks for that in words ("bring Calculator to the front", "把计算器切到前台"); otherwise
  every app stays in the background and an unrequested call is refused.
- **Drawing needs a planner that can design a figure.** Once the user asks for a picture ("画", "draw",
  "sketch"), a hosted planner gets the `draw` tool and a note on how to draw. A local planner does
  not: it answers that drawing needs Claude deciding the command bar (`openskydive claude`) or a
  hosted model. A provider's `canDraw` overrides this.
- **Success comes only from tool results.** A turn without tool calls is the answer. Text the model
  writes is never treated as an action.

The HTTP API, its events, the agent settings and multi-target grounding are described in
[docs/built-in-agent.md](docs/built-in-agent.md).

## Documentation

- [Reproduce the README demos](docs/reproduce-demos.md) — install steps, prompts and five-cursor Excel script
- [Benchmarks and methodology](docs/benchmarks.md) — every published metric, raw results and how to rerun
- [Built-in agent & HTTP API](docs/built-in-agent.md) — `/agent`, `/agent/steer`, `/agent/stop`, SSE events and Live video
- [Task API (`POST /agent/task`)](docs/agent-task.md) — scoped multi-step tasks with confirmation gates
- [Vision models](docs/models.md) — local Qwen4, Ollama, LM Studio, OpenRouter and coordinate conventions
- [Relay providers (中转站)](docs/relay-providers.md) — any OpenAI- or Anthropic-format relay: add, test, switch and fail over in Settings or by an agent over MCP
- [macOS native executor](docs/native-executor.md) — `OpenSkydiveNative.app` architecture and known exceptions
- [Windows 11 executor](docs/windows-executor.md) — `openskydive-native.exe` contract and current limits
- [Account and hosted plans](docs/account.md) — sign-in flow, device tokens, logs and server API
- [Usage cost (US$1 / ¥10)](docs/usage-cost.md) — measured active minutes for hosted models and own API keys
- [Run traces](docs/run-traces.md) & [usage log](docs/usage-log.md) — debugging runs and inspecting activity
- [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md) · [Notice](NOTICE.md)

## Roadmap

- [ ] macOS app: menu bar, permission onboarding, settings, the service under the app's own signature
- [ ] Control HUD: hotkey-summoned "talk or type" bar, listening state, stop, interrupt and steer, cursor companion
- [x] Built-in agent loop for the HUD on configurable local, open or streaming models
- [x] Multi-target grounding in one request
- [x] Native macOS executor without the ChatGPT app (default; Electron apps still to do)

## Contributing

Outside contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## License

MIT. See [LICENSE](LICENSE).
