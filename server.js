'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');

const execFileAsync = promisify(execFile);
const ROOT = __dirname;
const RESULTS_DIR = path.join(ROOT, 'results');
const PORT_FILE = path.join(ROOT, '.pixverse-server-port');
const PORTS = [8321, 8322, 8323, 8324];
const MAX_BODY_BYTES = 48 * 1024 * 1024;
const MAX_REFERENCE_BYTES = 24 * 1024 * 1024;
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.mov': 'video/quicktime',
  '.webm': 'video/webm',
};

const additionalBinDirs = [
  path.join(os.homedir(), '.local', 'bin'),
  path.join(os.homedir(), '.npm-global', 'bin'),
  path.join(os.homedir(), '.volta', 'bin'),
  '/opt/homebrew/bin',
  '/usr/local/bin',
];
process.env.PATH = [...additionalBinDirs, process.env.PATH || ''].join(path.delimiter);

class HttpError extends Error {
  constructor(status, message, extra = {}) {
    super(message);
    this.status = status;
    this.extra = extra;
  }
}

function runPixverse(args, timeout = 330_000) {
  return execFileAsync('pixverse', args, {
    cwd: ROOT,
    env: process.env,
    timeout,
    maxBuffer: 12 * 1024 * 1024,
    windowsHide: true,
  });
}

function parseCliJson(stdout, label) {
  const text = String(stdout || '').trim();
  try {
    return JSON.parse(text);
  } catch {
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(text.slice(start, end + 1));
      } catch {
        // Keep the CLI error generic below; stdout may contain temporary URLs.
      }
    }
  }
  throw new HttpError(502, `PixVerse CLI 返回的 ${label} 不是有效 JSON。`);
}

let capabilityCache = null;
let capabilityCacheAt = 0;
async function getCapabilities(force = false) {
  if (!force && capabilityCache && Date.now() - capabilityCacheAt < 15_000) {
    return capabilityCache;
  }
  let videoRaw;
  let imageRaw;
  try {
    [videoRaw, imageRaw] = await Promise.all([
      runPixverse(['capabilities', 'create', 'video', '--json'], 30_000),
      runPixverse(['capabilities', 'create', 'image', '--json'], 30_000),
    ]);
  } catch (error) {
    throw new HttpError(503, cliErrorMessage(error, '读取 PixVerse 模型能力失败'));
  }
  const video = parseCliJson(videoRaw.stdout, '视频能力');
  const image = parseCliJson(imageRaw.stdout, '图片能力');
  if (!video.capability?.models || !image.capability?.models) {
    throw new HttpError(502, 'PixVerse CLI 没有返回可用的图片和视频模型能力。');
  }
  capabilityCache = {
    video: video.capability,
    image: image.capability,
    fetchedAt: new Date().toISOString(),
  };
  capabilityCacheAt = Date.now();
  return capabilityCache;
}

function cliErrorMessage(error, fallback) {
  const raw = String(error?.stderr || error?.message || fallback).trim();
  const redacted = raw
    .replace(/\b(Bearer\s+)[A-Za-z0-9._~+/-]+=*/gi, '$1[已隐藏]')
    .replace(/((?:access|refresh|id)[_-]?token|api[_-]?key|client[_-]?secret|authorization)(\s*[=:]\s*)[^\s,;]+/gi, '$1$2[已隐藏]');
  const lines = redacted.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  return lines.slice(-4).join('；').slice(0, 1000) || fallback;
}

function findDeepValue(value, acceptedKeys) {
  if (!value || typeof value !== 'object') return undefined;
  for (const [key, child] of Object.entries(value)) {
    if (acceptedKeys.has(key) && (typeof child === 'string' || typeof child === 'number')) return child;
  }
  for (const child of Object.values(value)) {
    const found = findDeepValue(child, acceptedKeys);
    if (found !== undefined) return found;
  }
  return undefined;
}

