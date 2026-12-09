// 小云雀画布本地版 · Electron 主进程
// 职责：起一个本机 HTTP 服务提供静态文件（和原来 python http.server 的行为一致），
// 打开窗口加载画布；提供本地媒体引用（拖拽文件记路径、不复制）、改名同步（fs.watch）、
// PixVerse CLI 生成（主进程直接调 CLI，不走 HTTP 后端）。
// 不联网：不向任何外部服务器发请求；密钥/token 绝不进代码。
"use strict";

const { app, BrowserWindow, WebContentsView, ipcMain, session, Menu, shell } = require("electron");
const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");
const { spawn } = require("child_process");
const chokidar = require("chokidar");
const APP_PROCESS_STARTED_AT = Date.now();

const APP_DIR = __dirname; // index.html + assets/ 所在目录
const requestedPort = Number(process.env.XYQ_PORT);
const PORTS = Number.isInteger(requestedPort) && requestedPort > 0 && requestedPort < 65536
  ? [requestedPort]
  : [8321, 8322, 8323, 8324];
const APP_TITLE = "小云雀画布";
const PIXVERSE_MEDIA_ORIGINS = new Set(["https://media.pixverse.ai"]);
const PIXVERSE_CAPABILITIES_CACHE = new Map();

app.setName("小云雀画布");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".m4v": "video/mp4",
  ".mov": "video/quicktime",
  ".webm": "video/webm",
  ".mkv": "video/x-matroska",
  ".avi": "video/x-msvideo",
  ".mp3": "audio/mpeg",
  ".wasm": "application/wasm",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".b64": "application/octet-stream",
  ".glb": "model/gltf-binary",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

// ---------- 本地媒体映射：mediaId -> { path, name } ----------
// 渲染进程拖拽文件进来时登记；持久化到 userData，下次启动不用等渲染进程登记就能提供文件。
let mediaMap = new Map();
let mediaMapFile = "";
let win = null;
let serverPort = 0;
let staticServer = null;
let ipcReady = false;
let networkGuardReady = false;
let blockedExternalRequestCount = 0;
let chatgptView = null;
let chatgptViewAttached = false;
let pixverseAuthProcess = null;
let pixverseSettingsFile = "";

function getPixverseSettings() {
  try {
    pixverseSettingsFile = path.join(app.getPath("userData"), "pixverse-ui-settings.json");
    const value = JSON.parse(fs.readFileSync(pixverseSettingsFile, "utf8"));
    return { hiddenModelIds: Array.isArray(value.hiddenModelIds) ? value.hiddenModelIds.filter(x => typeof x === "string") : [] };
  } catch (_) { return { hiddenModelIds: [] }; }
}
function setHiddenModelIds(ids) {
  pixverseSettingsFile = pixverseSettingsFile || path.join(app.getPath("userData"), "pixverse-ui-settings.json");
  const hiddenModelIds = [...new Set((Array.isArray(ids) ? ids : []).filter(x => typeof x === "string" && x.length < 200))];
  fs.mkdirSync(path.dirname(pixverseSettingsFile), { recursive: true });
  fs.writeFileSync(pixverseSettingsFile, JSON.stringify({ hiddenModelIds }, null, 2), { mode: 0o600 });
  return { ok: true, hiddenModelIds };
}

function ensureChatgptView() {
  if (chatgptView) return chatgptView;
  chatgptView = new WebContentsView({
    webPreferences: {
      partition: "persist:chatgpt",
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  const userAgent = String(app.userAgentFallback || "").replace(/\sElectron\/[^s]+/i, "");
  if (userAgent) chatgptView.webContents.setUserAgent(userAgent);
  chatgptView.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url).catch(() => {});
    return { action: "deny" };
  });
  chatgptView.webContents.on("will-navigate", (event, targetUrl) => {
    try {
      const target = new URL(targetUrl);
      if (target.protocol !== "https:") {
        event.preventDefault();
        shell.openExternal(targetUrl).catch(() => {});
      }
    } catch (_) { event.preventDefault(); }
  });
  chatgptView.webContents.on("did-fail-load", (_event, code, description, url, isMainFrame) => {
    if (isMainFrame && win && !win.isDestroyed()) {
      win.webContents.send("xyq:chatgpt-load-error", { code, description, url: String(url || "").split("?")[0] });
    }
  });
  chatgptView.webContents.loadURL("https://chatgpt.com").catch(error => {
    if (win && !win.isDestroyed()) win.webContents.send("xyq:chatgpt-load-error", { description: String(error?.message || error) });
  });
  return chatgptView;
}

function sendAuthOutput(sender, text) {
  if (sender && !sender.isDestroyed()) sender.send("xyq:pixverse-auth-output", { text: sanitizePixverseError(text) });
}

function loadMediaMap() {
  try {
    mediaMapFile = path.join(app.getPath("userData"), "media-map.json");
    if (fs.existsSync(mediaMapFile)) {
      const raw = JSON.parse(fs.readFileSync(mediaMapFile, "utf8"));
      for (const [k, v] of Object.entries(raw || {})) {
        if (v && typeof v.path === "string") {
          mediaMap.set(k, v);
          if (fs.existsSync(path.dirname(v.path))) ensureWatch(path.dirname(v.path));
        }
      }
    }
  } catch (e) { /* 映射损坏就从空开始 */ }
}
function saveMediaMap() {
  try {
    fs.mkdirSync(path.dirname(mediaMapFile), { recursive: true });
    fs.writeFileSync(mediaMapFile, JSON.stringify(Object.fromEntries(mediaMap), null, 2));
  } catch (e) { /* 存不下不致命 */ }
}
function resultsDir() {
  const d = path.join(app.getPath("userData"), "results");
  fs.mkdirSync(d, { recursive: true });
  return d;
}

