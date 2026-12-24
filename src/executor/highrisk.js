// High-risk apps (approvals.js HIGH_RISK: browsers, password managers, terminals, consent and remote
// control UI) are not controlled: no click, key, text, scroll, drag or drawing reaches them on
// any executor backend. Reading them (observe) stays allowed, and so do starting (open_app) and quitting
// them as their Quit menu does (quit_app, `quit` op): neither sends input into the app. The check runs at both entries: a plan
// on such an app is refused before its first step (engine.js, highRiskRefusal), and every input
// method of an executor (native.js, openskydive.js) throws before it sends anything (assertNotHighRisk).
// An app may be named by bundle id, image name, AUMID, .app or .exe path, or display name; on macOS a
// name nothing here knows is resolved to its bundle id once (app-id.js) and the verdict cached.
// One exception (issue #65): a browser that is on (browsers.js; on unless the user turned it off in Settings › Browsers). The cache keeps only
// which app a name is; whether its browser is on is read on every call, so turning it off applies at once.
import { HIGH_RISK } from "./approvals.js";
import { resolveBundleId } from "./app-id.js";
import { platform } from "../platform/index.js";
import { isQuitStep } from "../quit.js";
import { browserAllowed, browserOf } from "./browsers.js";
import { terminalAllowed, terminalPlanRefusal } from "./terminals.js";
import { appAllowed, appBlacklistHit, isOsAuthPrompt } from "./app-blacklist.js";

// [kind, display name, other ids and names (lower case)]. Kinds: browser, password, terminal, sensitive.
const TABLE = [
  ["browser", "Safari", "com.apple.safari"],
  ["browser", "Google Chrome", "com.google.chrome", "chrome", "chrome.exe"],
  ["browser", "Firefox", "org.mozilla.firefox", "firefox.exe", "mozilla firefox"],
  ["browser", "Microsoft Edge", "com.microsoft.edgemac", "msedge.exe", "msedge", "edge", "microsoft.microsoftedge.stable_8wekyb3d8bbwe!app"],
  ["browser", "Brave", "com.brave.browser", "brave.exe", "brave browser"],
  ["browser", "Arc", "company.thebrowser.browser", "arc.exe"],
  ["browser", "Opera", "com.operasoftware.opera", "opera.exe"],
  ["browser", "Vivaldi", "com.vivaldi.vivaldi", "vivaldi.exe"],
  ["browser", "Chromium", "org.chromium.chromium", "chromium.exe"],
  ["browser", "Zen", "app.zen-browser.zen", "zen.exe", "zen browser"],
  ["browser", "Internet Explorer", "iexplore.exe"],
  ["password", "Passwords", "com.apple.passwords", "密码", "密碼"],
  ["password", "Keychain Access", "com.apple.keychainaccess", "钥匙串访问", "鑰匙圈存取"],
  ["password", "1Password", "com.1password.1password", "1password.exe", "1password 7"],
  ["password", "Bitwarden", "com.bitwarden.desktop", "bitwarden.exe"],
  ["password", "KeePass", "keepass.exe"], ["password", "KeePassXC", "keepassxc.exe"], ["password", "Dashlane", "dashlane.exe"],
  ["terminal", "Terminal", "com.apple.terminal", "终端", "終端機"],
  ["terminal", "iTerm", "com.googlecode.iterm2", "iterm2"],
  ["terminal", "Windows Terminal", "windowsterminal.exe", "wt.exe", "microsoft.windowsterminal_8wekyb3d8bbwe!app"],
  ["terminal", "Command Prompt", "cmd.exe", "cmd", "命令提示符"],
  ["terminal", "PowerShell", "powershell.exe", "pwsh.exe", "pwsh", "windows powershell"],
  ["sensitive", "iPhone Mirroring", "com.apple.screencontinuity", "iphone 镜像", "iphone 鏡像輸出"],
  ["sensitive", "Codex", "com.openai.codex"],
];