function findPlaybackUrl(result, type) {
  const keys = new Set(type === 'video'
    ? ['video_url', 'playback_url', 'play_url', 'asset_url', 'url']
    : ['image_url', 'playback_url', 'play_url', 'asset_url', 'url']);
  const value = findDeepValue(result, keys);
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
}

function findAssetId(result, type) {
  const keys = new Set(type === 'video'
    ? ['video_id', 'asset_id']
    : ['image_id', 'asset_id']);
  const value = findDeepValue(result, keys);
  return typeof value === 'string' || typeof value === 'number' ? String(value) : null;
}

function findCostCredits(result) {
  const value = findDeepValue(result, new Set(['cost_credits']));
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() && Number.isFinite(Number(value))) return Number(value);
  return null;
}

function cleanBase64(input) {
  const value = String(input || '').replace(/^data:[^;,]+;base64,/i, '').replace(/\s/g, '');
  if (!value || !/^[A-Za-z0-9+/]*={0,2}$/.test(value)) {
    throw new HttpError(400, '参考图编码无效，请重新上传图片。');
  }
  return value;
}

function extensionFor(mimeType, name) {
  const allowed = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']);
  const requested = path.extname(String(name || '')).toLowerCase();
  if (allowed.has(requested)) return requested;
  const byMime = {
    'image/png': '.png',
    'image/jpeg': '.jpg',
    'image/webp': '.webp',
    'image/gif': '.gif',
  };
  return byMime[String(mimeType || '').toLowerCase()] || '.img';
}

async function writeReferences(references, maxCount) {
  if (!Array.isArray(references)) throw new HttpError(400, '参考图列表格式无效。');
  if (references.length > maxCount) throw new HttpError(400, `当前模式最多接受 ${maxCount} 张参考图。`);
  const dir = await fs.promises.mkdtemp(path.join(os.tmpdir(), 'xyq-pixverse-'));
  const files = [];
  try {
    for (const reference of references) {
      const encoded = cleanBase64(reference?.data);
      const bytes = Buffer.from(encoded, 'base64');
      if (!bytes.length || bytes.length > MAX_REFERENCE_BYTES) {
        throw new HttpError(400, '参考图为空或超过 24 MB。');
      }
      const mimeType = String(reference?.mimeType || reference?.type || 'image/png').toLowerCase();
      if (!mimeType.startsWith('image/')) throw new HttpError(400, 'PixVerse 参考素材必须是图片。');
      const filePath = path.join(dir, `${crypto.randomUUID()}${extensionFor(mimeType, reference?.name)}`);
      await fs.promises.writeFile(filePath, bytes, { flag: 'wx', mode: 0o600 });
      files.push(filePath);
    }
    return { dir, files };
  } catch (error) {
    await fs.promises.rm(dir, { recursive: true, force: true }).catch(() => {});
    throw error;
  }
}

function modelParam(capability, modelId, name) {
  return capability.models?.[modelId]?.parameters?.[name] || null;
}

function validateSelectedParam(capability, modelId, name, value) {
  const model = modelParam(capability, modelId, name);
  const flag = capability.parameters?.[name]?.flag;
  if (!model || !flag || model.supported === false || !Array.isArray(model.enum)) {
    throw new HttpError(400, `当前 PixVerse CLI 模型能力没有声明 ${name} 参数。`);
  }
  const normalized = name === 'duration' ? Number(value) : String(value || '');
  if (normalized === '' || !model.enum.includes(normalized)) {
    throw new HttpError(400, `所选 ${name} 不在 PixVerse CLI 当前模型能力允许的范围内。`);
  }
  return { flag: String(flag).split(/\s+/)[0], value: String(normalized) };
}