// ---------- 文件监听：访达里改名/移动/删除 -> 通知渲染进程 ----------
// 用 inode 认文件：同一目录内改名，inode 不变；unlink 后短时间内出现同 inode 的 add，就是改名。
const watchedDirs = new Map(); // dir -> watcher
const pendingUnlink = new Map(); // dev:ino -> { mediaId, path, name, at }
function ensureWatch(dir) {
  if (watchedDirs.has(dir)) return;
  try {
    const watcher = chokidar.watch(dir, { depth: 0, ignoreInitial: true, awaitWriteFinish: false });
    watcher.on("unlink", (p) => onWatchUnlink(p));
    watcher.on("add", (p) => onWatchAdd(p));
    watcher.on("error", () => {});
    watchedDirs.set(dir, watcher);
  } catch (e) { /* 监听失败不致命，改名同步降级为刷新后才发现 */ }
}
function mediaIdByPath(p) {
  for (const [id, m] of mediaMap) if (m.path === p) return id;
  return null;
}
function onWatchUnlink(p) {
  const id = mediaIdByPath(p);
  if (!id) return;
  let identity = null;
  try { const st = fs.statSync(p, { throwIfNoEntry: false }); identity = st ? `${st.dev}:${st.ino}` : null; } catch (e) {}
  // unlink 时文件已不在，拿不到 ino；用“路径+名字”先记下来，等 add 时再按名字/时间比对。
  // 更可靠的是在登记时就记下 ino：
  const entry = mediaMap.get(id);
  if (entry && typeof entry.ino === "number") identity = `${entry.dev ?? ""}:${entry.ino}`;
  if (identity != null) pendingUnlink.set(identity, { mediaId: id, path: p, name: entry?.name || "", at: Date.now() });
  setTimeout(() => {
    // 10 秒内没出现同 ino 的新文件，就是真删/移走了
    const pend = identity != null ? pendingUnlink.get(identity) : null;
    if (pend && pend.mediaId === id) {
      pendingUnlink.delete(identity);
      if (mediaMap.get(id)?.path === p) {
        const current = mediaMap.get(id);
        if (current) { current.missing = true; saveMediaMap(); }
        if (win && !win.isDestroyed()) win.webContents.send("xyq:media-deleted", { mediaId: id, path: p });
      }
    }
  }, 10000);
}
function onWatchAdd(p) {
  let identity = null;
  try { const st = fs.statSync(p); identity = `${st.dev}:${st.ino}`; } catch (e) { return; }
  const pend = pendingUnlink.get(identity);
  if (pend) {
    pendingUnlink.delete(identity);
    const entry = mediaMap.get(pend.mediaId);
    if (entry && entry.path === pend.path) {
      const newName = path.basename(p);
      let st = null;
      try { st = fs.statSync(p); } catch (e) {}
      entry.path = p; entry.name = newName; entry.missing = false;
      if (st) { entry.dev = st.dev; entry.ino = st.ino; }
      saveMediaMap();
      if (win && !win.isDestroyed()) {
        win.webContents.send("xyq:media-renamed", { mediaId: pend.mediaId, oldPath: pend.path, newPath: p, newName });
      }
    }
  }
}
function registerMedia(mediaId, filePath, name) {
  let dev = null, ino = null;
  try { const st = fs.statSync(filePath); dev = st.dev; ino = st.ino; } catch (e) {}
  mediaMap.set(String(mediaId), { path: filePath, name: name || path.basename(filePath), dev, ino, missing: ino == null });
  saveMediaMap();
  if (fs.existsSync(path.dirname(filePath))) ensureWatch(path.dirname(filePath));
}

function blockExternalRequests() {
  if (networkGuardReady) return;
  networkGuardReady = true;
  session.defaultSession.webRequest.onBeforeRequest({ urls: ["http://*/*", "https://*/*", "ws://*/*", "wss://*/*"] }, (details, callback) => {
    let allow = false;
    try {
      const u = new URL(details.url);
      const isLoopback = u.hostname === "127.0.0.1" || u.hostname === "localhost" || u.hostname === "[::1]";
      const isCurrentLocalServer = isLoopback && Number(u.port) === serverPort;
      if (isCurrentLocalServer && u.protocol === "https:") {
        callback({ redirectURL: u.href.replace(/^https:/i, "http:") });
        return;
      }
      const isPixverseMedia = u.protocol === "https:" && (u.hostname === "pixverse.ai" || u.hostname.endsWith(".pixverse.ai"));
      allow = (isCurrentLocalServer && u.protocol === "http:") || PIXVERSE_MEDIA_ORIGINS.has(u.origin) || isPixverseMedia;
      if (!allow) {
        blockedExternalRequestCount += 1;
        console.warn(`[network] blocked external origin ${u.origin}`);
      }
    } catch (_) {}
    callback({ cancel: !allow });
  });
}

// ---------- 静态文件服务（带 Range，视频拖动进度条能用） ----------
function serveFile(req, res, filePath) {
  fs.stat(filePath, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); res.end("Not Found"); return; }
    const ext = path.extname(filePath).toLowerCase();
    const type = MIME[ext] || "application/octet-stream";
    const range = req.headers.range;
    if (range) {
      const m = /bytes=(\d*)-(\d*)/.exec(range);
      if (m) {
        let start = m[1] ? parseInt(m[1], 10) : 0;
        let end = m[2] ? parseInt(m[2], 10) : st.size - 1;
        if (isNaN(start) || isNaN(end) || start >= st.size || start > end) {
          res.writeHead(416, { "Content-Range": `bytes */${st.size}` }); res.end(); return;
        }
        end = Math.min(end, st.size - 1);
        res.writeHead(206, {
          "Content-Type": type, "Accept-Ranges": "bytes",
          "Cache-Control": "no-store",
          "Content-Range": `bytes ${start}-${end}/${st.size}`,
          "Content-Length": end - start + 1,
        });
        fs.createReadStream(filePath, { start, end }).pipe(res);
        return;
      }
    }
    res.writeHead(200, { "Content-Type": type, "Accept-Ranges": "bytes", "Cache-Control": "no-store", "Content-Length": st.size });
    fs.createReadStream(filePath).pipe(res);
  });
}

