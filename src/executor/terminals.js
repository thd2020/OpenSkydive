// Editable terminal safety policy (fork customization): loosens the blanket terminal block by
// allowing terminal control while refusing dangerous commands matched by an editable JSON blacklist
// preset (`terminal-blacklist.json` next to `config.json`, or OPENSKYDIVE_TERMINAL_BLACKLIST).
// Re-reads both `config.json` and the blacklist file whenever mtime/size changes; fails closed if
// the blacklist file exists but contains invalid JSON.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { platform } from "../platform/index.js";

export const TERMINAL_MODES = ["blacklist", "strict", "allow_all"];

export const DEFAULT_TERMINAL_BLACKLIST = Object.freeze({
  version: 1,
  preset: "default",
  description:
    "Editable blacklist of dangerous terminal commands refused by OpenSkydive. Set enabled=false to allow a rule, edit pattern/flags, or add new entries. Changes apply on the very next command.",
  rules: [
    {
      id: "rm-rf-critical",
      enabled: true,
      pattern: "(?:^|[;&|\\s])rm\\s+(?:-[a-zA-Z]*r[a-zA-Z]*f|-[a-zA-Z]*f[a-zA-Z]*r|--recursive\\s+--force|--force\\s+--recursive)[^\\n;&|]*\\s+(?:\\/(?:\\*|\\s|$|[;&|])|~(?:\\/|\\s|$)|\\$HOME\\b|[A-Za-z]:\\\\(?:\\*|\\s|$)|\\.(?:\\s|$|[;&|])|\\*(?:\\s|$|[;&|]))",
      flags: "i",
      reason: "recursive force deletion of root, home, drive root, or wildcard target",
    },
    {
      id: "win-delete-critical",
      enabled: true,
      pattern: "\\b(?:Remove-Item|ri|rd|rmdir|del|erase)\\b[^\\n;&|]*(?:-(?:Recurse|Force)|\\/[sq])[^\\n;&|]*(?:[A-Za-z]:\\\\(?:Windows|Users|Program Files|\\*|\\s|$)|\\$env:USERPROFILE\\b|\\$HOME\\b)",
      flags: "i",
      reason: "destructive recursive Windows deletion on system, user profile, or drive root",
    },
    {
      id: "disk-format-wipe",
      enabled: true,
      pattern: "(?:^|[;&|\\s])(?:format\\s+[a-z]:|diskpart\\b|mkfs(?:\\.[a-z0-9]+)?\\b|bcdedit\\b|cipher\\s+\\/w|Clear-Disk\\b|Format-Volume\\b|dd\\s+[^\\n;&|]*\\bof=\\/dev\\/)",
      flags: "i",
      reason: "disk formatting, partition editing, boot config tampering, or raw block device write",
    },
    {
      id: "system-power",
      enabled: true,
      pattern: "(?:^|[;&|\\s])(?:shutdown\\b|reboot\\b|poweroff\\b|halt\\b|init\\s+[06]\\b|Stop-Computer\\b|Restart-Computer\\b)",
      flags: "i",
      reason: "system shutdown or reboot command",
    },
    {
      id: "registry-destructive",
      enabled: true,
      pattern: "\\b(?:reg\\s+delete\\s+HK(?:LM|CR|U|CC)|Remove-Item\\b[^\\n;&|]*\\bHKLM:)",
      flags: "i",
      reason: "destructive Windows Registry deletion",
    },
    {
      id: "remote-pipe-exec",
      enabled: true,
      pattern: "\\b(?:curl|wget|irm|iwr|Invoke-RestMethod|Invoke-WebRequest)\\b[^\\n|]*\\|\\s*(?:sh|bash|zsh|cmd|powershell|pwsh|iex|Invoke-Expression)\\b",
      flags: "i",
      reason: "piping remote downloaded content directly into a shell interpreter",
    },
    {
      id: "encoded-powershell",
      enabled: true,
      pattern: "\\b(?:powershell|pwsh)(?:\\.exe)?\\b[^\\n;&|]*\\s-(?:enc|encodedcommand|e)\\s+[A-Za-z0-9+/=]{16,}",
      flags: "i",
      reason: "obfuscated base64-encoded PowerShell execution",
    },
    {
      id: "chmod-chown-root",
      enabled: true,
      pattern: "\\b(?:chmod|chown)\\b[^\\n;&|]*\\s-R\\b[^\\n;&|]*\\s+\\/(?:\\s|$|[;&|])",
      flags: "i",
      reason: "recursive permission or ownership change on filesystem root",
    },
    {
      id: "fork-bomb",
      enabled: true,
      pattern: ":\\(\\)\\s*\\{[^}]*\\|[^}]*&\\s*\\}\\s*;?\\s*:",
      flags: "",
      reason: "shell fork bomb",
    },
    {
      id: "cred-or-shadow-tamper",
      enabled: true,
      pattern: "\\b(?:mimikatz|sekurlsa|vssadmin\\s+delete\\s+shadows|wbadmin\\s+delete\\s+catalog|ntdsutil\\b|procdump\\b[^\\n;&|]*lsass)",
      flags: "i",
      reason: "credential dumping or Volume Shadow Copy destruction",
    },
    {
      id: "eventlog-wipe",
      enabled: true,
      pattern: "\\b(?:wevtutil\\s+cl|Clear-EventLog)\\b",
      flags: "i",
      reason: "clearing Windows event logs",
    },
    {
      id: "security-disable",
      enabled: true,
      pattern: "(?:Set-MpPreference\\b[^\\n;&|]*DisableRealtimeMonitoring|netsh\\s+advfirewall\\s+set\\s+[^\\n;&|]*state\\s+off)",
      flags: "i",
      reason: "disabling Windows Defender or Windows Firewall",
    },
  ],
});

