// Configuration: a JSON file (OPENSKYDIVE_CONFIG, default ~/.config/openskydive/config.json on macOS,
// %APPDATA%\OpenSkydive\config.json on Windows; src/platform/) plus environment overrides for the
// active vision provider. Any OpenAI-compatible endpoint works: a local server, an open-model
// gateway, or a hosted API.
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { platform } from "./platform/index.js";
import { CONVENTIONS } from "./vision/grounding.js";
import { savedKey } from "./provider-keys.js";
import { pointConfig } from "./point/config.js";

// The built-in local preset: Qwen4 served by oMLX with reasoning off (fast grounding). It is the vision model behind
// the MCP tools until the user sets another, but no longer the command bar's planner: that default is the hosted
// Mars-2.0 Flare, which needs sign-in (founder 2026-12-21, src/agent/planner-pick.js); this preset plans only when
// the user picks it or its server answers.
export const DEFAULT_PROVIDER = {
  name: "local-qwen4",
  baseUrl: "http://127.0.0.1:8130/v1",
  model: "qwen4",
  convention: "norm1000",
  stream: true,
  extraBody: { chat_template_kwargs: { reasoning_effort: "off" } },
};

// A provider that can read a screenshot: one with an HTTP endpoint. A live video service (realtime) only plans, and
// its entry has no baseUrl.
export const canGround = (p) => !!p && !p.realtime && typeof p.baseUrl === "string" && p.baseUrl.trim() !== "";

export const MCP_OUTPUT_MODES = ["compatible", "compact"];

export function mcpOutputModeConfig(env = process.env, fromFile = {}, warnings = []) {
  const rawEnv = env.OPENSKYDIVE_MCP_OUTPUT_MODE?.trim();
  if (rawEnv) {
    if (!MCP_OUTPUT_MODES.includes(rawEnv)) {
      throw new Error(`OPENSKYDIVE_MCP_OUTPUT_MODE must be one of ${MCP_OUTPUT_MODES.join(", ")}, not "${rawEnv}"`);
    }
    return rawEnv;
  }
  const rawFile = fromFile.mcpOutputMode ?? fromFile.mcp?.outputMode;
  if (rawFile != null && rawFile !== "") {
    const v = String(rawFile).trim();
    if (!MCP_OUTPUT_MODES.includes(v)) {
      warnings.push(`unknown mcpOutputMode "${v}"; falling back to "compatible"`);
      return "compatible";
    }
    return v;
  }
  return "compatible";
}

function readConfigFile(file) {
  if (!existsSync(file)) return { fromFile: {}, configError: null };
  try {
    const parsed = JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { fromFile: {}, configError: `${file} must be a JSON object` };
    }
    return { fromFile: parsed, configError: null };
  } catch (e) {
    return { fromFile: {}, configError: `${file} is not valid JSON: ${e.message}` };
  }
}