function startServer() {
  if (staticServer && staticServer.listening) return Promise.resolve(staticServer);
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      try {
        const u = new URL(req.url, "http://127.0.0.1");
        const pathname = decodeURIComponent(u.pathname);
        // 验证中心 captcha SDK 会请求 /vc/setting；前置离线拦截将其
        // 改写到本地 __telemetry-disabled__ 路径。返回包内脚本配置，
        // 避免 204 导致 SDK 回退到相对 URL 并因无法解析域名而卡住启动。
        if (pathname === "/__telemetry-disabled__/vc/setting") {
          const verifyScript = `http://127.0.0.1:${serverPort}/assets/static/security/verifycenter-index.js`;
          const body = JSON.stringify({
            verify: {
              scene_level: "p2",
              js_v2: { cn: verifyScript },
              back_up_js_v2: { cn: [] },
            },
            sample: { sample_rate: 0, include_users: [], sample_granularity: "session", rules: {} },
            quota_rate: 0,
            timestamp: Date.now(),
          });
          res.writeHead(200, {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "no-store",
            "Access-Control-Allow-Origin": `http://127.0.0.1:${serverPort}`,
          });
          res.end(body);
          return;
        }
        // 遥测：画布代码会往 ./__telemetry-disabled__ 发请求，直接回 204，不再报 404/405。
        if (pathname === "/__telemetry-disabled__" || pathname.startsWith("/__telemetry-disabled__/") || pathname.endsWith("/__telemetry-disabled__")) {
          res.writeHead(204); res.end(); return;
        }
        // 离线本地画布不做二次验证；captcha loader 仍会请求 setting host。
        // 明确返回包内已有的验证中心脚本，避免它回退到相对路径后解析域名失败。
        if (pathname === "/monitor_web/settings/browser-settings") {
          const verifyScript = `http://127.0.0.1:${serverPort}/assets/static/security/verifycenter-index.js`;
          const body = JSON.stringify({
            verify: {
              scene_level: "p2",
              js_v2: { cn: verifyScript },
              back_up_js_v2: { cn: [] },
            },
            sample: { sample_rate: 0, include_users: [], sample_granularity: "session", rules: {} },
            quota_rate: 0,
            timestamp: Date.now(),
          });
          res.writeHead(200, {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "no-store",
            "Access-Control-Allow-Origin": `http://127.0.0.1:${serverPort}`,
          });
          res.end(body);
          return;
        }
        // SecSDK 的三份线上配置不随离线演示包分发；本地 mock 登录不依赖它们。
        // 空脚本只满足 loader 的资源完成状态，不引入登录/验证码行为或外部请求。
        if (/^\/obj\/security-secsdk\/(?:config|project|strategy)_2117\.js$/.test(pathname)) {
          res.writeHead(200, {
            "Content-Type": "text/javascript; charset=utf-8",
            "Cache-Control": "no-store",
            "Access-Control-Allow-Origin": "*",
          });
          res.end(";\n");
          return;
        }
        // 资产实时同步流：画布订阅它等初始事件。只发注释心跳、不发 data 事件，
        // 保持连接不断即可（画布不靠 SSE 数据启动，mock 层本身也返回空流）。
        if (pathname === "/api/biz/v1/asset/sse_asset") {
          res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive" });
          res.write(": ping\n\n");
          const iv = setInterval(() => { try { res.write(": ping\n\n"); } catch (e) { clearInterval(iv); } }, 10000);
          req.on("close", () => clearInterval(iv));
          return;
        }
        // 本地媒体：/__local-media__/<mediaId>，按登记的映射找原文件
        if (pathname.startsWith("/__local-media__/")) {
          const mediaId = decodeURIComponent(pathname.slice("/__local-media__/".length)).split("/")[0];
          const entry = mediaMap.get(mediaId);
          if (!entry || !fs.existsSync(entry.path)) { res.writeHead(404); res.end("media gone"); return; }
          serveFile(req, res, entry.path);
          return;
        }
        // 静态文件：只提供 APP_DIR 里的东西
        let rel = pathname.replace(/^\/+/, "");
        if (!rel || rel.endsWith("/")) rel += "index.html";
        const filePath = path.normalize(path.join(APP_DIR, rel));
        if (!filePath.startsWith(APP_DIR)) { res.writeHead(403); res.end("Forbidden"); return; }
        fs.stat(filePath, (err, st) => {
          if (!err && st.isFile()) { serveFile(req, res, filePath); return; }
          if (!err && st.isDirectory()) { serveFile(req, res, path.join(filePath, "index.html")); return; }
          // 单页路由兜底：/project?... 这类地址都回 index.html
          if (!path.extname(filePath)) { serveFile(req, res, path.join(APP_DIR, "index.html")); return; }
          res.writeHead(404); res.end("Not Found");
        });
      } catch (e) { try { res.writeHead(500); res.end("Server Error"); } catch (_) {} }
    });
    const tryPort = (i) => {
      if (i >= PORTS.length) { reject(new Error("8321-8324 端口都被占了")); return; }
      server.once("error", (e) => {
        if (e.code === "EADDRINUSE") { server.removeAllListeners("error"); tryPort(i + 1); }
        else reject(e);
      });
      server.listen(PORTS[i], "127.0.0.1", () => { serverPort = PORTS[i]; staticServer = server; resolve(server); });
    };
    tryPort(0);
  });
}

