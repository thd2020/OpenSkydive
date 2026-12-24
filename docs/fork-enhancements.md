# Fork enhancements (`thd2020/OpenSkydive`)

**2026-12-24:** Added an editable app blacklist (`app-blacklist.json`), an editable terminal command blacklist (`terminal-blacklist.json`), automatic brief-focus foreground fallback on Windows, and a scheduled upstream sync workflow.

## 1. Editable app blacklist (blacklist model, not whitelist)

Upstream OpenSkydive hardcodes a static blocklist of desktop apps (remote desktop clients, password managers, Internet Explorer, etc.). This fork replaces that with an editable blacklist preset: **any desktop app not enabled in `app-blacklist.json` is allowed.**

- **Preset file:** auto-created on first use next to `config.json`:
  - Windows: `%APPDATA%\OpenSkydive\app-blacklist.json`
  - macOS: `~/.config/openskydive/app-blacklist.json`
  - Override path with `OPENSKYDIVE_APP_BLACKLIST` or `appControl.blacklistFile` in `config.json`.
- **Defaults:** Remote desktop (`mstsc.exe`, `msrdc.exe`, `anydesk.exe`, `teamviewer.exe`), `iexplore.exe`, and `Codex` are unlocked out of the box; password managers are restrained by default and can be toggled with `enabled: false`. Add any app you want restrained to `rules[]` — changes hot-reload on the next action.
- **Modes** (`appControl.mode` in `config.json` or `OPENSKYDIVE_APP_MODE`): `"blacklist"` (default) or `"strict"` (restore upstream hardcoded blocklist).
- **OS authentication / UAC prompts stay blocked:** `consent.exe`, `logonui.exe`, `credentialuibroker.exe`, and `lockapp.exe` remain permanently blocked in both JS and `native-win` (Windows Secure Desktop / `SYSTEM` integrity also prevents even elevated Admin processes from driving UAC prompts).

## 2. Editable terminal command blacklist

Upstream OpenSkydive blocks all terminal apps unconditionally. This fork replaces that blanket block with an editable blacklist preset so terminals (`cmd.exe`, `powershell.exe`, `pwsh.exe`, `WindowsTerminal.exe`, `wt.exe`, `Terminal`, `iTerm2`, etc.) can run ordinary commands while still blocking destructive ones.

- **Preset file:** auto-created on first use next to `config.json`:
  - Windows: `%APPDATA%\OpenSkydive\terminal-blacklist.json`
  - macOS: `~/.config/openskydive/terminal-blacklist.json`
  - Override path with `OPENSKYDIVE_TERMINAL_BLACKLIST` or `terminalControl.blacklistFile` in `config.json`.
- **Hot-reloaded:** edit the JSON file at any time; changes take effect on the next action with no restart.
- **Modes** (`terminalControl.mode` in `config.json` or `OPENSKYDIVE_TERMINAL_MODE`):
  - `"blacklist"` (default): allow terminals, refuse any command matching an enabled rule in `terminal-blacklist.json` (including commands split across consecutive `type` / `key` plan steps). Set `enabled: false` on any rule in `terminal-blacklist.json` (or add its ID to `terminalControl.disabledRuleIds` in `config.json`) to loosen it, or append custom rules.
  - `"strict"`: restore upstream blanket terminal blocking.
  - `"allow_all"`: allow all terminal commands (use with caution).
- **Fail-closed:** if `terminal-blacklist.json` contains invalid JSON, all terminal input is refused until the file is fixed.

## 3. Automatic foreground fallback on Windows

Upstream `native-win` refuses input with `needs-focus:` whenever background window messages or MSAA cannot drive a surface (for example, XAML scroll/drag/Return/shortcuts or Win-key combos).

This fork keeps background input first, and automatically retries via brief foreground focus (`SendInput`, restoring cursor position and previous foreground window afterward) whenever background input returns `needs-focus:`.

- **Default:** enabled (`route: "brief-focus-fallback"`, `focusTaken: true`, `focusRestored: true|false`).
- **Disable:** set `"executor": { "foregroundFallback": false }` in `config.json`, or set `OPENSKYDIVE_FOREGROUND_FALLBACK=0`.

## 4. Scheduled upstream sync

`.github/workflows/sync-upstream.yml` runs every 3 days (and via manual **Run workflow**) to merge `Mars-CRM-Agent/OpenSkydive@main`:

- If the merge is clean and the fork's core test suite passes, it pushes directly to `main`.
- If there are merge conflicts or test failures, it opens a PR from `sync/upstream-YYYYMMDD` for manual resolution.
