# Fork enhancements (`thd2020/OpenSkydive`)

**2026-12-24:** Added an editable terminal command blacklist, automatic brief-focus foreground fallback on Windows, and a scheduled upstream sync workflow.

## 1. Editable terminal command blacklist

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
- Password managers, UAC/consent screens, and remote desktop apps remain hard-blocked.

## 2. Automatic foreground fallback on Windows

Upstream `native-win` refuses input with `needs-focus:` whenever background window messages or MSAA cannot drive a surface (for example, XAML scroll/drag/Return/shortcuts or Win-key combos).

This fork keeps background input first, and automatically retries via brief foreground focus (`SendInput`, restoring cursor position and previous foreground window afterward) whenever background input returns `needs-focus:`.

- **Default:** enabled (`route: "brief-focus-fallback"`, `focusTaken: true`, `focusRestored: true|false`).
- **Disable:** set `"executor": { "foregroundFallback": false }` in `config.json`, or set `OPENSKYDIVE_FOREGROUND_FALLBACK=0`.

## 3. Scheduled upstream sync

`.github/workflows/sync-upstream.yml` runs every 3 days (and via manual **Run workflow**) to merge `Mars-CRM-Agent/OpenSkydive@main`:

- If the merge is clean and the fork's core test suite passes, it pushes directly to `main`.
- If there are merge conflicts or test failures, it opens a PR from `sync/upstream-YYYYMMDD` for manual resolution.