async function createAsset(body) {
  if (!body || !['video', 'image'].includes(body.type)) throw new HttpError(400, '节点类型必须是 video 或 image。');
  const type = body.type;
  const mode = String(body.mode || '');
  const prompt = String(body.prompt || '').trim();
  if (!prompt) throw new HttpError(400, '请先填写提示词。');
  if (prompt.length > 20_000) throw new HttpError(400, '提示词不能超过 20,000 个字符。');

  const allCapabilities = await getCapabilities();
  const capability = allCapabilities[type];
  const modelId = String(body.model || capability.default_model || '');
  if (!Object.hasOwn(capability.models || {}, modelId)) throw new HttpError(400, '所选模型不在 PixVerse CLI 当前能力列表中，请刷新页面后重试。');
  if (type === 'image' && capability.models[modelId]?.display_name === 'Seedream 4.0') {
    throw new HttpError(400, '画布原有的 Seedream 4 模型已停用；请选择其他 PixVerse CLI 图片模型。');
  }

  let references = Array.isArray(body.references) ? body.references : [];
  let maxReferences = 0;
  if (type === 'video') {
    if (mode === 'transition' || mode === 'first_last_frame') {
      throw new HttpError(400, '当前 PixVerse CLI 能力没有首尾帧 transition 模式，暂不支持。');
    }
    const isI2V = mode === 'image_to_video';
    if (!isI2V && mode !== 'text_to_video') throw new HttpError(400, '视频生成模式无效。');
    if (!Object.hasOwn(capability.variants || {}, isI2V ? 'image_to_video' : 'text_to_video')) {
      throw new HttpError(400, '当前 PixVerse CLI 能力未声明所选视频模式。');
    }
    if (isI2V) {
      if (!capability.parameters?.image?.flag || !references.length) throw new HttpError(400, '图生视频需要上传一张参考图。');
      if (references.length > 1) throw new HttpError(400, '当前 PixVerse CLI 的视频能力只接受一张参考图。');
      maxReferences = 1;
    } else if (references.length) {
      throw new HttpError(400, '文生视频模式不使用参考图；请切换到图生视频。');
    }
  } else {
    const isI2I = mode === 'image_to_image';
    if (!isI2I && mode !== 'text_to_image') throw new HttpError(400, '图片生成模式无效。');
    if (isI2I) {
      if (!capability.parameters?.image && !capability.parameters?.images) throw new HttpError(400, '当前 PixVerse CLI 能力未声明图生图输入。');
      if (!references.length) throw new HttpError(400, '图生图需要上传至少一张参考图。');
      const imageCount = Number(modelParam(capability, modelId, 'images')?.max_count || 0);
      if (imageCount < 1) throw new HttpError(400, '所选图片模型的 CLI 能力没有声明图生图输入。');
      maxReferences = imageCount;
    } else if (references.length) {
      throw new HttpError(400, '文生图模式不使用参考图；请切换到图生图。');
    }
  }

  const promptFlag = capability.parameters?.prompt?.flag;
  const modelFlag = capability.parameters?.model?.flag;
  const jsonFlag = capability.parameters?.json?.flag;
  if (!promptFlag || !modelFlag || !jsonFlag) throw new HttpError(502, 'PixVerse CLI 当前能力缺少必要的创建参数。');

  let temp = null;
  try {
    if (references.length) temp = await writeReferences(references, maxReferences);
    const args = ['create', type, promptFlag, prompt, modelFlag, modelId];
    if (type === 'video' && mode === 'image_to_video') args.push(capability.parameters.image.flag, temp.files[0]);
    if (type === 'image' && mode === 'image_to_image') {
      const imageFlag = references.length > 1 && capability.parameters.images?.flag
        ? capability.parameters.images.flag
        : capability.parameters.image?.flag;
      if (!imageFlag) throw new HttpError(400, '当前 PixVerse CLI 能力未声明参考图参数。');
      args.push(imageFlag);
      if (imageFlag === capability.parameters.images?.flag && references.length > 1) args.push(...temp.files);
      else args.push(temp.files[0]);
    }

    for (const [name, requestValue] of [['quality', body.quality], ['aspect_ratio', body.aspectRatio]]) {
      if (requestValue == null || requestValue === '') continue;
      const selected = validateSelectedParam(capability, modelId, name, requestValue);
      if (selected) args.push(selected.flag, selected.value);
    }
    if (type === 'video' && body.duration != null && body.duration !== '') {
      const selected = validateSelectedParam(capability, modelId, 'duration', body.duration);
      if (selected) args.push(selected.flag, selected.value);
    }
    args.push(jsonFlag);

    let cliResult;
    try {
      cliResult = await runPixverse(args, 330_000);
    } catch (error) {
      throw new HttpError(502, cliErrorMessage(error, 'PixVerse 生成失败。'));
    }
    const result = parseCliJson(cliResult.stdout, `${type}生成结果`);
    const playUrl = findPlaybackUrl(result, type);
    const assetId = findAssetId(result, type);
    const costCredits = findCostCredits(result);
    if (!playUrl) {
      throw new HttpError(502, 'PixVerse CLI 返回结果里没有可播放 URL；系统不会自动下载。请先检查 CLI 结果字段，再决定是否改用下载方案。', {
        assetId,
        costCredits,
        type,
      });
    }
    if (!assetId) {
      throw new HttpError(502, 'PixVerse CLI 返回了播放 URL，但没有图片或视频 asset ID，无法提供本地固定功能。', {
        playUrl,
        costCredits,
        type,
      });
    }
    return { type, model: modelId, playUrl, assetId, costCredits };
  } finally {
    if (temp?.dir) await fs.promises.rm(temp.dir, { recursive: true, force: true }).catch(() => {});
  }
}

