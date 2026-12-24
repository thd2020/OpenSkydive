//! Input ops: resolve the target window, element and frame size, call the input module, and
//! enforce the focus invariant around it.

use super::apps::ResolvedApp;
use super::args::{bool_of, int_of, mods_of, num_of, point, point_of, size_of, str_of, text_of, Req};
use super::router::{main, Router};
use super::shared::{lock, shared, GATE};
use super::{focus, geom};
use crate::error::{OpError, OpResult};
use crate::input::{self, Win};
use serde_json::Value;

impl Router {
    /// The window the request's pixels were measured on: `window` (an HWND of this app) when
    /// given, else the app's main window; its frame size from `size`, else the last frame.
    fn target(&self, app: &ResolvedApp, req: &Req) -> Result<(Win, Option<(f64, f64)>), OpError> {
        let h = match int_of(req, "window") {
            Some(id) => {
                let h = geom::hwnd_from(id);
                if !geom::is_window(h) || geom::owner_pid(h) != app.pid {
                    return Err(OpError::NotFound(format!("window {id} is gone")));
                }
                h
            }
            None => main(app)?,
        };
        let r = geom::frame_rect(h);
        let win = Win { hwnd: h.0 as isize, pid: app.pid, rect: (r.left, r.top, r.right - r.left, r.bottom - r.top), image: app.image.clone() };
        let size = size_of(req).or_else(|| lock(&shared().frames).get(&win.hwnd).map(|f| f.size));
        Ok((win, size))
    }

    /// One gesture at a time per process (two plans on one app alternate whole), and background
    /// input shares the gate with other apps' input; brief focus takes it alone from inside
    /// (input/brief_focus.rs). Lock order: the process, then the gate (lanes.rs).
    pub(super) fn input(&mut self, op: &str, app: &ResolvedApp, req: &Req) -> OpResult {
        shared().gestures.with(&app.pid, || {
            let _gate = GATE.shared();
            self.input_held(op, app, req)
        })
    }

    fn input_held(&mut self, op: &str, app: &ResolvedApp, req: &Req) -> OpResult {
        let (win, size) = self.target(app, req)?;
        let before = focus::snapshot();
        let result = self.run_input(op, app, req, &win, size);
        let after = focus::snapshot();
        let mut out = result.map_err(OpError::from)?;
        let changed = before.diff(&after);
        if changed.contains(&"foreground") && !out.contains_key("focusTaken") {
            focus::restore(&before);
            out.insert("focusTaken".into(), Value::Bool(true));
        }
        if !changed.is_empty() {
            super::session::log(&format!("{op}: {} changed", changed.join(", ")));
        }
        Ok(out)
    }

    fn run_input(&mut self, op: &str, app: &ResolvedApp, req: &Req, win: &Win, size: Option<(f64, f64)>) -> input::Reply {
        let mods = mods_of(req);
        let opts = input::Opts {
            foreground_fallback: bool_of(req, "foreground_fallback").unwrap_or(true),
            allow_terminal: bool_of(req, "allow_terminal").unwrap_or(false),
            allow_app: bool_of(req, "allow_app").unwrap_or(false),
        };
        match op {
            "click" => {
                let button = str_of(req, "button").unwrap_or("left").to_string();
                let count = int_of(req, "count").unwrap_or(1).clamp(1, 3) as u32;
                let hold = int_of(req, "hold_ms").unwrap_or(22).clamp(0, 5000) as u32;
                if let Some(i) = int_of(req, "target").filter(|_| req.get("target").is_some_and(Value::is_number)) {
                    let el = self.uia().and_then(|u| u.element(app.pid, i)).map_err(|e| e.to_string())?;
                    return input::click_element(&el, win, &button, count, opts);
                }
                let pt = point(req.get("target")).ok_or("invalid-args: click target must be an element index or [x, y]")?;
                input::click_point(win, size, pt, &button, count, hold, &mods, opts)
            }
            "drag" => {
                let from = point_of(req, "from").map_err(|e| e.to_string())?;
                let to = point_of(req, "to").map_err(|e| e.to_string())?;
                input::drag(win, size, from, to, &mods, opts)
            }
            "scroll" => {
                let dir = str_of(req, "direction").unwrap_or("down").to_string();
                let pages = num_of(req, "pages").unwrap_or(1.0);
                if let Some(i) = int_of(req, "target").filter(|_| req.get("target").is_some_and(Value::is_number)) {
                    let el = self.uia().and_then(|u| u.element(app.pid, i)).map_err(|e| e.to_string())?;
                    return input::scroll_element(&el, win, &dir, pages, opts);
                }
                let pt = point(req.get("target")).ok_or("invalid-args: scroll target must be an element index or [x, y]")?;
                input::scroll_point(win, size, pt, &dir, pages, opts)
            }
            "type" => input::type_text(win, &text_of(req, "text").map_err(|e| e.to_string())?, opts),
            "key" => input::key(win, &text_of(req, "key").map_err(|e| e.to_string())?, opts),
            _ => Err(format!("invalid-args: unknown op: {op}")),
        }
    }
}