// ---------- PixVerse CLI ----------
// 以 `pixverse capabilities` 的输出为准；这里只做“调用 + 解析”，不写死模型列表。
// 登录由用户在终端做（pixverse auth login），主进程只调已登录好的 CLI。
function pixverseEnvironment() {
  const home = os.homedir();
  const dirs = [
    ...(process.env.PATH || "").split(path.delimiter),
    path.join(home, ".local", "bin"),
    path.join(home, ".npm-global", "bin"),
    path.join(home, ".volta", "bin"),
    "/opt/homebrew/bin",
    "/usr/local/bin",
    "/usr/bin",
    "/bin",
  ];
  const nvmRoot = path.join(home, ".nvm", "versions", "node");
  try {
    const versions = fs.readdirSync(nvmRoot).sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
    for (const version of versions) dirs.unshift(path.join(nvmRoot, version, "bin"));
  } catch (_) {}
  const uniqueDirs = [...new Set(dirs.filter(Boolean))];
  const env = { ...process.env, PATH: uniqueDirs.join(path.delimiter) };
  return env;
}
function resolvePixverseCommand(env) {
  const override = String(process.env.PIXVERSE_CLI_PATH || "").trim();
  if (override && fs.existsSync(override)) return override;
  for (const dir of String(env.PATH || "").split(path.delimiter)) {
    const candidate = path.join(dir, "pixverse");
    try { if (fs.statSync(candidate).isFile()) return candidate; } catch (_) {}
  }
  return "pixverse";
}
function runPixverse(args, opts = {}) {
  const timeoutMs = opts.timeoutMs || 10 * 60 * 1000;
  return new Promise((resolve) => {
    let out = "", err = "";
    let child;
    try {
      const env = { ...pixverseEnvironment(), ...(opts.env || {}) };
      child = spawn(resolvePixverseCommand(env), args, { timeout: timeoutMs, cwd: opts.cwd || undefined, env });
    } catch (e) { resolve({ ok: false, error: String(e && e.message || e) }); return; }
    child.stdout.on("data", (d) => { out += String(d); });
    child.stderr.on("data", (d) => { err += String(d); });
    child.on("error", (e) => resolve({ ok: false, error: String(e && e.message || e), stdout: out, stderr: err }));
    child.on("close", (code) => {
      if (code !== 0) resolve({ ok: false, error: (err || out || `pixverse exited ${code}`).slice(0, 1000), stdout: out, stderr: err, code });
      else resolve({ ok: true, stdout: out, stderr: err, code });
    });
  });
}
function tryParseJson(text) {
  if (!text) return null;
  try { return JSON.parse(text); } catch (e) {}
  // CLI 可能在 JSON 前后打日志：取最后一个完整的 {...} 块再试
  const start = text.lastIndexOf("\n{");
  const candidates = [];
  if (start >= 0) candidates.push(text.slice(start + 1));
  const first = text.indexOf("{");
  if (first >= 0) candidates.push(text.slice(first));
  for (const c of candidates) {
    try { return JSON.parse(c); } catch (e) {}
    try { return JSON.parse(c.slice(0, c.lastIndexOf("}") + 1)); } catch (e) {}
  }
  return null;
}
// 从 CLI 返回里抽“能播放的链接 + 资产 ID”，字段名以 capabilities/--help 为准，这里按常见名兜底。
function extractResult(obj, kind) {
  if (!obj || typeof obj !== "object") return null;
  // CLI 1.4.26 的实测 --json 顶层字段：视频 video_url/video_id，图片 image_url/image_id。
  // 不做字段名猜测；将来 CLI schema 改变时会明确报错，避免误把任务 ID 当播放链接。
  const urlKey = kind === "image" ? "image_url" : "video_url";
  const idKey = kind === "image" ? "image_id" : "video_id";
  return {
    url: typeof obj[urlKey] === "string" && obj[urlKey] ? obj[urlKey] : null,
    assetId: obj[idKey] != null ? String(obj[idKey]) : null,
    status: typeof obj.status === "string" ? obj.status : null,
    raw: obj,
  };
}
function sanitizePixverseError(value) {
  return String(value || "PixVerse CLI 请求失败")
    .replace(/\bBearer\s+[^\s,;]+/gi, "Bearer [已隐藏]")
    .replace(/((?:access|refresh)[_-]?token|api[_ -]?key|secret)\s*[:=]\s*[^\s,;]+/gi, "$1=[已隐藏]")
    .slice(0, 1200);
}
async function readPixverseAccountInfo() {
  const r = await runPixverse(["account", "info", "--json"], { timeoutMs: 30 * 1000 });
  if (!r.ok) return { ok: false, error: sanitizePixverseError(r.error || r.stderr || "PixVerse 未登录") };
  const data = tryParseJson(r.stdout);
  const balance = data && data.credits && data.credits.total;
  if (!Number.isFinite(balance)) return { ok: false, error: "PixVerse account info 未返回已核实的 credits.total 字段" };
  return {
    ok: true,
    balance,
    membershipCredits: Number.isFinite(data.credits.membership) ? data.credits.membership : null,
    bonusCredits: Number.isFinite(data.credits.bonus) ? data.credits.bonus : null,
    dailyCredits: Number.isFinite(data.credits.daily) ? data.credits.daily : null,
    memberLabel: typeof data.memberLabel === "string" ? data.memberLabel : null,
    accountName: [data.nickname, data.username, data.email].find(value => typeof value === "string" && value.trim()) || null,
    workspaceName: typeof data.workspace?.name === "string" ? data.workspace.name : null,
  };
}
async function readPixverseUsageFor(assetId) {
  const r = await runPixverse(["account", "usage", "--json", "--limit", "50"], { timeoutMs: 30 * 1000 });
  if (!r.ok) return { ok: false, error: sanitizePixverseError(r.error || "PixVerse usage 查询失败") };
  const data = tryParseJson(r.stdout);
  if (!data || !Array.isArray(data.items)) return { ok: false, error: "PixVerse account usage 未返回已核实的 items 字段" };
  const match = data.items.find(item => String(item.video_id ?? "") === String(assetId ?? ""));
  return {
    ok: true,
    total: Number.isFinite(data.total) ? data.total : null,
    page: Number.isFinite(data.page) ? data.page : null,
    limit: Number.isFinite(data.limit) ? data.limit : null,
    items: data.items.map(item => ({
      video_id: item.video_id == null ? null : String(item.video_id),
      credits: Number.isFinite(item.credits) ? item.credits : null,
      video_source: typeof item.video_source === "string" ? item.video_source : null,
      create_time: typeof item.create_time === "string" ? item.create_time : null,
    })),
    costCredits: match && Number.isFinite(match.credits) ? match.credits : null,
    matched: Boolean(match),
  };
}
async function loadPixverseCapabilities(mode) {
  if (PIXVERSE_CAPABILITIES_CACHE.has(mode)) return PIXVERSE_CAPABILITIES_CACHE.get(mode);
  const request = (async () => {
    const live = await runPixverse(["capabilities", "create", mode, "--json"], { timeoutMs: 60 * 1000 });
    if (live.ok) {
      const data = tryParseJson(live.stdout);
      if (data && data.capability && data.capability.models && data.capability.default_model) {
        return { ok: true, data, source: "cli" };
      }
      const parseError = `PixVerse CLI ${mode} capabilities 返回格式无效：${(live.stdout || "").slice(0, 500)}`;
      const snapshot = readPixverseCapabilitiesSnapshot(mode);
      return snapshot ? { ok: true, data: snapshot, source: "snapshot", warning: parseError } : { ok: false, error: parseError };
    }
    const snapshot = readPixverseCapabilitiesSnapshot(mode);
    return snapshot
      ? { ok: true, data: snapshot, source: "snapshot", warning: live.error || `PixVerse CLI ${mode} capabilities 读取失败` }
      : { ok: false, error: live.error || `PixVerse CLI ${mode} capabilities 读取失败` };
  })();
  PIXVERSE_CAPABILITIES_CACHE.set(mode, request);
  const result = await request;
  if (!result.ok) PIXVERSE_CAPABILITIES_CACHE.delete(mode);
  return result;
}
function readPixverseCapabilitiesSnapshot(mode) {
  try {
    const file = path.join(APP_DIR, "assets", "pixverse-capabilities", `${mode}.json`);
    const data = JSON.parse(fs.readFileSync(file, "utf8"));
    return data.capability && data.capability.models && data.capability.default_model ? data : null;
  } catch (_) { return null; }
}