async function listFilesRecursive(dir) {
  let entries;
  try { entries = await fs.promises.readdir(dir, { withFileTypes: true }); }
  catch (error) { if (error.code === 'ENOENT') return []; throw error; }
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await listFilesRecursive(fullPath));
    else if (entry.isFile()) files.push(fullPath);
  }
  return files;
}

function findDownloadedPath(json, resultsDir) {
  const candidates = [];
  function walk(value) {
    if (!value || typeof value !== 'object') return;
    for (const [key, child] of Object.entries(value)) {
      if (/^(?:path|file|file_path|output_path|download_path)$/i.test(key) && typeof child === 'string') candidates.push(child);
      walk(child);
    }
  }
  walk(json);
  for (const candidate of candidates) {
    const resolved = path.isAbsolute(candidate) ? path.resolve(candidate) : path.resolve(ROOT, candidate);
    const relative = path.relative(resultsDir, resolved);
    if (relative && !relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative)) return resolved;
  }
  return null;
}

async function pinAsset(body) {
  const assetId = String(body?.assetId || '');
  const type = String(body?.type || '');
  if (!/^[A-Za-z0-9._:-]{1,200}$/.test(assetId)) throw new HttpError(400, 'PixVerse asset ID 格式无效。');
  if (!['video', 'image'].includes(type)) throw new HttpError(400, '固定到本地只支持图片或视频。');
  await fs.promises.mkdir(RESULTS_DIR, { recursive: true });
  const before = new Set(await listFilesRecursive(RESULTS_DIR));
  let result;
  try {
    const response = await runPixverse(['asset', 'download', assetId, '--type', type, '--dest', RESULTS_DIR, '--json'], 180_000);
    result = parseCliJson(response.stdout, '下载结果');
  } catch (error) {
    throw new HttpError(502, cliErrorMessage(error, 'PixVerse 资产下载失败。'));
  }

  let downloaded = findDownloadedPath(result, RESULTS_DIR);
  if (!downloaded || !fs.existsSync(downloaded)) {
    const newFiles = (await listFilesRecursive(RESULTS_DIR)).filter(file => !before.has(file));
    const wantedExts = type === 'video'
      ? new Set(['.mp4', '.mov', '.webm'])
      : new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg']);
    downloaded = newFiles.find(file => wantedExts.has(path.extname(file).toLowerCase())) || newFiles[0] || null;
  }
  if (!downloaded) throw new HttpError(502, 'PixVerse 下载命令已完成，但未能在 results/ 中定位到产物文件。');
  const resolved = path.resolve(downloaded);
  const relative = path.relative(RESULTS_DIR, resolved);
  if (!relative || relative.startsWith(`..${path.sep}`) || relative === '..' || path.isAbsolute(relative)) {
    throw new HttpError(502, 'PixVerse 下载结果路径不在 results/ 目录中。');
  }
  return {
    assetId,
    type,
    localUrl: `/results/${relative.split(path.sep).map(encodeURIComponent).join('/')}`,
    fileName: path.basename(resolved),
  };
}