export function loadConfig(env = process.env) {
  const file = platform.configFile(env);
  const { fromFile, configError } = readConfigFile(file);
  const warnings = configError ? [configError] : [];
  const rawProviders = Array.isArray(fromFile.providers)
    ? fromFile.providers.filter((p) => p && typeof p === "object" && typeof p.name === "string" && p.name.trim())
    : [];
  let providers = rawProviders.length ? rawProviders : [DEFAULT_PROVIDER];
  if (Array.isArray(fromFile.providers) && !rawProviders.length) {
    warnings.push(`providers in ${file} is empty; falling back to "${DEFAULT_PROVIDER.name}"`);
  }
  const wanted = env.OPENSKYDIVE_PROVIDER ?? fromFile.provider ?? providers[0].name;
  let base = providers.find((p) => p.name === wanted);
  if (!base) {
    if (env.OPENSKYDIVE_PROVIDER) throw new Error(`provider "${wanted}" not in ${file}`);
    base = providers.find(canGround) ?? providers[0];
    warnings.push(`provider "${wanted}" not in ${file}; falling back to "${base.name}"`);
  }
  // An entry that cannot read screenshots must not stop the service from starting (issue #158): the first one that
  // can takes over, else the built-in preset. A live video service listed first or alone is normal, so no warning.
  if (!canGround(base) && !env.OPENSKYDIVE_BASE_URL) {
    if (env.OPENSKYDIVE_PROVIDER) throw new Error(`provider "${wanted}" in ${file} has no baseUrl to read screenshots with`);
    const next = providers.find(canGround) ?? DEFAULT_PROVIDER;
    if (!base.realtime) warnings.push(`provider "${base.name}" in ${file} has no baseUrl; falling back to "${next.name}"`);
    base = next;
    if (!providers.some((p) => p.name === base.name)) providers = [base, ...providers];
  }
  const provider = {
    ...base,
    ...(env.OPENSKYDIVE_BASE_URL && { baseUrl: env.OPENSKYDIVE_BASE_URL }),
    ...(env.OPENSKYDIVE_MODEL && { model: env.OPENSKYDIVE_MODEL }),
    ...(env.OPENSKYDIVE_API_KEY_ENV && { apiKeyEnv: env.OPENSKYDIVE_API_KEY_ENV }),
    ...(env.OPENSKYDIVE_CONVENTION && { convention: env.OPENSKYDIVE_CONVENTION }),
    ...(env.OPENSKYDIVE_STREAM && { stream: env.OPENSKYDIVE_STREAM !== "0" }),
  };
  if (!CONVENTIONS.includes(provider.convention ?? "norm1000")) {
    if (env.OPENSKYDIVE_CONVENTION) throw new Error(`convention must be one of ${CONVENTIONS.join(", ")}`);
    warnings.push(`unknown convention "${provider.convention}" for "${provider.name}"; falling back to "norm1000"`);
    provider.convention = "norm1000";
  }
  const mcpOutputMode = mcpOutputModeConfig(env, fromFile, warnings);
  const configWarning = warnings.length ? warnings.join("; ") : null;
  if (configWarning) console.error(`openskydive config: ${configWarning}`);
  const agentCfg = { ...(fromFile.agent ?? {}), ...(env.OPENSKYDIVE_AGENT_PROVIDER && { provider: env.OPENSKYDIVE_AGENT_PROVIDER }) };
  return {
    file,
    provider,
    providers: providers.map((p) => (p.name === provider.name ? provider : p)),
    agent: agentCfg,
    // OPENSKYDIVE_PROVIDER names the active provider on purpose, so even the built-in preset counts as the user's pick.
    ...(env.OPENSKYDIVE_PROVIDER && { explicitProvider: true }),
    mcpOutputMode,
    point: pointConfig(env, fromFile), // point shots: where they are kept and forwarded (src/point/)
    ...(configError && { configError }),
    ...(configWarning && { configWarning }),
    // backend: native (default, OpenSkydive's own helper app; founder 2026-12-16) or chatgpt (the
    // ChatGPT desktop app's computer-use runtime, at `app`); see src/executor/native/backend.js.
    executor: executorConfig(env, fromFile),
    pollMs: Number(env.OPENSKYDIVE_POLL_MS || fromFile.pollMs || 250),
    logDir: env.OPENSKYDIVE_LOG_DIR || platform.stateDir(),
    // Local run traces (docs/run-traces.md): the folder, or null when "traces": false.
    traces: env.OPENSKYDIVE_TRACES_DIR || (fromFile.traces === false ? null : join(env.OPENSKYDIVE_LOG_DIR || platform.stateDir(), "traces")),
    // Optional MarsDataAI account (docs/account.md): its server and where the device token is kept.
    account: {
      api: String(env.OPENSKYDIVE_ACCOUNT_API || fromFile.account?.api || "https://marsdata.ai").replace(/\/+$/, ""),
      file: env.OPENSKYDIVE_ACCOUNT_FILE || join(platform.stateDir(), "account.json"),
    },
  };
}

