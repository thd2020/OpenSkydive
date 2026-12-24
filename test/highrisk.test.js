import { test } from "node:test";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
// Browser switches (browsers.js) come from this file, never from the user's own config.
process.env.OPENSKYDIVE_CONFIG = join(mkdtempSync(join(tmpdir(), "osd-hr-")), "config.json");
writeFileSync(process.env.OPENSKYDIVE_CONFIG, JSON.stringify({ browserControlOff: ["safari", "chrome", "edge", "firefox", "arc", "brave", "opera", "vivaldi", "chromium", "zen"], terminalControl: { mode: "strict" }, appControl: { mode: "strict" } })); // the high-risk refusals below need every browser off and strict terminal/app mode
import assert from "node:assert/strict";
import { HighRiskError, highRiskApp, highRiskRefusal, highRiskText, knownHighRisk, clearHighRiskCache } from "../src/executor/highrisk.js";
import { guardInputs } from "../src/executor/guard.js";
import { NativeExecutor } from "../src/executor/native.js";
import { createExecutor } from "../src/executor/native/backend.js";
import { Engine } from "../src/engine.js";
import { AgentRun } from "../src/agent/loop.js";
import { ChatBrain } from "../src/agent/chat.js";
import { highRiskStop } from "../src/agent/verify.js";
import { fakeLLM, call, finish, text, FakeExecutor } from "./fake-llm.js";
import { fakeHelper, socketPath } from "./native-fake.js";

test("high-risk apps are known by bundle id, image name, AUMID, path and display name", () => {
  for (const app of ["com.apple.Safari", "Safari", "/Applications/Safari.app", "Google Chrome", "chrome", "chrome.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", "msedge", "Microsoft Edge", "Firefox", "Terminal", "终端",
    "iTerm2", "com.googlecode.iterm2", "1Password", "Passwords", "钥匙串访问", "cmd.exe", "pwsh", "Windows Terminal",
    "Microsoft.WindowsTerminal_8wekyb3d8bbwe!App", "consent.exe", "mstsc.exe", "com.openai.codex"]) {
    assert.ok(knownHighRisk(app), `${app} must be high risk`);
  }
  for (const app of ["com.apple.calculator", "Calculator", "Notes", "notepad.exe", "mspaint", "Microsoft Excel", "com.lemon.lvpro", "剪映", ""]) {
    assert.equal(knownHighRisk(app), null, `${app} must not be high risk`);
  }
  assert.deepEqual(knownHighRisk("google chrome"), { id: "google chrome", kind: "browser", name: "Google Chrome" });
  assert.equal(knownHighRisk("Terminal").kind, "terminal");
  assert.equal(knownHighRisk("bitwarden.exe").kind, "password");
  assert.equal(knownHighRisk("mstsc.exe").kind, "sensitive");
});

test("a name the table does not know is resolved once and its verdict cached, a hit or not", async () => {
  clearHighRiskCache();
  const asked = [];
  const resolve = async (a) => { asked.push(a); return a === "Chrome Canary Beta" ? "com.google.Chrome" : a === "Calc" ? "com.apple.calculator" : null; };
  assert.equal((await highRiskApp("Chrome Canary Beta", { resolve })).kind, "browser");
  assert.equal((await highRiskApp("Chrome Canary Beta", { resolve })).name, "Google Chrome");
  assert.equal(await highRiskApp("Calc", { resolve }), null);
  assert.equal(await highRiskApp("Calc", { resolve }), null);
  assert.equal(await highRiskApp("Nothing", { resolve: async () => { throw new Error("osascript failed"); } }), null);
  assert.deepEqual(asked, ["Chrome Canary Beta", "Calc"]);
  assert.equal((await highRiskApp("Safari", { resolve: () => assert.fail("the table answers first") })).kind, "browser");
  clearHighRiskCache();
});

test("guarded executors refuse every input method on a high-risk app and send nothing", async () => {
  const sent = [];
  const x = {
    async click(app, t) { sent.push(["click", app, t]); return "ok"; },
    async drag(app) { sent.push(["drag", app]); return "ok"; },
    async strokes(app, lines) { for (const l of lines) await this.drag(app, l[0], l[1]); return String(lines.length); },
    async ax(app) { sent.push(["ax", app]); return "tree"; },
    client: { async call(op, args) { sent.push(["op", op, args.app]); return {}; } },
  };
  const rawStrokes = x.strokes;
  guardInputs(x, { resolve: null });
  await assert.rejects(x.click("Safari", [1, 2]), (e) => e instanceof HighRiskError && /^high-risk: Safari is a browser/.test(e.message));
  // strokes calls this.drag: the replaced drag still checks, even with the outer check skipped.
  await assert.rejects(rawStrokes.call(x, "Terminal", [[[0, 0], [1, 1]]]), /high-risk: Terminal is a terminal/);
  await assert.rejects(x.client.call("type", { app: "C:\\Program Files\\Mozilla Firefox\\firefox.exe", text: "x" }), /high-risk: Firefox/);
  assert.deepEqual(sent, [], "nothing reached the executor");
  assert.equal(await x.ax("Safari"), "tree", "reads stay allowed");
  await x.client.call("frame", { app: "Safari" });
  assert.equal(await x.click("Calculator", [1, 2]), "ok");
  assert.deepEqual(sent.map((s) => s[0]), ["ax", "op", "click"]);
  assert.equal(guardInputs(x), x, "guarding twice is a no-op");
});