let cfgCache = { file: null, mtimeMs: -1, size: -1, doc: {} };
let listCache = { file: null, mtimeMs: -1, size: -1, rules: null, error: null };

function readConfigDoc(file) {
  let st;
  try { st = statSync(file); } catch { cfgCache = { file, mtimeMs: -1, size: -1, doc: {} }; return cfgCache.doc; }
  if (cfgCache.file === file && cfgCache.mtimeMs === st.mtimeMs && cfgCache.size === st.size) return cfgCache.doc;
  let doc = {};
  try {
    doc = JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, "")) ?? {};
  } catch {
    doc = { __unreadable: true };
  }
  cfgCache = { file, mtimeMs: st.mtimeMs, size: st.size, doc };
  return doc;
}

export function terminalPolicy(env = process.env, configFile = platform.configFile(env)) {
  const doc = readConfigDoc(configFile);
  if (doc.__unreadable) {
    return { mode: "strict", blacklistFile: join(dirname(configFile), "terminal-blacklist.json"), error: `unreadable config ${configFile}` };
  }
  const tc = doc.terminalControl && typeof doc.terminalControl === "object" ? doc.terminalControl : {};
  const rawMode = String(env.OPENSKYDIVE_TERMINAL_MODE ?? tc.mode ?? "blacklist").trim().toLowerCase();
  const mode = TERMINAL_MODES.includes(rawMode) ? rawMode : "strict";
  const blacklistFile = env.OPENSKYDIVE_TERMINAL_BLACKLIST || tc.blacklistFile || join(dirname(configFile), "terminal-blacklist.json");
  const disabledIds = new Set(Array.isArray(tc.disabledRuleIds) ? tc.disabledRuleIds.map(String) : []);
  const extraRules = Array.isArray(tc.extraRules) ? tc.extraRules : [];
  return { mode, blacklistFile, disabledIds, extraRules, error: null };
}

export function ensureTerminalBlacklistFile(file = terminalPolicy().blacklistFile) {
  if (existsSync(file)) return file;
  try {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, `${JSON.stringify(DEFAULT_TERMINAL_BLACKLIST, null, 2)}\n`, "utf8");
  } catch { /* read-only dir: fall back to in-memory preset */ }
  return file;
}

function compileRules(rawRules, disabledIds = new Set()) {
  const out = [];
  for (const r of rawRules) {
    if (!r || typeof r !== "object" || r.enabled === false) continue;
    const id = String(r.id || r.pattern || "custom-rule");
    if (disabledIds.has(id)) continue;
    if (typeof r.pattern !== "string" || !r.pattern) continue;
    const flags = typeof r.flags === "string" ? r.flags.replace(/[^gimsuy]/g, "") : "i";
    out.push({ id, regex: new RegExp(r.pattern, flags), reason: String(r.reason || "matches terminal command blacklist") });
  }
  return out;
}

export function loadTerminalBlacklist(policy = terminalPolicy(), { seed = true } = {}) {
  const file = policy.blacklistFile;
  if (seed && !existsSync(file)) ensureTerminalBlacklistFile(file);
  let st;
  try { st = statSync(file); } catch {
    const rules = compileRules([...DEFAULT_TERMINAL_BLACKLIST.rules, ...(policy.extraRules ?? [])], policy.disabledIds);
    return { file, rules, error: null };
  }
  if (listCache.file !== file || listCache.mtimeMs !== st.mtimeMs || listCache.size !== st.size) {
    try {
      const parsed = JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
      const raw = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.rules) ? parsed.rules : null;
      if (!raw) throw new Error("expected a JSON array or an object with a rules array");
      listCache = { file, mtimeMs: st.mtimeMs, size: st.size, rules: raw, error: null };
    } catch (e) {
      listCache = { file, mtimeMs: st.mtimeMs, size: st.size, rules: null, error: `invalid terminal blacklist ${file}: ${e.message}` };
    }
  }
  if (listCache.error) return { file, rules: null, error: listCache.error };
  try {
    const rules = compileRules([...listCache.rules, ...(policy.extraRules ?? [])], policy.disabledIds);
    return { file, rules, error: null };
  } catch (e) {
    return { file, rules: null, error: `invalid regex in terminal blacklist ${file}: ${e.message}` };
  }
}

