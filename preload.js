"use strict";

const { contextBridge, ipcRenderer, webUtils } = require("electron");

// TEA SDK 首次启动会尝试联网获取 web_id；离线 mock 会截断该请求。
// 预先写入本地演示值，避免首次打开卡住；不覆盖已有值。
try {
  const key = "__tea_cache_tokens_795647";
  if (!window.localStorage.getItem(key)) {
    const webId = "12" + String(Math.floor(Math.random() * 9e16) + 1e16).slice(0, 17);
    window.localStorage.setItem(key, JSON.stringify({
      web_id: webId,
      user_unique_id: "local-ui-preview",
      timestamp: Date.now() + 180 * 86400e3,
      _type_: "default",
    }));
  }
  if (!window.localStorage.getItem("__msuuid__")) {
    const uuid = window.crypto && window.crypto.randomUUID
      ? window.crypto.randomUUID()
      : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
          const r = Math.random() * 16 | 0;
          return (c === "x" ? r : (r & 3 | 8)).toString(16);
        });
    window.localStorage.setItem("__msuuid__", uuid);
  }
} catch (_) {
  // 页面初始化仍可继续；该演示缓存无账号或访问权限。
}

contextBridge.exposeInMainWorld("electronAPI", Object.freeze({
  isElectron: true,
  diagnosticsEnabled: process.env.XYQ_DIAG === "1",
  serverPort: () => ipcRenderer.invoke("xyq:server-port"),
  getPathForFile: file => webUtils.getPathForFile(file),
  registerMedia: (mediaId, filePath, name) => ipcRenderer.invoke("xyq:register-media", mediaId, filePath, name),
  registerMediaBatch: list => ipcRenderer.invoke("xyq:register-media-batch", list),
  unregisterMedia: mediaId => ipcRenderer.invoke("xyq:unregister-media", mediaId),
  resolveMediaPath: mediaId => ipcRenderer.invoke("xyq:resolve-media-path", mediaId),
  renameFile: (mediaId, newName) => ipcRenderer.invoke("xyq:rename-file", mediaId, newName),
  pixverseCapabilities: mode => ipcRenderer.invoke("xyq:pixverse-capabilities", mode),
  pixverseAccountInfo: () => ipcRenderer.invoke("xyq:pixverse-account-info"),
  pixverseAccountUsage: assetId => ipcRenderer.invoke("xyq:pixverse-account-usage", assetId),
  pixverseGenerate: payload => ipcRenderer.invoke("xyq:pixverse-generate", payload),
  pixversePin: (assetId, hintName) => ipcRenderer.invoke("xyq:pixverse-pin", assetId, hintName),
  onMediaRenamed: callback => {
    const listener = (_event, data) => callback(data);
    ipcRenderer.on("xyq:media-renamed", listener);
    return () => ipcRenderer.removeListener("xyq:media-renamed", listener);
  },
  onMediaDeleted: callback => {
    const listener = (_event, data) => callback(data);
    ipcRenderer.on("xyq:media-deleted", listener);
    return () => ipcRenderer.removeListener("xyq:media-deleted", listener);
  },
}));