test("the native executor from createExecutor never sends a high-risk app's input to the helper", async () => {
  const path = socketPath();
  const h = await fakeHelper(path, { type: (req) => { if (req.app === "火狐浏览器") throw new Error("no running app or program named 火狐浏览器"); return {}; } });
  const x = createExecutor({ backend: "native", socket: path, launchWaitMs: 500 });
  assert.ok(x instanceof NativeExecutor);
  try {
    for (const run of [() => x.click("com.apple.Safari", [5, 5]), () => x.type("Google Chrome", "secret"), () => x.key("Terminal", "Return"),
      () => x.scroll("Firefox", [1, 1]), () => x.drag("iTerm2", [0, 0], [1, 1]), () => x.clickPoint("Safari", [1, 1]),
      () => x.dragPoints("Safari", [0, 0], [1, 1]), () => x.drawFront("Safari", [[[0, 0], [1, 1]]])]) {
      await assert.rejects(run(), /^Error: high-risk|high-risk:/);
    }
    assert.deepEqual(h.seen, [], "the helper got no request at all");
    await x.click("com.apple.calculator", [5, 5]);
    assert.equal(h.seen.at(-1).op, "click");
    // A name only the Start menu knows (Windows) is checked by the .exe it resolves to.
    x.findApp = async () => "C:\\Program Files\\Mozilla Firefox\\firefox.exe";
    await assert.rejects(x.type("火狐浏览器", "x"), /high-risk: Firefox/);
    assert.deepEqual(h.seen.filter((r) => r.op === "type").map((r) => r.app), ["火狐浏览器"], "only the unknown name reached the helper, never firefox.exe");
  } finally { await x.close(); h.close(); }
});

test("a plan on a high-risk app is refused before its first step; waits alone still read it", async () => {
  const x = new FakeExecutor();
  const engine = new Engine(x, null, { pollMs: 10 });
  const r = await engine.plan({ app: "Safari", steps: [{ wait: { ms: 1 } }, { click: [10, 10] }, { type: "hi" }] });
  assert.equal(r.ok, false);
  assert.equal(r.failed.i, 1);
  assert.equal(r.failed.highRisk.kind, "browser");
  assert.match(r.events[0].note, /^REFUSED: high-risk: Safari is a browser/);
  assert.equal(r.events[0].effect, "refused");
  assert.deepEqual(x.log, [], "no step ran");
  assert.equal(await highRiskRefusal("Safari", [{ wait: { ms: 1 }, timeout_ms: 5 }]), null);
  assert.equal(await highRiskRefusal("Calculator", [{ click: [1, 1] }]), null);
  assert.equal(await highRiskRefusal("Google Chrome", [{ quit: true }]), null, "quitting a browser as its Quit menu does stays allowed");
  assert.equal(await highRiskRefusal("Google Chrome", [{ key: "cmd+q" }], { canQuit: true }), null, "cmd+q runs as quit");
  assert.equal((await highRiskRefusal("Google Chrome", [{ key: "cmd+q" }], { canQuit: false })).i, 0, "without quit it is a key");
});

test("the command bar run ends with why, in the user's language, when its app is high-risk", async () => {
  const llm = await fakeLLM([
    [call(0, { id: "c", function: { name: "click", arguments: '{"app": "Safari", "x": 10, "y": 10}' } }), finish("tool_calls")],
    [text("I clicked it.")],
  ]);
  const x = new FakeExecutor();
  const events = [];
  const rt = { run: (fn) => fn(), engine: new Engine(x, null, { pollMs: 20 }), log() {} };
  const run = new AgentRun({ id: "r1", instruction: "在 Safari 里点一下地址栏", brain: new ChatBrain({ name: "fake", baseUrl: llm.url, model: "m" }), rt, emit: (e) => events.push(e) });
  const res = await run.start();
  llm.close();
  assert.equal(res.ok, false);
  assert.equal(res.text, "Safari 的浏览器控制已在“设置 › 浏览器”中关闭，所以没有在里面点击或输入。要让 OpenSkydive 在 Safari 里操作，可在那里重新开启。");
  assert.equal(llm.requests.length, 1, "the planner is not asked again");
  assert.deepEqual(x.log, []);
  const final = events.filter((e) => e.type === "final").at(-1);
  assert.equal(final.text, res.text);
  assert.deepEqual(final.browser_off, { id: "safari", name: "Safari" }, "the command bar learns which switch to offer");
});

test("the stop text follows the user's words", () => {
  const hit = { kind: "terminal", name: "Terminal" };
  assert.match(highRiskText(hit, ["open Terminal and run ls"]), /^Terminal is a terminal, a high-risk app, so OpenSkydive does not control it/);
  assert.match(highRiskText(hit, ["打开终端"]), /^Terminal 是终端，属于高风险应用/);
  assert.match(highRiskText(hit, ["ターミナルを開いて"]), /^Terminal is a terminal/);
  assert.equal(highRiskStop([{ text: "ok" }, { failed: { error: "x" } }], ["hi"]), null);
  assert.match(highRiskStop([{ failed: { highRisk: hit } }], ["hi"]), /^Terminal is a terminal/);
});