function sendJson(response, status, body) {
  const payload = Buffer.from(JSON.stringify(body));
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': payload.length,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  response.end(payload);
}

async function readJson(request) {
  if (!String(request.headers['content-type'] || '').toLowerCase().startsWith('application/json')) {
    throw new HttpError(415, '本地 PixVerse 接口只接受 application/json。');
  }
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new HttpError(413, '请求超过 48 MB，请缩小参考图后重试。');
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw new HttpError(400, '请求 JSON 格式无效。'); }
}

function isLocalOrigin(request, port) {
  const host = String(request.headers.host || '').toLowerCase();
  if (!/^(?:127\.0\.0\.1|localhost)(?::\d+)?$/.test(host)) return false;
  const origin = request.headers.origin;
  if (!origin) return true;
  try {
    const url = new URL(origin);
    const originPort = Number(url.port || (url.protocol === 'https:' ? 443 : 80));
    return url.protocol === 'http:' && ['127.0.0.1', 'localhost'].includes(url.hostname) && originPort === port;
  } catch {
    return false;
  }
}

function applyHtmlAddons(html) {
  const style = '<link rel="stylesheet" href="/assets/pixverse-local.css">';
  const script = '<script defer src="/assets/pixverse-local.js"></script>';
  let output = html;
  if (!output.includes('/assets/pixverse-local.css')) output = output.replace('</head>', `${style}</head>`);
  if (!output.includes('/assets/pixverse-local.js')) output = output.replace('</body>', `${script}</body>`);
  return output;
}

function safeStaticPath(pathname) {
  let decoded;
  try { decoded = decodeURIComponent(pathname); }
  catch { return null; }
  if (decoded.includes('\0') || decoded.includes('\\')) return null;
  const candidate = path.resolve(ROOT, `.${decoded}`);
  const relative = path.relative(ROOT, candidate);
  if (relative.startsWith(`..${path.sep}`) || relative === '..' || path.isAbsolute(relative)) return null;
  return candidate;
}

function sendFile(request, response, filePath, isIndex = false, spaFallback = false) {
  fs.promises.stat(filePath).then(stat => {
    if (!stat.isFile()) return sendJson(response, 404, { error: '文件不存在。' });
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const headers = {
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': isIndex || filePath.includes('pixverse-local.') ? 'no-store' : 'public, max-age=300',
    };
    const range = request.headers.range;
    if (!isIndex && range && /^bytes=\d*-\d*$/.test(range)) {
      const [startText, endText] = range.slice(6).split('-');
      const start = startText ? Number(startText) : Math.max(0, stat.size - Number(endText));
      const end = endText && startText ? Math.min(Number(endText), stat.size - 1) : stat.size - 1;
      if (start >= stat.size || end < start) {
        response.writeHead(416, { 'Content-Range': `bytes */${stat.size}` });
        return response.end();
      }
      headers['Content-Range'] = `bytes ${start}-${end}/${stat.size}`;
      headers['Content-Length'] = end - start + 1;
      response.writeHead(206, headers);
      if (request.method === 'HEAD') return response.end();
      return fs.createReadStream(filePath, { start, end }).pipe(response);
    }
    if (isIndex) {
      const html = Buffer.from(applyHtmlAddons(fs.readFileSync(filePath, 'utf8')));
      headers['Content-Length'] = html.length;
      response.writeHead(200, headers);
      if (request.method === 'HEAD') response.end();
      else response.end(html);
      return;
    }
    headers['Content-Length'] = stat.size;
    response.writeHead(200, headers);
    if (request.method === 'HEAD') return response.end();
    fs.createReadStream(filePath).pipe(response);
  }).catch(() => {
    if (spaFallback && !isIndex) return sendFile(request, response, path.join(ROOT, 'index.html'), true, false);
    return sendJson(response, 404, { error: '文件不存在。' });
  });
}

