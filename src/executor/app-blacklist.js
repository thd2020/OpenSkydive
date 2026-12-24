// Editable app blacklist (fork customization): replaces the hardcoded desktop HIGH_RISK blocklist
// with an editable blacklist preset (`app-blacklist.json` next to `config.json`, or
// OPENSKYDIVE_APP_BLACKLIST). Anything not matched by an enabled entry is allowed (true blacklist,
// not a whitelist). OS elevation, logon, credential, and lock-screen prompts remain permanently
// blocked because Windows Secure Desktop / UIPI and OS access-control boundaries forbid driving them.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { platform } from "../platform/index.js";

export const APP_CONTROL_MODES = ["blacklist", "strict"];

// OS authentication / elevation / lock-screen processes: never unlockable via config.
export const OS_AUTH_PROMPTS = new Set([
  "consent.exe",
  "logonui.exe",
  "credentialuibroker.exe",
  "lockapp.exe",
  "com.apple.usernotificationcenter",
]);

export const DEFAULT_APP_BLACKLIST = Object.freeze({
  version: 1,
  preset: "default",
  description:
    "Editable blacklist of restrained desktop apps. Anything not matched by an enabled rule is allowed. Set enabled=false to allow a group, edit apps[], or add new entries. Changes apply on the next action. OS UAC/logon/lock prompts cannot be unlocked here.",
  rules: [
    {
      id: "password-managers",
      enabled: true,
      kind: "password",
      reason: "password manager (disable this rule only if you accept prompt-injection risk to stored credentials)",
      apps: [
        "1password", "1password.exe", "1password 7", "com.1password.1password",
        "bitwarden", "bitwarden.exe", "com.bitwarden.desktop",
        "keepass", "keepass.exe", "keepassxc", "keepassxc.exe",
        "dashlane", "dashlane.exe",
        "passwords", "com.apple.passwords", "密码", "密碼",
        "keychain access", "com.apple.keychainaccess", "钥匙串访问", "鑰匙圈存取",
      ],
    },
    {
      id: "remote-desktop",
      enabled: false,
      kind: "sensitive",
      reason: "remote desktop / remote control client",
      apps: ["mstsc.exe", "msrdc.exe", "anydesk.exe", "teamviewer.exe"],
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

export function appKeys(app) {
  const raw = String(app ?? "").trim().toLowerCase();
  if (!raw) return [];
  const base = (raw.replace(/[\\/]+$/, "").split(/[\\/]/).pop() ?? "").replace(/\.app$/i, "");
  const stem = base.replace(/\.exe$/i, "");
  const exe = base.endsWith(".exe") ? base : `${base}.exe`;
  return [...new Set([raw, base, stem, exe].filter(Boolean))];
}

export function isOsAuthPrompt(appOrHit) {
  const vals = typeof appOrHit === "string"
    ? appKeys(appOrHit)
    : [...appKeys(appOrHit?.id), ...appKeys(appOrHit?.name)];
  return vals.some((k) => OS_AUTH_PROMPTS.has(k));
}

export function appPolicy(env = process.env, configFile = platform.configFile(env)) {
  const doc = readConfigDoc(configFile);
  if (doc.__unreadable) {
    return { mode: "strict", blacklistFile: join(dirname(configFile), "app-blacklist.json"), error: `unreadable config ${configFile}` };
  }
  const ac = doc.appControl && typeof doc.appControl === "object" ? doc.appControl : {};
  const rawMode = String(env.OPENSKYDIVE_APP_MODE ?? ac.mode ?? "blacklist").trim().toLowerCase();
  const mode = APP_CONTROL_MODES.includes(rawMode) ? rawMode : "strict";
  const blacklistFile = env.OPENSKYDIVE_APP_BLACKLIST || ac.blacklistFile || join(dirname(configFile), "app-blacklist.json");
  const disabledIds = new Set(Array.isArray(ac.disabledRuleIds) ? ac.disabledRuleIds.map(String) : []);
  const extraRules = Array.isArray(ac.extraRules) ? ac.extraRules : [];
  return { mode, blacklistFile, disabledIds, extraRules, error: null };
}

export function ensureAppBlacklistFile(file = appPolicy().blacklistFile) {
  if (existsSync(file)) return file;
  try {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, `${JSON.stringify(DEFAULT_APP_BLACKLIST, null, 2)}\n`, "utf8");
  } catch { /* read-only dir: fall back to in-memory preset */ }
  return file;
}

function compileRules(rawRules, disabledIds = new Set()) {
  const out = [];
  for (const r of rawRules) {
    if (!r || typeof r !== "object" || r.enabled === false) continue;
    const id = String(r.id || "custom-app-rule");
    if (disabledIds.has(id)) continue;
    const apps = Array.isArray(r.apps) ? r.apps : (typeof r.app === "string" ? [r.app] : []);
    const keys = new Set();
    for (const a of apps) for (const k of appKeys(a)) keys.add(k);
    if (!keys.size) continue;
    const kind = ["password", "sensitive"].includes(r.kind) ? r.kind : "sensitive";
    out.push({ id, kind, keys, reason: String(r.reason || "matches app blacklist") });
  }
  return out;
}

export function loadAppBlacklist(policy = appPolicy(), { seed = true } = {}) {
  const file = policy.blacklistFile;
  if (seed && !existsSync(file)) ensureAppBlacklistFile(file);
  let st;
  try { st = statSync(file); } catch {
    const rules = compileRules([...DEFAULT_APP_BLACKLIST.rules, ...(policy.extraRules ?? [])], policy.disabledIds);
    return { file, rules, error: null };
  }
  if (listCache.file === file && listCache.mtimeMs === st.mtimeMs && listCache.size === st.size) {
    if (listCache.error) return { file, rules: [], error: listCache.error };
    const rules = compileRules([...listCache.rawRules, ...(policy.extraRules ?? [])], policy.disabledIds);
    return { file, rules, error: null };
  }
  try {
    const parsed = JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.rules)) {
      throw new Error("expected JSON object with a \"rules\" array");
    }
    const rules = compileRules([...parsed.rules, ...(policy.extraRules ?? [])], policy.disabledIds);
    listCache = { file, mtimeMs: st.mtimeMs, size: st.size, rawRules: parsed.rules, error: null };
    return { file, rules, error: null };
  } catch (e) {
    const error = `invalid app blacklist ${file}: ${e.message}`;
    listCache = { file, mtimeMs: st.mtimeMs, size: st.size, rawRules: [], error };
    return { file, rules: [], error };
  }
}

// Match an arbitrary app name/id/path against the editable app blacklist.
// Returns { id, kind, name, blacklistRule, reason, blacklistFile } when blocked, else null.
export function appBlacklistHit(app, { env = process.env, configFile = platform.configFile(env), seed = true } = {}) {
  const keys = appKeys(app);
  if (!keys.length) return null;
  const policy = appPolicy(env, configFile);
  if (policy.mode === "strict") return null; // strict mode defers to upstream HIGH_RISK
  const loaded = loadAppBlacklist(policy, { seed });
  if (loaded.error) {
    return {
      id: keys[0],
      kind: "sensitive",
      name: String(app).trim(),
      blacklistRule: "invalid-blacklist",
      reason: loaded.error,
      blacklistFile: loaded.file,
    };
  }
  for (const rule of loaded.rules) {
    if (keys.some((k) => rule.keys.has(k))) {
      return {
        id: keys[0],
        kind: rule.kind,
        name: String(app).trim(),
        blacklistRule: rule.id,
        reason: rule.reason,
        blacklistFile: loaded.file,
      };
    }
  }
  return null;
}

// True when a non-terminal hit from upstream HIGH_RISK is allowed under app-blacklist mode.
// Managed browsers are handled by browsers.js; OS auth prompts are NEVER allowed.
export function appAllowed(hit, opts = {}) {
  if (!hit || hit.kind === "terminal") return false;
  if (isOsAuthPrompt(hit)) return false;
  const env = opts.env ?? process.env;
  const configFile = opts.configFile ?? platform.configFile(env);
  const policy = appPolicy(env, configFile);
  if (policy.mode === "strict") return false;
  const loaded = loadAppBlacklist(policy, { seed: opts.seed !== false });
  if (loaded.error) return false;
  const keys = [...new Set([...appKeys(hit.id), ...appKeys(hit.name)])];
  for (const rule of loaded.rules) {
    if (keys.some((k) => rule.keys.has(k))) return false;
  }
  return true;
}

export function clearAppBlacklistCache() {
  cfgCache = { file: null, mtimeMs: -1, size: -1, doc: {} };
  listCache = { file: null, mtimeMs: -1, size: -1, rules: null, error: null };
}