// ---------- IPC ----------
function setupIpc() {
  if (ipcReady) return;
  ipcReady = true;
  ipcMain.handle("xyq:server-port", () => serverPort);
  ipcMain.handle("xyq:pixverse-ui-settings", () => getPixverseSettings());
  ipcMain.handle("xyq:pixverse-ui-settings-set-hidden", (_e, ids) => {
    try { return setHiddenModelIds(ids); }
    catch (error) { return { ok: false, error: sanitizePixverseError(error?.message || error) }; }
  });
  ipcMain.on("xyq:chatgpt-panel-bounds", (event, value) => {
    if (!win || win.isDestroyed() || event.sender !== win.webContents) return;
    const visible = Boolean(value && value.visible);
    if (!visible) {
      if (chatgptView) chatgptView.setBounds({ x: 0, y: 0, width: 0, height: 0 });
      return;
    }
    try {
      const view = ensureChatgptView();
      if (!view.webContents.isDestroyed() && view.webContents.getURL() === "") view.webContents.loadURL("https://chatgpt.com").catch(() => {});
      if (!chatgptViewAttached) {
        win.contentView.addChildView(view);
        chatgptViewAttached = true;
      }
      const b = value.bounds || {};
      const width = Math.max(0, Math.min(5000, Number(b.width) || 0));
      const height = Math.max(0, Math.min(5000, Number(b.height) || 0));
      view.setBounds({ x: Math.max(0, Math.round(Number(b.x) || 0)), y: Math.max(0, Math.round(Number(b.y) || 0)), width: Math.round(width), height: Math.round(height) });
    } catch (error) {
      event.sender.send("xyq:chatgpt-load-error", { description: String(error?.message || error) });
    }
  });
  ipcMain.handle("xyq:chatgpt-open-external", () => shell.openExternal("https://chatgpt.com"));
  ipcMain.handle("xyq:open-auth-url", (_e, rawUrl) => {
    try {
      const url = new URL(String(rawUrl || ""));
      if (url.protocol !== "https:") return { ok: false, error: "只允许打开 HTTPS 授权链接。" };
      return shell.openExternal(url.href).then(() => ({ ok: true }));
    } catch (error) { return { ok: false, error: sanitizePixverseError(error?.message || error) }; }
  });
  ipcMain.handle("xyq:pixverse-auth-start", (event) => {
    if (pixverseAuthProcess) return { ok: false, error: "PixVerse 登录流程已经在运行。" };
    const sender = event.sender;
    const env = pixverseEnvironment();
    let child;
    try { child = spawn(resolvePixverseCommand(env), ["auth", "login"], { env, stdio: ["ignore", "pipe", "pipe"] }); }
    catch (error) { return { ok: false, error: sanitizePixverseError(error?.message || error) }; }
    pixverseAuthProcess = child;
    let buffers = { stdout: "", stderr: "" };
    const flushLines = (key, chunk) => {
      buffers[key] += String(chunk);
      const lines = buffers[key].split(/\r?\n/);
      buffers[key] = lines.pop() || "";
      for (const line of lines) if (line.trim()) sendAuthOutput(sender, line);
      if (buffers[key].length > 4096) {
        sendAuthOutput(sender, buffers[key].slice(0, 4096));
        buffers[key] = "";
      }
    };
    child.stdout.on("data", chunk => flushLines("stdout", chunk));
    child.stderr.on("data", chunk => flushLines("stderr", chunk));
    child.on("error", error => {
      sendAuthOutput(sender, sanitizePixverseError(error?.message || error));
    });
    child.on("close", async code => {
      for (const key of ["stdout", "stderr"]) if (buffers[key].trim()) sendAuthOutput(sender, buffers[key]);
      if (pixverseAuthProcess === child) pixverseAuthProcess = null;
      if (sender && !sender.isDestroyed()) sender.send("xyq:pixverse-auth-finished", { ok: code === 0, code, account: await readPixverseAccountInfo() });
    });
    return { ok: true };
  });
  ipcMain.handle("xyq:pixverse-auth-cancel", () => {
    if (!pixverseAuthProcess) return { ok: true, running: false };
    pixverseAuthProcess.kill("SIGTERM");
    return { ok: true, running: true };
  });
  ipcMain.handle("xyq:pixverse-auth-logout", async () => {
    if (pixverseAuthProcess) return { ok: false, error: "登录流程仍在运行，请先取消后再退出。" };
    const result = await runPixverse(["auth", "logout"], { timeoutMs: 30 * 1000 });
    if (!result.ok) return { ok: false, error: sanitizePixverseError(result.error || result.stderr || "PixVerse logout 失败") };
    const account = await readPixverseAccountInfo();
    return { ok: !account.ok, error: account.ok ? "退出后账户仍显示已登录，请检查 PixVerse CLI 状态。" : null, account };
  });
  ipcMain.handle("xyq:register-media", (_e, mediaId, filePath, name) => {
    try { registerMedia(mediaId, filePath, name); return { ok: true }; }
    catch (e) { return { ok: false, error: String(e && e.message || e) }; }
  });
  ipcMain.handle("xyq:register-media-batch", (_e, list) => {
    try {
      const missing = [];
      for (const it of Array.isArray(list) ? list : []) {
        const filePath = it && (it.path || it.filePath);
        if (it && it.mediaId && filePath) {
          registerMedia(it.mediaId, filePath, it.name);
          if (!fs.existsSync(filePath)) missing.push(String(it.mediaId));
        }
      }
      return { ok: true, count: mediaMap.size, missing };
    } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
  });
  ipcMain.handle("xyq:unregister-media", (_e, mediaId) => {
    mediaMap.delete(String(mediaId)); saveMediaMap(); return { ok: true };
  });
  ipcMain.handle("xyq:resolve-media-path", (_e, mediaId) => {
    const entry = mediaMap.get(String(mediaId));
    if (!entry || !entry.path || !fs.existsSync(entry.path)) return { ok: false, error: "原文件已移动或删除" };
    return { ok: true, path: entry.path, name: entry.name || path.basename(entry.path) };
  });
  ipcMain.handle("xyq:rename-file", (_e, mediaId, newName) => {
    try {
      const entry = mediaMap.get(String(mediaId));
      if (!entry) return { ok: false, error: "找不到这个文件" };
      const clean = String(newName || "").replace(/[\\/:*?"<>|]/g, "").trim();
      if (!clean) return { ok: false, error: "新名字不合法" };
      const dir = path.dirname(entry.path);
      const ext = path.extname(entry.path);
      const base = clean.endsWith(ext) ? clean : clean + ext;
      const newPath = path.join(dir, base);
      if (newPath === entry.path) return { ok: true, newPath, newName: base };
      if (fs.existsSync(newPath)) return { ok: false, error: "同名文件已存在" };
      const oldPath = entry.path;
      fs.renameSync(oldPath, newPath);
      entry.path = newPath; entry.name = base; entry.missing = false;
      try { const st = fs.statSync(newPath); entry.dev = st.dev; entry.ino = st.ino; } catch (e) {}
      saveMediaMap();
      ensureWatch(dir);
      if (win && !win.isDestroyed()) win.webContents.send("xyq:media-renamed", { mediaId: String(mediaId), oldPath, newPath, newName: base });
      return { ok: true, newPath, newName: base };
    } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
  });

  ipcMain.handle("xyq:pixverse-capabilities", async (_e, mode) => {
    // capabilities 由本机 CLI 读取（其返回 source=bundled，不发起网络请求）；
    // 首次读取后只在主进程内缓存。CLI 不可用时仅回退到 PixVerse capabilities 快照。
    if (!["video", "image", "transition", "reference"].includes(mode)) return { ok: false, error: "不支持的 capabilities 类型" };
    return loadPixverseCapabilities(mode);
  });

  ipcMain.handle("xyq:pixverse-account-info", async () => readPixverseAccountInfo());
  ipcMain.handle("xyq:pixverse-account-usage", async (_e, assetId) => readPixverseUsageFor(assetId));

  ipcMain.handle("xyq:pixverse-generate", async (_e, payload) => {
    // payload: { kind:'video'|'image', mode, model, prompt, aspect, quality, duration, refPaths:[], audio }
    // 子命令与参数名以 `pixverse create --help` / 探测报告为准（见 README 对照表）：
    // 图生视频 -> create video --image；首尾帧 -> create transition --images 首帧 尾帧；
    // 参考视频 -> create reference --videos；文生图/图生图 -> create image。
    let postGenerationAccount = null;
    const refreshPostGenerationAccount = async () => {
      const [account, usage] = await Promise.all([
        readPixverseAccountInfo(),
        assetId ? readPixverseUsageFor(assetId) : Promise.resolve({ ok: false, costCredits: null }),
      ]);
      postGenerationAccount = account;
      return { account, usage };
    };
    let assetId = null;
    try {
      // 明确按 CLI 自身账户状态记录生成前余额；不保存账号身份字段。
      const accountBefore = await readPixverseAccountInfo();
      const p = payload || {};
      const kind = p.kind === "image" ? "image" : "video";
      const refs = Array.isArray(p.refPaths) ? p.refPaths.filter(Boolean) : [];
      let args;
      if (kind === "image") {
        if (p.mode === "inpaint") return { ok: false, error: "PixVerse CLI 当前没有局部重绘模式，暂不支持。" };
        args = ["create", "image"];
        if (p.prompt) args.push("--prompt", String(p.prompt));
        if (p.model) args.push("--model", String(p.model));
        if (p.quality) args.push("--quality", String(p.quality));
        if (p.detailLevel != null) {
          const capabilityResult = await loadPixverseCapabilities("image");
          const detail = capabilityResult?.ok
            ? capabilityResult.data?.capability?.models?.[p.model]?.parameters?.detail_level
            : null;
          if (!detail || detail.supported === false || !Array.isArray(detail.enum) || !detail.enum.includes(p.detailLevel)) {
            throw new Error(`模型 ${String(p.model || "")} 的 capabilities 未声明 detail_level=${String(p.detailLevel)}。`);
          }
          args.push("--detail-level", String(p.detailLevel));
        }
        if (refs.length === 1) args.push("--image", refs[0]);
        if (refs.length > 1) args.push("--images", ...refs);
      } else if (p.mode === "transition" && refs.length >= 2) {
        args = ["create", "transition"];
        if (p.prompt) args.push("--prompt", String(p.prompt));
        if (p.model) args.push("--model", String(p.model));
        if (p.duration) args.push("--duration", String(p.duration));
        if (p.quality) args.push("--quality", String(p.quality));
        args.push("--images", refs[0], refs[1]);
      } else if (p.mode === "reference-video" && refs.length >= 1) {
        args = ["create", "reference"];
        if (p.prompt) args.push("--prompt", String(p.prompt));
        if (p.model) args.push("--model", String(p.model));
        if (p.duration) args.push("--duration", String(p.duration));
        if (p.quality) args.push("--quality", String(p.quality));
        args.push("--videos", ...refs);
      } else {
        if (p.mode === "transition") return { ok: false, error: "首尾帧生成需要恰好两张已连接的图片。" };
        if (p.mode === "reference-video") return { ok: false, error: "参考视频生成需要至少一个已连接的视频。" };
        if (p.mode === "image_to_video" && !refs.length) return { ok: false, error: "图生视频需要已连接的图片。" };
        args = ["create", "video"];
        if (p.prompt) args.push("--prompt", String(p.prompt));
        if (p.model) args.push("--model", String(p.model));
        if (p.quality) args.push("--quality", String(p.quality));
        if (p.duration) args.push("--duration", String(p.duration));
        if (refs[0]) args.push("--image", refs[0]);
      }
      if (p.aspect && p.mode !== "transition") args.push("--aspect-ratio", String(p.aspect));
      if (p.audio === false) args.push("--no-audio");
      if (p.audio === true) args.push("--audio");
      if (p.relaxMode === true) args.push("--relax-mode");
      if (p.offPeak === true) args.push("--off-peak");
      if (p.count != null) args.push("--count", String(Math.max(1, Math.min(4, Number(p.count) || 1))));
      args.push("--json");
      const r = await runPixverse(args, { timeoutMs: 30 * 60 * 1000 });
      if (!r.ok) {
        const refreshed = await refreshPostGenerationAccount();
        return { ok: false, error: sanitizePixverseError(r.error || "pixverse create 失败"), balance: refreshed.account.ok ? refreshed.account.balance : null };
      }
      const parsed = tryParseJson(r.stdout);
      if (!parsed) {
        const refreshed = await refreshPostGenerationAccount();
        return { ok: false, error: "PixVerse CLI --json 返回无法解析", balance: refreshed.account.ok ? refreshed.account.balance : null };
      }
      const res = extractResult(parsed, kind);
      assetId = res.assetId;
      if (!res.url) {
        const refreshed = await refreshPostGenerationAccount();
        return { ok: false, error: `PixVerse CLI JSON 缺少实测字段 ${kind === "image" ? "image_url" : "video_url"}`, assetId: res.assetId, balance: refreshed.account.ok ? refreshed.account.balance : null };
      }
      try {
        const mediaUrl = new URL(res.url);
        if (mediaUrl.protocol !== "https:" || !mediaUrl.hostname.endsWith(".pixverse.ai")) {
          const refreshed = await refreshPostGenerationAccount();
          return { ok: false, error: "PixVerse 返回的播放 URL 不是受支持的 HTTPS PixVerse 地址", assetId: res.assetId, balance: refreshed.account.ok ? refreshed.account.balance : null };
        }
        PIXVERSE_MEDIA_ORIGINS.add(mediaUrl.origin);
      } catch (_) {
        const refreshed = await refreshPostGenerationAccount();
        return { ok: false, error: "PixVerse 返回的播放 URL 格式无效", assetId: res.assetId, balance: refreshed.account.ok ? refreshed.account.balance : null };
      }
      const refreshed = await refreshPostGenerationAccount();
      return {
        ok: true,
        url: res.url,
        assetId: res.assetId || null,
        status: res.status || null,
        costCredits: refreshed.usage.ok ? refreshed.usage.costCredits : null,
        balance: refreshed.account.ok ? refreshed.account.balance : null,
        balanceBefore: accountBefore.ok ? accountBefore.balance : null,
      };
    } catch (e) {
      const refreshed = await refreshPostGenerationAccount().catch(() => ({ account: { ok: false } }));
      return { ok: false, error: sanitizePixverseError(e && e.message || e), balance: refreshed.account?.ok ? refreshed.account.balance : null };
    }
  });

  ipcMain.handle("xyq:pixverse-pin", async (_e, assetId, hintName) => {
    try {
      const id = String(assetId || "").trim();
      if (!id) return { ok: false, error: "没有 asset ID" };
      const dir = resultsDir();
      // asset download <id> --dest <目录>（目标是目录，永不覆盖；不要只靠 cwd）
      const r = await runPixverse(["asset", "download", id, "--dest", dir, "--json"], { timeoutMs: 10 * 60 * 1000 });
      if (!r.ok) return { ok: false, error: r.error || "下载失败" };
      const parsed = tryParseJson(r.stdout);
      let filePath = null;
      if (parsed) {
        const cand = parsed.path || parsed.file || parsed.output || parsed.dest || (parsed.data && (parsed.data.path || parsed.data.file || parsed.data.dest));
        if (cand && typeof cand === "string") filePath = path.isAbsolute(cand) ? cand : path.join(dir, cand);
      }
      if (!filePath || !fs.existsSync(filePath)) {
        // 兜底：取 results 目录里最新改动的文件
        const files = fs.readdirSync(dir).map((f) => ({ f, t: fs.statSync(path.join(dir, f)).mtimeMs }))
          .sort((a, b) => b.t - a.t);
        if (files.length) filePath = path.join(dir, files[0].f);
      }
      if (!filePath || !fs.existsSync(filePath)) return { ok: false, error: "下载完成了但找不到文件" };
      const mediaId = "900000000007" + String(Date.now()).slice(-6);
      registerMedia(mediaId, filePath, hintName || path.basename(filePath));
      return { ok: true, mediaId, filePath, url: `http://127.0.0.1:${serverPort}/__local-media__/${mediaId}` };
    } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
  });
}

// ---------- 窗口 ----------
function buildMenu() {
  const template = [
    { label: "查看", submenu: [
      { label: "重新加载", accelerator: "CmdOrCtrl+R", click: (_m, w) => { if (w) w.reload(); } },
      { label: "强制重新加载", accelerator: "CmdOrCtrl+Shift+R", click: (_m, w) => { if (w) w.webContents.reloadIgnoringCache(); } },
      { type: "separator" },
      { label: "切换开发者工具", accelerator: "CmdOrCtrl+Shift+I", click: (_m, w) => { if (w) w.webContents.toggleDevTools(); } },
    ]},
    { label: "窗口", submenu: [{ role: "minimize" }, { role: "close" }] },
  ];
  try { Menu.setApplicationMenu(Menu.buildFromTemplate(template)); } catch (e) {}
}

async function createWindow() {
  loadMediaMap();
  await startServer();
  blockExternalRequests();
  setupIpc();
  buildMenu();
  win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1024, minHeight: 640,
    title: APP_TITLE, backgroundColor: "#0a0a0a", show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true, nodeIntegration: false, sandbox: false,
    },
  });
  win.once("ready-to-show", () => win.show());
  win.webContents.on("console-message", (_e, level, message) => {
    try {
      if (process.env.XYQ_DIAG !== "1") return;
      const safePrefixes = [
        "[XYQ_COORDINATOR_START] ",
        "[XYQ_COORDINATOR_LOADING] ",
        "[XYQ_COORDINATOR_MANAGER_START] ",
        "[XYQ_COORDINATOR_ROOT_CALLBACK] ",
        "[XYQ_COORDINATOR_SHOWCASE_UID] ",
        "[XYQ_HYDRATE_GATE_IN] ",
        "[XYQ_HYDRATE_GATE_OUT] ",
        "[XYQ_QUERY_ROOT_DOC] ",
        "[XYQ_NODE_SELECTION_DIAG]",
        "[XYQ_RUNTIME_SELECTION_DIAG]",
        "[XYQ_UPLOAD_DIAG]",
        "[XYQ_PROJECT_PAGE_READY_GATE] ",
        "[XYQ_CANVAS_MOUNTED]",
      ];
      if (!safePrefixes.some(prefix => message.startsWith(prefix))) return;
      const line = message.slice(0, 1200);
      console.log(`[renderer:${level}] ${line}`);
      if (message.startsWith("[XYQ_CANVAS_MOUNTED]")) {
        console.log(`[XYQ_CANVAS_MOUNTED_AFTER_MS] ${Date.now() - APP_PROCESS_STARTED_AT} ${line.slice("[XYQ_CANVAS_MOUNTED]".length)}`);
      }
    } catch (e) {}
  });
  if (process.env.XYQ_PRINT_SUBMIT_RUN === "1") {
    win.webContents.on("did-finish-load", () => {
      const capture = `(() => {
        const report = (method, url, body) => {
          const route = String(url || "");
          const label = route.indexOf("/api/biz/v1/agent/submit_run") >= 0 ? "SUBMIT_RUN"
            : route.indexOf("/api/biz/v1/agent/get_available_model_list") >= 0 ? "MODEL_LIST" : "";
          if (!label) return;
          const text = typeof body === "string" ? body : body == null ? "" : "[non-string request body]";
          console.log("[XYQ_" + label + "] " + String(method || "POST") + " " + route + " " + text.slice(0, 8000));
        };
        const oldFetch = window.fetch;
        if (oldFetch) window.fetch = function(input, init) {
          const url = typeof input === "string" ? input : input && input.url;
          const method = init && init.method || input && input.method || "GET";
          const isModelList = String(url || "").indexOf("/api/biz/v1/agent/get_available_model_list") >= 0;
          const body = init && init.body;
          if (body != null) report(method, url, body);
          else if (input && typeof input.clone === "function" && String(url || "").indexOf("/api/biz/v1/agent/submit_run") >= 0) {
            input.clone().text().then(text => report(method, url, text)).catch(() => report(method, url, ""));
          }
          const response = oldFetch.apply(this, arguments);
          if (isModelList && response && typeof response.then === "function") {
            response.then(result => result.clone().text()).then(text => console.log("[XYQ_MODEL_RESPONSE] " + text.slice(0, 8000))).catch(() => {});
          }
          return response;
        };
        const oldOpen = XMLHttpRequest.prototype.open;
        const oldSend = XMLHttpRequest.prototype.send;
        XMLHttpRequest.prototype.open = function(method, url) { this.__xyqCaptureMethod = method; this.__xyqCaptureUrl = url; return oldOpen.apply(this, arguments); };
        XMLHttpRequest.prototype.send = function(body) {
          const isModelList = String(this.__xyqCaptureUrl || "").indexOf("/api/biz/v1/agent/get_available_model_list") >= 0;
          if (isModelList) this.addEventListener("load", function() {
            try { console.log("[XYQ_MODEL_RESPONSE] " + String(this.responseText || "").slice(0, 8000)); } catch (_) {}
          }, { once: true });
          report(this.__xyqCaptureMethod, this.__xyqCaptureUrl, body);
          return oldSend.apply(this, arguments);
        };
      })()`;
      win.webContents.executeJavaScript(capture).catch((e) => console.error("submit_run capture hook failed", e.message));
    });
  }
  win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  win.webContents.on("will-navigate", (event, targetUrl) => {
    try {
      const target = new URL(targetUrl);
      if (target.origin !== `http://127.0.0.1:${serverPort}`) event.preventDefault();
    } catch (_) { event.preventDefault(); }
  });
  win.on("closed", () => { win = null; });
  await win.loadURL(`http://127.0.0.1:${serverPort}/index.html`);

  // 诊断模式：XYQ_DIAG=1 时，仅输出脱敏启动状态并自动退出（给离线启动排查用）
  if (process.env.XYQ_DIAG === "1") {
    win.webContents.executeJavaScript(`(() => {
      const root = document.querySelector("#root") || document.documentElement;
      let settled = false;
      let observer;
      const isVisible = node => {
        const rect = node.getBoundingClientRect();
        const style = getComputedStyle(node);
        return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.right > 0 && rect.top < innerHeight && rect.left < innerWidth && style.visibility !== "hidden" && style.display !== "none" && style.opacity !== "0";
      };
      const check = () => {
        if (settled) return;
        const nodes = Array.from(document.querySelectorAll(".react-flow__node"));
        const visibleNodes = nodes.filter(isVisible);
        const demoNodes = {
          image: visibleNodes.some(node => (node.textContent || "").includes("示例图片")),
          video: visibleNodes.some(node => (node.textContent || "").includes("示例视频")),
          text: visibleNodes.some(node => (node.textContent || "").includes("示例文本")),
        };
        if (Object.values(demoNodes).every(Boolean)) {
          settled = true;
          observer?.disconnect();
          console.log("[XYQ_CANVAS_MOUNTED]" + JSON.stringify({ visibleNodeCount: visibleNodes.length, demoNodes, elapsedSinceDocumentStartMs: Math.round(performance.now()) }));
        }
      };
      observer = new MutationObserver(check);
      observer.observe(root, { childList: true, subtree: true, attributes: true });
      check();
      setTimeout(() => observer.disconnect(), 14000);
    })()`).catch(() => {});
    setTimeout(async () => {
      try {
        const info = await win.webContents.executeJavaScript(`(() => {
          const r = document.getElementById('root');
          const pend = performance.getEntriesByType('resource').filter(e => e.responseEnd === 0).map(e => e.name.slice(0, 120));
          const safeUrl = (raw) => { try { const u = new URL(raw, location.href); return u.host + u.pathname; } catch (_) { return String(raw || "").split("?")[0].slice(0, 140); } };
          const flowNodes = Array.from(document.querySelectorAll(".react-flow__node"));
          const demoNodes = {
            image: flowNodes.some(node => (node.textContent || "").includes("示例图片")),
            video: flowNodes.some(node => (node.textContent || "").includes("示例视频")),
            text: flowNodes.some(node => (node.textContent || "").includes("示例文本")),
          };
          const storage = (() => { try { let bytes = 0; for (let i = 0; i < localStorage.length; i++) bytes += String(localStorage.getItem(localStorage.key(i)) || "").length; return { keyCount: localStorage.length, bytes, hasTeaCache: !!localStorage.getItem("__tea_cache_tokens_795647"), hasMsuuid: !!localStorage.getItem("__msuuid__"), hasLocalCanvasSave: !!localStorage.getItem("xyq_local_save_v1") }; } catch (e) { return { errorCategory: String(e && e.name || "StorageError") }; } })();
          return {
            rootChildren: r ? r.childElementCount : -1,
            rootElCount: r ? r.getElementsByTagName("*").length : -1,
            rootHasFlow: !!document.querySelector("[class*='react-flow']"),
            flowNodeCount: flowNodes.length,
            demoNodes,
            hasCanvasEl: !!document.querySelector("#root canvas"),
            shellPresent: !!document.getElementById("xyq-boot-shell"),
            shellTitle: (document.getElementById("xyq-boot-title") || {}).textContent || "",
            pendingResources: pend.map(safeUrl),
            diagnosticsEnabled: !!(window.electronAPI && window.electronAPI.diagnosticsEnabled),
            scriptCount: document.scripts.length,
            scriptUrls: Array.from(document.scripts).map((s) => s.src).filter(Boolean).map(safeUrl).slice(-40),
            jsResources: performance.getEntriesByType("resource").filter((e) => /\\.m?js(?:$|\\?)/i.test(e.name)).map((e) => safeUrl(e.name)).slice(-60),
            errors: (window.__xyqErrors || []).slice(-15).map((e) => ({ type: e.t, category: String(e.m || "").split(":")[0].slice(0, 80) })),
            mockLog: (window.__xyqMockLog || []).slice(-100).map((e) => ({ method: e.m, target: safeUrl(e.u) })),
            mockLogTotal: (window.__xyqMockLog || []).length,
            dbgKeys: Object.getOwnPropertyNames(window.__debugger || {}),
            storage,
            dbgHasCanvas: !!((window.__debugger || {}).canvas),
            title: document.title,
            url: safeUrl(location.href),
          };
        })()`);
        console.log("XYQ_DIAG " + JSON.stringify(info, null, 2));
        console.log("XYQ_BLOCKED_EXTERNAL_REQUESTS " + blockedExternalRequestCount);
      } catch (e) { console.log("XYQ_DIAG error " + String(e && e.message || e)); }
      app.quit();
    }, Math.max(15000, Number(process.env.XYQ_DIAG_AUTO_EXIT_MS) || 15000));
  }
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
app.on("activate", () => {
  if (!win || win.isDestroyed()) {
    win = null;
    createWindow().catch(error => console.error("[window] reopen failed:", error && error.message || error));
    return;
  }
  if (win.isMinimized()) win.restore();
  if (!win.isVisible()) win.show();
  win.focus();
});
