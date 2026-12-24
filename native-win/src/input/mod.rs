//! Background input: click, drag, scroll, type, key (docs/windows-executor.md, "Operations").
//! The method order per surface comes from the input spike (docs/windows-input-spike.md):
//! posted messages for classic Win32 and DirectUI windows, MSAA for XAML clicks, WM_CHAR for
//! text. Never SendInput, SetCursorPos, SetForegroundWindow, UIA SetFocus or UIA pattern calls
//! (the latter bring the target to the front); what cannot be done in the background answers
//! `needs-focus: <why>`.

mod brief_focus;
mod coords;
mod cover;
mod keyname;
mod msaa;
mod post;
mod send;
mod surface;

use brief_focus::BriefOpts;
use keyname::{Key, Mod};
use serde_json::{Map, Value};
use surface::{child_at, focus_of, hwnd, kind, Kind};
use windows::Win32::Foundation::HWND;
use windows::Win32::UI::Accessibility::IUIAutomationElement;

#[derive(Clone, Copy, Debug, Default)]
pub struct Opts {
    pub foreground_fallback: bool,
    pub allow_terminal: bool,
}

fn should_fallback(opts: Opts, r: &Reply) -> bool {
    opts.foreground_fallback && matches!(r, Err(e) if e.starts_with("needs-focus:"))
}

/// The target window: HWND, owner pid and its DWM extended frame bounds (x, y, w, h) in
/// physical pixels, the same rect `window` reports and frames cover.
pub struct Win {
    pub hwnd: isize,
    pub pid: u32,
    pub rect: (i32, i32, i32, i32),
    pub image: String,
}

pub type Reply = Result<Map<String, Value>, String>;

fn done(via: &str, note: String) -> Reply {
    let mut m = Map::new();
    m.insert("via".into(), Value::String(via.into()));
    if !note.is_empty() {
        m.insert("note".into(), Value::String(note));
    }
    Ok(m)
}

/// Adds what covered the point to a successful reply (input/cover.rs).
fn noted(r: Reply, covered: Option<String>) -> Reply {
    let mut m = r?;
    if let Some(c) = covered {
        m.insert("covered".into(), Value::String(c));
    }
    Ok(m)
}

/// What covers the point, for every surface but XAML, whose MSAA actions do not go through the mouse.
fn cover_of(win: &Win, k: Kind, (x, y): (i32, i32)) -> Result<Option<String>, String> {
    if k == Kind::Xaml {
        Ok(None)
    } else {
        cover::check(win, x, y)
    }
}

fn mods_of(names: &[String]) -> Result<Vec<Mod>, String> {
    names.iter().map(|n| keyname::modifier(n).ok_or_else(|| format!("invalid-args: unknown modifier: {n}"))).collect()
}

fn element_centre(el: &IUIAutomationElement) -> Result<(i32, i32), String> {
    let r = unsafe { el.CurrentBoundingRectangle() }.map_err(|e| format!("not-found: element is gone ({e})"))?;
    if r.right <= r.left || r.bottom <= r.top {
        return Err("not-found: element has no area on screen".into());
    }
    Ok(((r.left + r.right) / 2, (r.top + r.bottom) / 2))
}

pub fn click_element(el: &IUIAutomationElement, win: &Win, button: &str, count: u32, opts: Opts) -> Reply {
    let p = element_centre(el)?;
    click_screen(win, p, button, count, 22, &[], opts)
}

pub fn click_point(
    win: &Win, size: Option<(f64, f64)>, pt: (f64, f64), button: &str, count: u32, hold_ms: u32, mods: &[String], opts: Opts,
) -> Reply {
    let p = coords::to_screen(win.rect, size, pt)?;
    click_screen(win, p, button, count, hold_ms, &mods_of(mods)?, opts)
}

fn click_screen(win: &Win, (x, y): (i32, i32), button: &str, count: u32, hold: u32, mods: &[Mod], opts: Opts) -> Reply {
    let top = hwnd(win.hwnd);
    let target = child_at(top, x, y);
    let covered = cover_of(win, kind(target), (x, y))?;
    let r = click_at(win, target, (x, y), button, count, hold, mods, opts);
    if should_fallback(opts, &r) {
        return brief_focus::click(win, (x, y), button, count, hold, mods, BriefOpts { allow_terminal: opts.allow_terminal, fallback: true });
    }
    noted(r, covered)
}

fn click_at(win: &Win, target: HWND, (x, y): (i32, i32), button: &str, count: u32, hold: u32, mods: &[Mod], opts: Opts) -> Reply {
    let top = hwnd(win.hwnd);
    match kind(target) {
        Kind::Message => {
            post::click(target, x, y, button, count, hold, mods)?;
            done("message", surface::class(target))
        }
        Kind::Xaml => {
            if button != "left" || count != 1 || !mods.is_empty() || hold > 1000 {
                return Err("needs-focus: XAML windows take only a plain left click in the background (through MSAA)".into());
            }
            let r = msaa::click(target, x, y).or_else(|e| if target != top { msaa::click(top, x, y) } else { Err(e) });
            match r {
                Ok(what) => done("msaa", what),
                Err(e) => Err(format!("needs-focus: XAML ignores background mouse messages and MSAA found no action ({e})")),
            }
        }
        Kind::Chromium => brief_focus::click(win, (x, y), button, count, hold, mods, BriefOpts { allow_terminal: opts.allow_terminal, fallback: false }),
    }
}

