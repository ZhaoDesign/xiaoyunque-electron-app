(function () {
  "use strict";

  var targets = {
    "图生视频": "./assets/icons/attempt-image-to-video.svg",
    "首尾帧生成视频": "./assets/icons/attempt-first-last-frame.svg",
    "参考视频复刻": "./assets/icons/attempt-reference-video.svg",
  };
  var templates = new Map();
  var serial = 0;

  function loadSvg(url) {
    if (!templates.has(url)) {
      templates.set(url, fetch(url, { credentials: "same-origin" })
        .then(function (response) {
          if (!response.ok) throw new Error("SVG load failed: " + response.status);
          return response.text();
        })
        .then(function (markup) {
          var parsed = new DOMParser().parseFromString(markup, "image/svg+xml");
          var svg = parsed.documentElement;
          if (svg.localName !== "svg" || parsed.querySelector("parsererror")) throw new Error("Invalid SVG");
          return svg;
        }));
    }
    return templates.get(url);
  }

  function restoreButton(button) {
    if (button.dataset.xyqAttemptIconRestored === "true") return;
    var label = button.querySelector("span");
    var name = (label && label.textContent || "").trim();
    var url = targets[name];
    if (!url) return;

    button.dataset.xyqAttemptIconRestored = "loading";
    loadSvg(url).then(function (template) {
      if (!button.isConnected) return;
      var currentLabel = button.querySelector("span");
      if (!currentLabel || (currentLabel.textContent || "").trim() !== name) return;
      var svg = document.importNode(template, true);
      var mask = svg.querySelector("mask");
      var maskPath = svg.querySelector("path[mask]");
      if (mask && maskPath) {
        var oldId = mask.id;
        var newId = "xyq-attempt-mask-" + (++serial);
        mask.id = newId;
        maskPath.setAttribute("mask", "url(#" + newId + ")");
        if (oldId === newId) maskPath.setAttribute("mask", "url(#" + oldId + ")");
      }
      var oldSvg = button.querySelector("svg");
      if (oldSvg) oldSvg.replaceWith(svg);
      button.dataset.xyqAttemptIconRestored = "true";
    }).catch(function (error) {
      delete button.dataset.xyqAttemptIconRestored;
      console.error("[xyq] Attempt icon restore failed", error);
    });
  }

  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    if (root.matches && root.matches('button[data-action="empty-node-quick-skill"]')) restoreButton(root);
    root.querySelectorAll('button[data-action="empty-node-quick-skill"]').forEach(restoreButton);
  }

  function start() {
    scan(document);
    new MutationObserver(function (records) {
      records.forEach(function (record) {
        record.addedNodes.forEach(function (node) { if (node.nodeType === 1) scan(node); });
      });
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
