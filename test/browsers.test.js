import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, utimesSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { BROWSERS, browserList, browserOf, enabledBrowsers } from "../src/executor/browsers.js";
import { HighRiskError, allowedBrowser, highRiskApp, highRiskRefusal, knownHighRisk } from "../src/executor/highrisk.js";
import { guardInputs } from "../src/executor/guard.js";

const dir = mkdtempSync(join(tmpdir(), "osd-browsers-"));
const file = join(dir, "config.json");
process.env.OPENSKYDIVE_CONFIG = file;
let tick = 0;
// Write the config with a fresh mtime each time, as a save from the app does.
const save = (doc) => { writeFileSync(file, JSON.stringify({ terminalControl: { mode: "strict" }, appControl: { mode: "strict" }, ...doc })); const t = new Date(Date.now() + ++tick * 1000); utimesSync(file, t, t); };

test("every browser row names a high-risk browser by its display name and its ids", () => {
  for (const b of BROWSERS) {
    assert.equal(knownHighRisk(b.name)?.kind, "browser", b.name);
    if (b.mac) assert.equal(browserOf(knownHighRisk(b.mac))?.id, b.id, `${b.mac} keys to ${b.id}`);
    if (b.exe) assert.equal(browserOf(knownHighRisk(b.exe))?.id, b.id, `${b.exe} keys to ${b.id}`);
  }
  assert.equal(browserOf(knownHighRisk("Terminal")), null);
  assert.equal(browserOf(knownHighRisk("iexplore.exe")), null, "Internet Explorer has no switch");
});

const OFF_ALL_BUT = (id) => ({ browserControlOff: BROWSERS.map((b) => b.id).filter((x) => x !== id) });

test("browsers are on by default (founder 2026-12-22); one turned off is refused, and no non-browser is ever on", async () => {
  save({});
  assert.equal(enabledBrowsers().size, BROWSERS.length);
  for (const app of ["Google Chrome", "com.google.Chrome", "chrome.exe", "Safari"]) assert.equal(await highRiskApp(app, { resolve: null }), null, app);
  for (const app of ["Terminal", "1Password", "cmd.exe", "iexplore.exe"]) assert.ok(await highRiskApp(app, { resolve: null }), `${app} stays refused`);
  save({ browserControlOff: ["safari", "not-a-browser", 7] });
  assert.ok(await highRiskApp("Safari", { resolve: null }), "Safari is off");
  assert.equal(await highRiskApp("Google Chrome", { resolve: null }), null);
  save(OFF_ALL_BUT("chrome"));
  assert.deepEqual([...enabledBrowsers()], ["chrome"]);
  for (const app of ["Google Chrome", "com.google.Chrome", "chrome.exe", "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"]) {
    assert.equal(await highRiskApp(app, { resolve: null }), null, `${app} is on`);
  }
  for (const app of ["Safari", "msedge.exe", "Terminal", "1Password", "cmd.exe", "iTerm2"]) assert.ok(await highRiskApp(app, { resolve: null }), `${app} stays refused`);
  assert.deepEqual(await allowedBrowser("chrome.exe", { resolve: null }), BROWSERS.find((b) => b.id === "chrome"));
  assert.equal(await highRiskRefusal("Google Chrome", [{ click: [1, 1] }]), null);
  assert.equal((await highRiskRefusal("Safari", [{ click: [1, 1] }])).highRisk.browser.id, "safari");
});

test("turning a browser off applies to the very next input, even for a name resolved earlier", async () => {
  const resolve = async (a) => (a === "Chrome Beta" ? "com.google.Chrome" : null);
  save({});
  assert.equal(await highRiskApp("Chrome Beta", { resolve }), null);
  save({ browserControlOff: ["chrome"] });
  assert.equal((await highRiskApp("Chrome Beta", { resolve })).name, "Google Chrome");
  save({});
  writeFileSync(file, "{ not json");
  utimesSync(file, new Date(Date.now() + 99e3), new Date(Date.now() + 99e3));
  assert.equal(enabledBrowsers().size, 0, "an unreadable file turns every browser off");
});

test("a guarded executor sends input to a browser that is on and refuses one that is off", async () => {
  const sent = [];
  const x = { async click(app) { sent.push(["click", app]); return "ok"; }, client: { async call(op, args) { sent.push([op, args]); return {}; } } };
  guardInputs(x, { resolve: null, notice: false });
  save(OFF_ALL_BUT("edge"));
  assert.equal(await x.click("Microsoft Edge", [1, 1]), "ok");
  await x.client.call("type", { app: "msedge.exe", text: "hi" });
  await x.client.call("type", { app: "notepad.exe", text: "hi" });
  await assert.rejects(x.click("Google Chrome", [1, 1]), (e) => e instanceof HighRiskError && /Google Chrome is a browser the user turned off/.test(e.message));
  await assert.rejects(x.client.call("key", { app: "wt.exe", key: "a" }), /high-risk: Windows Terminal is a terminal/);
  assert.deepEqual(sent, [["click", "Microsoft Edge"], ["type", { app: "msedge.exe", text: "hi" }], ["type", { app: "notepad.exe", text: "hi" }]]);
});

test("Settings › Browsers lists the installed browsers of this OS with their switch", () => {
  save({ browserControlOff: ["safari"] });
  const mac = browserList({ os: "darwin", installed: (b) => ["safari", "arc"].includes(b.id) });
  assert.deepEqual(mac, [{ id: "safari", name: "Safari", on: false }, { id: "arc", name: "Arc", on: true }]);
  const win = browserList({ os: "win32", installed: () => true });
  assert.ok(!win.some((b) => b.id === "safari"), "no Safari on Windows");
  assert.ok(win.some((b) => b.id === "edge"));
});