const ROWS = new Map(); // lower-case id or name -> {kind, name}
for (const [kind, name, ...keys] of TABLE) for (const k of [name.toLowerCase(), ...keys]) ROWS.set(k, { kind, name });

const TTL_MS = 60000;
const verdicts = new Map(); // lower-case app -> {hit, at}

const base = (s) => (s.replace(/[\\/]+$/, "").split(/[\\/]/).pop() ?? "").replace(/\.app$/i, "");

// The high-risk app `app` names without asking the system: {id, kind, name}, or null when nothing here knows it.
export function knownHighRisk(app) {
  const raw = String(app ?? "").trim().toLowerCase();
  if (!raw) return null;
  const stem = base(raw);
  const exe = stem.endsWith(".exe") ? stem : `${stem}.exe`;
  for (const k of [raw, stem, exe]) {
    const row = ROWS.get(k);
    if (HIGH_RISK.has(k) || row) return { id: k, kind: row?.kind ?? "sensitive", name: row?.name ?? String(app).trim() };
  }
  return null;
}

// The high-risk app `app` names that OpenSkydive may not drive, or null: enabled browsers,
// blacklist-guarded terminals, and non-blacklisted desktop apps return null; OS auth prompts stay
// permanently blocked. Custom entries in app-blacklist.json are also checked here.
// resolve maps a name to its bundle id (macOS only by default); allowed decides the browser switch (browsers.js).
export async function highRiskApp(app, { allowed = browserAllowed, terminalOk = terminalAllowed, appOk = appAllowed, ...opts } = {}) {
  const hit = await highRiskIdentity(app, opts);
  if (hit) {
    if (allowed(hit) || terminalOk(hit)) return null;
    if ((hit.kind !== "browser" || !browserOf(hit)) && appOk(hit)) return null;
    if (!isOsAuthPrompt(hit) && hit.kind !== "terminal" && !browserOf(hit)) {
      const bl = appBlacklistHit(hit.id) ?? appBlacklistHit(hit.name) ?? appBlacklistHit(app);
      if (bl) return { ...hit, blacklistRule: bl.blacklistRule, reason: bl.reason, blacklistFile: bl.blacklistFile };
    }
    return hit;
  }
  return appBlacklistHit(app);
}

// The browser row (browsers.js) when `app` is a browser that is on, else null.
export async function allowedBrowser(app, { allowed = browserAllowed, ...opts } = {}) {
  const hit = await highRiskIdentity(app, opts);
  return hit && allowed(hit) ? browserOf(hit) : null;
}

// The high-risk app `app` names, switch or not.
async function highRiskIdentity(app, { resolve = platform.name === "darwin" ? resolveBundleId : null, now = Date.now } = {}) {
  const known = knownHighRisk(app);
  if (known || !resolve) return known;
  const key = String(app ?? "").trim().toLowerCase();
  if (!key) return null;
  const hit = verdicts.get(key);
  if (hit && now() - hit.at < TTL_MS) return hit.hit;
  let id = null;
  try { id = await resolve(String(app).trim()); } catch { /* unknown: the helper decides what it names */ }
  const found = id ? knownHighRisk(id) : null;
  const res = found ? { ...found, name: ROWS.get(found.id)?.name ?? String(app).trim() } : null;
  verdicts.set(key, { hit: res, at: now() });
  return res;
}

export function clearHighRiskCache() { verdicts.clear(); }

const KIND_EN = { browser: "a browser", password: "a password manager", terminal: "a terminal", sensitive: "a sensitive system or remote-control app" };
const KIND_ZH = { browser: "浏览器", password: "密码管理器", terminal: "终端", sensitive: "敏感的系统或远程控制应用" };
// A refused browser carries its switch (browsers.js): {id, name}, so the command bar can offer to turn it on.
const withBrowser = (hit) => { const b = browserOf(hit); return b ? { ...hit, browser: { id: b.id, name: b.name } } : hit; };