export function clearTerminalCache() {
  cfgCache = { file: null, mtimeMs: -1, size: -1, doc: {} };
  listCache = { file: null, mtimeMs: -1, size: -1, rules: null, error: null };
}

// True when `hit` is a terminal and the active policy permits terminals (blacklist or allow_all).
export function terminalAllowed(hit, env = process.env) {
  if (hit?.kind !== "terminal") return false;
  const p = terminalPolicy(env);
  if (p.mode === "strict") return false;
  if (p.mode === "allow_all") return true;
  const loaded = loadTerminalBlacklist(p, { seed: false });
  return !loaded.error;
}

export class TerminalCommandBlockedError extends Error {
  constructor({ app, rule, snippet, blacklistFile }) {
    super(
      `high-risk: blocked dangerous terminal command in ${app} by rule "${rule.id}" (${rule.reason}): ${JSON.stringify(snippet)}. ` +
      `Edit ${blacklistFile} to customize the terminal blacklist preset.`
    );
    this.code = "terminal_blacklist";
    this.rule = rule.id;
    this.blacklistFile = blacklistFile;
  }
}

export function matchDangerousCommand(text, policy = terminalPolicy()) {
  if (policy.mode === "allow_all") return null;
  if (policy.mode === "strict") {
    return { rule: { id: "terminal-strict-mode", reason: "terminal control is set to strict mode" }, snippet: String(text).slice(0, 80), blacklistFile: policy.blacklistFile };
  }
  const loaded = loadTerminalBlacklist(policy);
  if (loaded.error) {
    return { rule: { id: "terminal-blacklist-invalid", reason: loaded.error }, snippet: String(text).slice(0, 80), blacklistFile: loaded.file };
  }
  const raw = String(text ?? "");
  const candidates = [raw, ...raw.split(/\r?\n/)].map((s) => s.trim()).filter(Boolean);
  for (const line of candidates) {
    for (const rule of loaded.rules) {
      const m = rule.regex.exec(line);
      if (m) return { rule, snippet: line.slice(0, 120), blacklistFile: loaded.file };
    }
  }
  return null;
}

export function assertTerminalTextSafe(app, text, env = process.env) {
  const policy = terminalPolicy(env);
  const hit = matchDangerousCommand(text, policy);
  if (hit) throw new TerminalCommandBlockedError({ app, ...hit });
}

// Reconstruct logical command lines typed across a sequence of steps so splitting a dangerous
// command across consecutive {type} / {key} steps cannot bypass the blacklist.
export function terminalPlanRefusal(app, steps = [], env = process.env) {
  const policy = terminalPolicy(env);
  if (policy.mode === "allow_all") return null;
  let buf = "";
  let bufStep = 0;
  const checkBuf = (idx) => {
    if (!buf.trim()) return null;
    const hit = matchDangerousCommand(buf, policy);
    if (!hit) return null;
    const err = new TerminalCommandBlockedError({ app, ...hit });
    return { i: idx, error: err.message, terminalBlocked: { rule: hit.rule.id, reason: hit.rule.reason, blacklistFile: hit.blacklistFile } };
  };
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i];
    if (!s || typeof s !== "object") continue;
    if ("type" in s && typeof s.type === "string") {
      // Check the step's own text first, then the accumulated buffer.
      const direct = matchDangerousCommand(s.type, policy);
      if (direct) {
        const err = new TerminalCommandBlockedError({ app, ...direct });
        return { i, error: err.message, terminalBlocked: { rule: direct.rule.id, reason: direct.rule.reason, blacklistFile: direct.blacklistFile } };
      }
      if (!buf) bufStep = i;
      buf += s.type;
      const joined = checkBuf(i);
      if (joined) return joined;
      if (/[\r\n]/.test(s.type)) buf = s.type.split(/\r?\n/).at(-1) ?? "";
    } else if ("key" in s && typeof s.key === "string") {
      const k = s.key.trim().toLowerCase();
      const rep = Number.isInteger(s.repeat) && s.repeat > 1 ? s.repeat : 1;
      if (k === "return" || k === "enter" || k === "kp_enter") {
        const res = checkBuf(bufStep);
        if (res) return res;
        buf = "";
      } else if (k === "backspace") {
        buf = buf.slice(0, Math.max(0, buf.length - rep));
      } else if (k === "space") {
        if (!buf) bufStep = i;
        buf += " ".repeat(rep);
      } else if (k === "ctrl+c" || k === "control+c" || k === "escape") {
        buf = "";
      } else if (k.length === 1) {
        if (!buf) bufStep = i;
        buf += k.repeat(rep);
        const res = checkBuf(i);
        if (res) return res;
      }
    }
  }
  return checkBuf(bufStep);
}