function createServer(port) {
  return http.createServer(async (request, response) => {
    let url;
    try { url = new URL(request.url, `http://127.0.0.1:${port}`); }
    catch { return sendJson(response, 400, { error: '请求地址无效。' }); }

    if (url.pathname.startsWith('/__pixverse/')) {
      if (!isLocalOrigin(request, port)) return sendJson(response, 403, { error: '只允许从本机画布调用此接口。' });
      try {
        if (request.method === 'GET' && url.pathname === '/__pixverse/capabilities') {
          const refresh = url.searchParams.get('refresh') === '1';
          return sendJson(response, 200, await getCapabilities(refresh));
        }
        if (request.method === 'POST' && url.pathname === '/__pixverse/generate') {
          const body = await readJson(request);
          return sendJson(response, 200, await createAsset(body));
        }
        if (request.method === 'POST' && url.pathname === '/__pixverse/pin') {
          const body = await readJson(request);
          return sendJson(response, 200, await pinAsset(body));
        }
        return sendJson(response, 404, { error: '本地 PixVerse 路由不存在。' });
      } catch (error) {
        const body = { error: error instanceof HttpError ? error.message : '本地 PixVerse 服务发生错误。' };
        if (error instanceof HttpError) Object.assign(body, error.extra);
        return sendJson(response, error.status || 500, body);
      }
    }

    if (!['GET', 'HEAD'].includes(request.method)) return sendJson(response, 405, { error: '只允许读取静态文件。' });
    let pathname = url.pathname === '/' ? '/index.html' : url.pathname;
    const filePath = safeStaticPath(pathname);
    if (!filePath) return sendJson(response, 400, { error: '文件路径无效。' });
    const isIndex = path.basename(filePath) === 'index.html';
    const spaFallback = !isIndex
      && !path.extname(pathname)
      && !pathname.startsWith('/assets/')
      && !pathname.startsWith('/results/')
      && !pathname.startsWith('/__');
    sendFile(request, response, filePath, isIndex, spaFallback);
  });
}

function openBrowser(url) {
  if (process.env.XYQ_NO_OPEN === '1') return;
  let command;
  let args;
  if (process.platform === 'darwin') { command = 'open'; args = [url]; }
  else if (process.platform === 'win32') { command = 'cmd'; args = ['/c', 'start', '', url]; }
  else { command = 'xdg-open'; args = [url]; }
  execFile(command, args, { windowsHide: true }, () => {});
}

function preferredPort() {
  try {
    const stored = Number(fs.readFileSync(PORT_FILE, 'utf8').trim());
    return PORTS.includes(stored) ? stored : null;
  } catch { return null; }
}

async function listenOnAvailablePort() {
  const preferred = preferredPort();
  const ordered = preferred ? [preferred, ...PORTS.filter(port => port !== preferred)] : PORTS;
  for (const port of ordered) {
    const server = createServer(port);
    try {
      await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(port, '127.0.0.1', resolve);
      });
      await fs.promises.writeFile(PORT_FILE, String(port), { mode: 0o600 }).catch(() => {});
      return { server, port };
    } catch (error) {
      server.close();
      if (error.code !== 'EADDRINUSE') throw error;
    }
  }
  throw new Error('8321-8324 端口都被占用，请先关闭其他本地服务。');
}

listenOnAvailablePort().then(({ server, port }) => {
  const url = `http://127.0.0.1:${port}/`;
  console.log(`小云雀 PixVerse 本地画布已启动：${url}`);
  console.log('仅监听 127.0.0.1；CLI 登录态由 PixVerse 自己管理；关闭此窗口即可停止。');
  openBrowser(url);
  const close = () => server.close(() => process.exit(0));
  process.on('SIGINT', close);
  process.on('SIGTERM', close);
}).catch(error => {
  console.error(error.message || '本地 PixVerse 服务启动失败。');
  process.exitCode = 1;
});