// The error every refused input carries. Its message starts with "high-risk" (action-result.js files it as refused).
export class HighRiskError extends Error {
  constructor(hit) {
    super(hit.kind === "browser" && browserOf(hit)
      ? `high-risk: ${hit.name} is a browser the user turned off in Settings › Browsers, so nothing was sent to it. To search the web or open a site, call open_app with search or url (it needs no input); otherwise tell the user they can turn ${hit.name} back on in Settings › Browsers. Never turn it on yourself or try another way. To read it, use observe.`
      : hit.blacklistRule
        ? `high-risk: ${hit.name} is restrained by app blacklist rule "${hit.blacklistRule}" (${hit.reason}). Edit ${hit.blacklistFile} to customize restrained apps.`
        : isOsAuthPrompt(hit)
          ? `high-risk: ${hit.name} is an OS authentication or UAC consent prompt; OpenSkydive never drives elevation, logon, or lock-screen prompts. Handle it directly.`
          : `high-risk: ${hit.name} is ${KIND_EN[hit.kind]}, a high-risk app. OpenSkydive never controls password managers, terminals or other high-risk apps, so nothing was sent to ${hit.name}. Tell the user why and do not try another way. To read it, use observe.`);
    this.code = "high_risk";
    this.highRisk = withBrowser(hit);
  }
}

// Throws HighRiskError when `app` is high-risk; resolves otherwise.
export async function assertNotHighRisk(app, opts) {
  const hit = await highRiskApp(app, opts);
  if (hit) throw new HighRiskError(hit);
}

// A plan on a high-risk app that does anything but wait (read) or quit is refused before its first step:
// {i, error, highRisk} in keyboardRefusal's shape (engine.js), or null. The executor's own highRisk
// (which may ask the system) decides; one without it (a test fake) gets the table only.
export async function highRiskRefusal(app, steps = [], x = null) {
  const passes = (s) => s && typeof s === "object" && (isQuitStep(s, x) || Object.keys(s).every((k) => k === "wait" || k === "timeout_ms"));
  const i = steps.findIndex((s) => !passes(s));
  if (i < 0) return null;
  const known = knownHighRisk(app);
  let hit = x?.highRisk
    ? await x.highRisk(app)
    : known
      ? (!browserAllowed(known) && !terminalAllowed(known) && !((known.kind !== "browser" || !browserOf(known)) && appAllowed(known)) ? known : null)
      : appBlacklistHit(app);
  if (hit && !hit.blacklistRule && !isOsAuthPrompt(hit) && hit.kind !== "terminal" && !browserOf(hit)) {
    const bl = appBlacklistHit(hit.id) ?? appBlacklistHit(hit.name) ?? appBlacklistHit(app);
    if (bl) hit = { ...hit, blacklistRule: bl.blacklistRule, reason: bl.reason, blacklistFile: bl.blacklistFile };
  }
  if (hit) return { i, error: new HighRiskError(hit).message, highRisk: withBrowser(hit) };
  if (known?.kind === "terminal") {
    const blocked = terminalPlanRefusal(app, steps);
    if (blocked) return blocked;
  }
  return null;
}

// What the command bar says when a run stops at a high-risk app, in the user's language (Han: Chinese).
export function highRiskText(hit, said = []) {
  const zh = /\p{Script=Han}/u.test(said.join("")) && !/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(said.join(""));
  if (hit.kind === "browser") {
    if (zh) return `${hit.name} 的浏览器控制已在“设置 › 浏览器”中关闭，所以没有在里面点击或输入。要让 OpenSkydive 在 ${hit.name} 里操作，可在那里重新开启。`;
    return `Browser control is off for ${hit.name} in Settings › Browsers, so nothing was clicked or typed in it. To let OpenSkydive work in ${hit.name}, turn it back on there.`;
  }
  if (zh) return `${hit.name} 是${KIND_ZH[hit.kind]}，属于高风险应用，OpenSkydive 不会控制它（密码管理器和终端永远不会被控制），所以没有对它做任何操作。`;
  return `${hit.name} is ${KIND_EN[hit.kind]}, a high-risk app, so OpenSkydive does not control it (password managers and terminals are never controlled). Nothing was done in ${hit.name}.`;
}
