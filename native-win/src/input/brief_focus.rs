//! Brief-focus input for non-high-risk Electron and Chromium apps on Windows
//! (docs/windows-executor.md, docs/windows-input-spike.md).
//! Mirrors the macOS ElectronFocus exception: briefly focus the target window, send real input,
//! restore cursor and previous foreground/focus, and reply `focusTaken: true`, `focusMs`, and
//! `focusRestored` (`false` when the previous foreground is elevated and cannot be given back
//! from medium integrity). High-risk apps (terminals, password managers, consent and remote UI)
//! are always refused. Browsers are not high-risk (issue #65): the service enforces each browser's
//! switch (src/executor/browsers.js) before a request reaches the helper.

use super::keyname::{Mod, Spec};
use super::{send, surface, Reply, Win};
use crate::win::focus;
use serde_json::{Map, Value};
use std::thread::sleep;
use std::time::{Duration, Instant};
use windows::Win32::Foundation::HWND;
use windows::Win32::System::Threading::{AttachThreadInput, GetCurrentThreadId};
use windows::Win32::UI::WindowsAndMessaging::{
    BringWindowToTop, GetForegroundWindow, GetWindowThreadProcessId, IsIconic, SetCursorPos,
    SetForegroundWindow, ShowWindow, SW_RESTORE,
};

/// OS elevation, logon, credential, and lock-screen prompts: always blocked at the helper level
/// (Windows Secure Desktop / UIPI and OS access-control boundary).
const OS_AUTH_PROMPTS: &[&str] = &[
    "consent.exe", "logonui.exe", "credentialuibroker.exe", "lockapp.exe",
];

/// Desktop apps historically blocked upstream: blocked for direct unguarded helper calls,
/// allowed when the JS app-blacklist layer (`src/executor/app-blacklist.js`) explicitly passes
/// `allow_app: true`.
const DESKTOP_HIGH_RISK: &[&str] = &[
    "iexplore.exe",
    "1password.exe", "bitwarden.exe", "keepass.exe", "keepassxc.exe", "dashlane.exe",
    "mstsc.exe", "msrdc.exe", "anydesk.exe", "teamviewer.exe",
];

/// Terminal apps: blocked unless the caller explicitly sets `allow_terminal: true`
/// after passing the editable command blacklist guard (`src/executor/terminals.js`).
const TERMINALS: &[&str] = &[
    "cmd.exe", "powershell.exe", "pwsh.exe", "windowsterminal.exe", "wt.exe", "conhost.exe",
    "openconsole.exe", "mintty.exe", "wsl.exe", "bash.exe", "termius.exe",
];

#[derive(Clone, Copy, Debug, Default)]
pub struct BriefOpts {
    pub allow_terminal: bool,
    pub allow_app: bool,
    pub fallback: bool,
}

fn image_name(image: &str) -> String {
    let lower = image.trim().to_ascii_lowercase();
    lower.rsplit(['\\', '/']).next().unwrap_or(&lower).to_string()
}

pub fn is_os_auth_prompt(image: &str) -> bool {
    OS_AUTH_PROMPTS.contains(&image_name(image).as_str())
}

pub fn is_desktop_high_risk(image: &str) -> bool {
    DESKTOP_HIGH_RISK.contains(&image_name(image).as_str())
}

pub fn is_terminal(image: &str) -> bool {
    TERMINALS.contains(&image_name(image).as_str())
}

#[cfg(test)]
pub fn is_high_risk(image: &str) -> bool {
    is_os_auth_prompt(image) || is_desktop_high_risk(image) || is_terminal(image)
}

pub fn is_blocked(image: &str, allow_terminal: bool, allow_app: bool) -> bool {
    is_os_auth_prompt(image)
        || (!allow_terminal && is_terminal(image))
        || (!allow_app && is_desktop_high_risk(image))
}

fn focus_window(target: HWND) -> bool {
    unsafe {
        if IsIconic(target).as_bool() {
            let _ = ShowWindow(target, SW_RESTORE);
        }
        let me = GetCurrentThreadId();
        for attempt in 0..4 {
            if GetForegroundWindow() == target {
                return true;
            }
            let cur_tid = GetWindowThreadProcessId(GetForegroundWindow(), None);
            let tgt_tid = GetWindowThreadProcessId(target, None);
            let a1 = cur_tid != 0 && cur_tid != me && AttachThreadInput(me, cur_tid, true).as_bool();
            let a2 = tgt_tid != 0 && tgt_tid != me && tgt_tid != cur_tid && AttachThreadInput(me, tgt_tid, true).as_bool();
            if attempt > 0 {
                // Zero-distance mouse move satisfies Windows foreground lock without pressing Alt.
                send::zero_move();
            }
            let _ = SetForegroundWindow(target);
            let _ = BringWindowToTop(target);
            if a2 {
                let _ = AttachThreadInput(me, tgt_tid, false);
            }
            if a1 {
                let _ = AttachThreadInput(me, cur_tid, false);
            }
            if GetForegroundWindow() == target {
                return true;
            }
            sleep(Duration::from_millis(30));
        }
        GetForegroundWindow() == target
    }
}