// Executor settings: the file's `executor` object ({backend, nativeApp, socket}) and the older
// top-level `chatgptApp`, overridden by OPENSKYDIVE_EXECUTOR, OPENSKYDIVE_CHATGPT_APP,
// OPENSKYDIVE_NATIVE_APP and OPENSKYDIVE_NATIVE_SOCKET.
export function executorConfig(env, fromFile = {}) {
  const f = fromFile.executor ?? {};
  const cfg = {
    backend: env.OPENSKYDIVE_EXECUTOR || f.backend || "native",
    app: env.OPENSKYDIVE_CHATGPT_APP || f.app || fromFile.chatgptApp || "/Applications/ChatGPT.app",
  };
  const nativeApp = env.OPENSKYDIVE_NATIVE_APP || f.nativeApp;
  const socket = env.OPENSKYDIVE_NATIVE_SOCKET || f.socket;
  const ffEnv = env.OPENSKYDIVE_FOREGROUND_FALLBACK;
  const foregroundFallback = ffEnv != null && ffEnv !== ""
    ? !["0", "false", "no", "off"].includes(String(ffEnv).trim().toLowerCase())
    : f.foregroundFallback !== false;
  if (!foregroundFallback) cfg.foregroundFallback = false;
  if (nativeApp) cfg.nativeApp = nativeApp;
  if (socket) cfg.socket = socket;
  if (!["chatgpt", "native"].includes(cfg.backend)) {
    // A typo in the file must not stop the service from starting (the app would never connect); an
    // explicit OPENSKYDIVE_EXECUTOR is a developer's choice and still fails loudly.
    if (env.OPENSKYDIVE_EXECUTOR) throw new Error(`executor backend must be chatgpt or native, not "${cfg.backend}"`);
    console.error(`openskydive config: executor backend "${cfg.backend}" is unknown; using "native"`);
    cfg.backend = "native";
  }
  return cfg;
}

// API key of a provider: apiKey, the variable named by apiKeyEnv, a key an agent or a relay card saved
// (provider-keys.json, src/provider-keys.js; read fresh each time, so it applies without a restart), a key pasted in the app's Model
// settings, or the output of apiKeyCommand (an argv array, e.g. a Keychain lookup), read once and kept
// in memory only. A pasted key lives in the Keychain (macOS) or Credential Manager (Windows); the app
// hands it to the service it starts in the variable storedKeyVar(name), never through the config file.
export const storedKeyVar = (name) => `OPENSKYDIVE_KEY_${String(name).toUpperCase().replace(/[^A-Z0-9]/g, "_")}`;
const keyCache = new Map();
export function resolveApiKey(p, env = process.env) {
  if (p.apiKey) return p.apiKey;
  if (p.apiKeyEnv && env[p.apiKeyEnv]) return env[p.apiKeyEnv];
  const saved = p.name ? savedKey(p.name, env) : undefined;
  if (saved) return saved;
  if (p.name && env[storedKeyVar(p.name)]) return env[storedKeyVar(p.name)];
  if (Array.isArray(p.apiKeyCommand)) {
    const k = p.apiKeyCommand.join("\0");
    if (!keyCache.has(k)) keyCache.set(k, execFileSync(p.apiKeyCommand[0], p.apiKeyCommand.slice(1), { timeout: 10000 }).toString().trim());
    return keyCache.get(k);
  }
  return undefined;
}

// Context window of a planner provider, in tokens: the optional `contextTokens` field of its
// provider entry. The agent derives its memory thresholds from it (see src/agent/projection.js);
// the default is conservative, for small local models.
export const DEFAULT_CONTEXT_TOKENS = 32768;
export const contextTokens = (p) => (Number.isFinite(p?.contextTokens) && p.contextTokens > 0 ? p.contextTokens : DEFAULT_CONTEXT_TOKENS);
