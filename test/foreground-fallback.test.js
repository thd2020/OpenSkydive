import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "osd-ff-"));
process.env.OPENSKYDIVE_CONFIG = join(dir, "config.json");
writeFileSync(process.env.OPENSKYDIVE_CONFIG, JSON.stringify({}));

import { executorConfig } from "../src/config.js";
import { createExecutor } from "../src/executor/native/backend.js";
import { fakeHelper, socketPath } from "./native-fake.js";

test("executorConfig enables foregroundFallback by default and respects config/env overrides", () => {
  assert.notEqual(executorConfig({}, {}).foregroundFallback, false);
  assert.equal(executorConfig({}, { executor: { foregroundFallback: false } }).foregroundFallback, false);
  assert.equal(executorConfig({ OPENSKYDIVE_FOREGROUND_FALLBACK: "0" }, {}).foregroundFallback, false);
  assert.notEqual(executorConfig({ OPENSKYDIVE_FOREGROUND_FALLBACK: "1" }, { executor: { foregroundFallback: false } }).foregroundFallback, false);
});

test("NativeExecutor leaves foreground_fallback to helper default (on) and sends allow_terminal for allowed terminals", async () => {
  const sock = socketPath();
  const h = await fakeHelper(sock, {
    click: () => ({ via: "brief-focus-fallback", route: "brief-focus-fallback", focusTaken: true, focusMs: 42, focusRestored: true }),
    type: () => ({ via: "message" }),
    key: () => ({ via: "brief-focus-fallback", route: "brief-focus-fallback", focusTaken: true, focusMs: 38, focusRestored: true }),
    scroll: () => ({ via: "brief-focus-fallback", route: "brief-focus-fallback", focusTaken: true, focusMs: 40, focusRestored: true }),
    drag: () => ({ via: "brief-focus-fallback", route: "brief-focus-fallback", focusTaken: true, focusMs: 45, focusRestored: true }),
  });
  const x = createExecutor({ backend: "native", socket: sock, launchWaitMs: 500 });
  try {
    await x.click("Calculator", [10, 10]);
    await x.scroll("Calculator", [10, 10], "down", 1);
    await x.drag("Calculator", [10, 10], [20, 20]);
    await x.key("Calculator", "Return");
    await x.type("powershell.exe", "echo ok");

    const calcClick = h.seen.find((r) => r.op === "click" && r.app === "Calculator");
    assert.equal(calcClick.foreground_fallback, undefined);
    assert.equal(calcClick.allow_terminal, undefined);

    const calcKey = h.seen.find((r) => r.op === "key" && r.app === "Calculator");
    assert.equal(calcKey.foreground_fallback, undefined);
    assert.equal(x.takeLastAction("Calculator")?.route, "brief-focus-fallback");

    const termType = h.seen.find((r) => r.op === "type" && r.app === "powershell.exe");
    assert.equal(termType.foreground_fallback, undefined);
    assert.equal(termType.allow_terminal, true);
  } finally {
    await x.close();
    h.close();
  }
});

test("NativeExecutor sends foreground_fallback: false when explicitly disabled", async () => {
  const sock = socketPath();
  const h = await fakeHelper(sock, { key: () => ({ via: "message" }) });
  const x = createExecutor({ backend: "native", socket: sock, launchWaitMs: 500, foregroundFallback: false });
  try {
    await x.key("notepad.exe", "Return");
    const req = h.seen.find((r) => r.op === "key");
    assert.equal(req.foreground_fallback, false);
  } finally {
    await x.close();
    h.close();
  }
});