fn run_brief<F: FnOnce() -> Result<(), String>>(win: &Win, opts: BriefOpts, f: F) -> Reply {
    if is_blocked(&win.image, opts.allow_terminal, opts.allow_app) {
        return Err(format!("needs-focus: {} is high risk (OS auth prompt, terminal, or restrained app); refusing to drive it", win.image));
    }
    // Real input in the foreground: no other request's input or focus check may run meanwhile.
    // The caller holds the gate shared (router_input.rs); this takes it alone, then shares again.
    let _alone = crate::win::shared::GATE.exclusive();
    let top = surface::hwnd(win.hwnd);
    let before = focus::snapshot();
    let already_front = before.foreground == win.hwnd;
    let t0 = Instant::now();

    if !already_front {
        if !focus_window(top) {
            let _ = unsafe { SetCursorPos(before.cursor.0, before.cursor.1) };
            let _ = focus::restore(&before);
            return Err("needs-focus: could not briefly focus target window".into());
        }
        // Chromium renderer needs ~60 ms to register activation; XAML/Win32 fallback settles faster.
        sleep(Duration::from_millis(if opts.fallback { 30 } else { 60 }));
    }

    let op_res = f();
    sleep(Duration::from_millis(if opts.fallback { 30 } else { 50 }));

    let _ = unsafe { SetCursorPos(before.cursor.0, before.cursor.1) };
    let restored = if already_front {
        true
    } else {
        focus::restore(&before);
        sleep(Duration::from_millis(20));
        focus::snapshot().foreground == before.foreground
    };

    let ms = t0.elapsed().as_millis() as u64;
    op_res?;

    let via = if opts.fallback { "brief-focus-fallback" } else { "brief-focus" };
    let mut out = Map::new();
    out.insert("via".into(), Value::String(via.into()));
    out.insert("route".into(), Value::String(via.into()));
    out.insert("focusTaken".into(), Value::Bool(true));
    out.insert("focusMs".into(), Value::Number(ms.into()));
    out.insert("focusRestored".into(), Value::Bool(restored));
    if !restored {
        out.insert("note".into(), Value::String("previous foreground could not be restored (elevated or closed)".into()));
    }
    Ok(out)
}

pub fn click(win: &Win, (x, y): (i32, i32), button: &str, count: u32, hold_ms: u32, mods: &[Mod], opts: BriefOpts) -> Reply {
    run_brief(win, opts, || send::click(x, y, button, count, hold_ms, mods))
}

pub fn drag(win: &Win, from: (i32, i32), to: (i32, i32), mods: &[Mod], opts: BriefOpts) -> Reply {
    run_brief(win, opts, || send::drag(from, to, mods))
}

pub fn scroll(win: &Win, (x, y): (i32, i32), direction: &str, notches: u32, opts: BriefOpts) -> Reply {
    run_brief(win, opts, || send::scroll(x, y, direction, notches))
}

pub fn type_text(win: &Win, text: &str, opts: BriefOpts) -> Reply {
    run_brief(win, opts, || send::text(text))
}

pub fn key(win: &Win, spec: &Spec, opts: BriefOpts) -> Reply {
    run_brief(win, opts, || send::key(spec))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn high_risk_blocks_terminals_and_password_managers_not_browsers() {
        for blocked in ["iexplore.exe", "windowsterminal.exe", "termius.exe", "1password.exe", "keepassxc.exe", "mstsc.exe", "consent.exe"] {
            assert!(is_high_risk(blocked), "{blocked} must be high risk by default");
            assert!(is_blocked(blocked, false, false), "{blocked} must be blocked when unflagged");
        }
        for term in ["cmd.exe", "powershell.exe", "pwsh.exe", "windowsterminal.exe", "wt.exe"] {
            assert!(is_terminal(term), "{term} must be classified as terminal");
            assert!(!is_blocked(term, true, false), "{term} must be allowed when allow_terminal=true");
        }
        for desktop in ["iexplore.exe", "1password.exe", "keepassxc.exe", "mstsc.exe", "anydesk.exe", "teamviewer.exe"] {
            assert!(is_blocked(desktop, true, false), "{desktop} stays blocked without allow_app");
            assert!(!is_blocked(desktop, false, true), "{desktop} is allowed when JS app-blacklist grants allow_app");
        }
        for os_auth in ["consent.exe", "logonui.exe", "credentialuibroker.exe", "lockapp.exe"] {
            assert!(is_blocked(os_auth, true, true), "{os_auth} must NEVER be unblocked even with flags");
        }
        for allowed in ["code.exe", "cursor.exe", "comfyui.exe", "obsidian.exe", "notion.exe", "chrome.exe", "MSEdge.exe", "C:\\Program Files\\Brave\\brave.exe"] {
            assert!(!is_high_risk(allowed), "{allowed} should be allowed");
        }
    }
}