pub fn drag(win: &Win, size: Option<(f64, f64)>, from: (f64, f64), to: (f64, f64), mods: &[String], opts: Opts) -> Reply {
    let a = coords::to_screen(win.rect, size, from)?;
    let b = coords::to_screen(win.rect, size, to)?;
    let parsed_mods = mods_of(mods)?;
    let target = child_at(hwnd(win.hwnd), a.0, a.1);
    let covered = cover_of(win, kind(target), a)?;
    let r = match kind(target) {
        Kind::Message => post::drag(target, a, b, &parsed_mods).and_then(|_| done("message", surface::class(target))),
        Kind::Xaml => Err("needs-focus: XAML windows ignore background drags".into()),
        Kind::Chromium => brief_focus::drag(win, a, b, &parsed_mods, BriefOpts { allow_terminal: opts.allow_terminal, fallback: false }),
    };
    if should_fallback(opts, &r) {
        return brief_focus::drag(win, a, b, &parsed_mods, BriefOpts { allow_terminal: opts.allow_terminal, fallback: true });
    }
    noted(r, covered)
}

pub fn scroll_element(el: &IUIAutomationElement, win: &Win, direction: &str, pages: f64, opts: Opts) -> Reply {
    let p = element_centre(el)?;
    scroll_screen(win, p, direction, pages, opts)
}

pub fn scroll_point(win: &Win, size: Option<(f64, f64)>, pt: (f64, f64), direction: &str, pages: f64, opts: Opts) -> Reply {
    let p = coords::to_screen(win.rect, size, pt)?;
    scroll_screen(win, p, direction, pages, opts)
}

fn scroll_screen(win: &Win, (x, y): (i32, i32), direction: &str, pages: f64, opts: Opts) -> Reply {
    let target = child_at(hwnd(win.hwnd), x, y);
    let notches = (pages.abs() * 5.0).round().clamp(1.0, 100.0) as u32;
    let covered = cover_of(win, kind(target), (x, y))?;
    let r = match kind(target) {
        Kind::Message => post::wheel(target, x, y, direction, notches)
            .and_then(|_| done("message", format!("{notches} wheel notches to {}", surface::class(target)))),
        Kind::Xaml => Err("needs-focus: XAML windows ignore background wheel messages".into()),
        Kind::Chromium => brief_focus::scroll(win, (x, y), direction, notches, BriefOpts { allow_terminal: opts.allow_terminal, fallback: false }),
    };
    if should_fallback(opts, &r) {
        return brief_focus::scroll(win, (x, y), direction, notches, BriefOpts { allow_terminal: opts.allow_terminal, fallback: true });
    }
    noted(r, covered)
}

pub fn type_text(win: &Win, text: &str, opts: Opts) -> Reply {
    let f = focus_of(hwnd(win.hwnd));
    let r = match kind(f) {
        Kind::Chromium => brief_focus::type_text(win, text, BriefOpts { allow_terminal: opts.allow_terminal, fallback: false }),
        k => {
            if k == Kind::Xaml && text.contains(['\n', '\t']) {
                Err("needs-focus: XAML windows ignore background Return and Tab keys".into())
            } else {
                post::text(f, text).and_then(|_| done("message", surface::class(f)))
            }
        }
    };
    if should_fallback(opts, &r) {
        return brief_focus::type_text(win, text, BriefOpts { allow_terminal: opts.allow_terminal, fallback: true });
    }
    r
}

pub fn key(win: &Win, spec: &str, opts: Opts) -> Reply {
    let s = keyname::parse(spec)?;
    if s.mods.contains(&Mod::Win) || s.key == Key::Vk(0x5B, true) {
        let err: Reply = Err("needs-focus: the Windows key acts only through real input".into());
        if should_fallback(opts, &err) {
            return brief_focus::key(win, &s, BriefOpts { allow_terminal: opts.allow_terminal, fallback: true });
        }
        return err;
    }
    let f = focus_of(hwnd(win.hwnd));
    let r = match kind(f) {
        Kind::Chromium => brief_focus::key(win, &s, BriefOpts { allow_terminal: opts.allow_terminal, fallback: false }),
        Kind::Xaml => {
            // XAML reads characters from WM_CHAR but ignores posted key-down messages
            let c = match (s.mods.is_empty(), s.key) {
                (true, Key::Char(c)) => Some(c),
                (true, Key::Vk(v, false)) if (0x30..=0x39).contains(&v) || (0x41..=0x5A).contains(&v) => {
                    Some((v as u8 as char).to_ascii_lowercase())
                }
                _ => None,
            };
            match c {
                Some(ch) => post::text(f, &ch.to_string()).and_then(|_| done("message", format!("WM_CHAR to {}", surface::class(f)))),
                None => Err(format!("needs-focus: XAML windows ignore background key presses ({spec})")),
            }
        }
        Kind::Message => post::key(f, &s).and_then(|_| done("message", surface::class(f))),
    };
    if should_fallback(opts, &r) {
        return brief_focus::key(win, &s, BriefOpts { allow_terminal: opts.allow_terminal, fallback: true });
    }
    r
}

/// Every op releases what it pressed before it returns, so nothing is held here.
pub fn reset() {}
