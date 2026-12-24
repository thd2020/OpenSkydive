import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "osd-appbl-"));
const cfgFile = join(dir, "config.json");
const blFile = join(dir, "app-blacklist.json");
process.env.OPENSKYDIVE_CONFIG = cfgFile;
writeFileSync(cfgFile, JSON.stringify({}));

import {
  DEFAULT_APP_BLACKLIST,
  appAllowed,
  appBlacklistHit,
  clearAppBlacklistCache,
  isOsAuthPrompt,
} from "../src/executor/app-blacklist.js";
import { highRiskApp, highRiskRefusal } from "../src/executor/highrisk.js";
import { guardInputs } from "../src/executor/guard.js";
import { createExecutor } from "../src/executor/native/backend.js";
import { fakeHelper, socketPath } from "./native-fake.js";

let tick = 0;
function writeFresh(file, content) {
  writeFileSync(file, content, "utf8");
  const t = new Date(Date.now() + ++tick * 1000);
  utimesSync(file, t, t);
}

test("app-blacklist auto-seeds and allows non-blacklisted apps while keeping password managers restrained by default", async () => {
  clearAppBlacklistCache();
  // Remote desktop, IE, Codex are not enabled in default blacklist -> allowed!
  for (const app of ["mstsc.exe", "msrdc.exe", "anydesk.exe", "teamviewer.exe", "iexplore.exe", "com.openai.codex", "notepad.exe"]) {
    assert.equal(await highRiskApp(app, { resolve: null }), null, `${app} should be allowed by default`);
  }
  assert.ok(existsSync(blFile), "app-blacklist.json should auto-seed next to config.json");
  const seeded = JSON.parse(readFileSync(blFile, "utf8"));
  assert.equal(seeded.rules.length, DEFAULT_APP_BLACKLIST.rules.length);

  // Password managers remain restrained by default until the user disables that rule.
  assert.equal((await highRiskApp("1password.exe", { resolve: null }))?.kind, "password");
  assert.equal((await highRiskApp("Bitwarden", { resolve: null }))?.kind, "password");
});

test("editing app-blacklist.json hot-reloads custom restrained apps and disabled presets immediately", async () => {
  const doc = JSON.parse(readFileSync(blFile, "utf8"));
  doc.rules = doc.rules.map((r) => (r.id === "password-managers" ? { ...r, enabled: false } : r));
  doc.rules.push({
    id: "custom-finance",
    enabled: true,
    kind: "sensitive",
    reason: "user-restrained finance app",
    apps: ["mybank.exe", "MyBank"],
  });
  writeFresh(blFile, JSON.stringify(doc, null, 2));

  // Password manager is now allowed because user disabled that blacklist rule.
  assert.equal(await highRiskApp("1password.exe", { resolve: null }), null);

  // Custom app added to the blacklist is now blocked by highRiskApp, highRiskRefusal, and guardInputs.
  const hit = await highRiskApp("mybank.exe", { resolve: null });
  assert.equal(hit?.blacklistRule, "custom-finance");
  const planRefused = await highRiskRefusal("MyBank", [{ click: [10, 10] }]);
  assert.match(planRefused?.error ?? "", /custom-finance/);
  assert.match(planRefused?.error ?? "", /app-blacklist\.json/);

  const x = guardInputs({ async click() { return "ok"; } }, { resolve: null });
  await assert.rejects(() => x.click("mybank.exe", [1, 1]), /custom-finance/);

  // OS auth/elevation prompts are NEVER unlockable even with an empty blacklist.
  writeFresh(blFile, JSON.stringify({ version: 1, rules: [] }));
  for (const osApp of ["consent.exe", "logonui.exe", "credentialuibroker.exe", "lockapp.exe"]) {
    assert.equal(isOsAuthPrompt(osApp), true);
    assert.ok(await highRiskApp(osApp, { resolve: null }), `${osApp} must stay permanently blocked`);
    const ref = await highRiskRefusal(osApp, [{ click: [1, 1] }]);
    assert.match(ref?.error ?? "", /OS authentication or UAC consent prompt/);
  }
});

test("NativeExecutor sends allow_app only for non-blacklisted legacy high-risk desktop apps and fails closed on corrupt JSON", async () => {
  writeFresh(blFile, JSON.stringify(DEFAULT_APP_BLACKLIST, null, 2));
  const sock = socketPath();
  const h = await fakeHelper(sock, { click: () => ({ via: "message" }) });
  const x = createExecutor({ backend: "native", socket: sock, launchWaitMs: 500 });
  try {
    await x.click("mstsc.exe", [10, 10]);
    await x.click("notepad.exe", [10, 10]);

    const rdp = h.seen.find((r) => r.op === "click" && r.app === "mstsc.exe");
    assert.equal(rdp.allow_app, true);
    assert.equal(rdp.allow_terminal, undefined);

    const np = h.seen.find((r) => r.op === "click" && r.app === "notepad.exe");
    assert.equal(np.allow_app, undefined);
  } finally {
    await x.close();
    h.close();
  }

  // Corrupt JSON fails closed for both known and arbitrary desktop apps.
  writeFresh(blFile, "{ broken json");
  assert.equal(appAllowed({ id: "mstsc.exe", kind: "sensitive", name: "mstsc.exe" }), false);
  assert.equal(appBlacklistHit("notepad.exe")?.blacklistRule, "invalid-blacklist");
});
