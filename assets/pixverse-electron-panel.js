(() => {
  'use strict';

  const PANEL_SELECTOR = '[data-xyq-selected-video-footer-panel="true"],[data-xyq-selected-image-footer-panel="true"]';
  const SETTINGS_KEY = 'xyq_pixverse_electron_settings_v1';
  const RESULTS_KEY = 'xyq_pixverse_results_v1';
  const USAGE_HISTORY_KEY = 'xyq_pixverse_observed_usage_v1';
  const state = {
    capabilities: {},
    error: '',
    settings: readSettings(),
    results: readStore(RESULTS_KEY),
    observedCosts: readStore(USAGE_HISTORY_KEY),
    hiddenModelIds: [],
    hiddenModelSettingsReady: false,
    chatgptMode: false,
    chatgptControls: null,
    settingsDialog: null,
    statuses: new Map(),
    busy: new Set(),
    promptEditors: new WeakSet(),
    actionLayoutPending: new WeakSet(),
    actionOffsets: new WeakMap(),
    balance: null,
    balanceDisplay: null,
    creditUsage: null,
    resultRoot: null,
    scanQueued: false,
    activePromptNode: null,
    promptOffsets: new WeakMap(),
    promptLayoutPending: new WeakSet(),
    observedPromptViewports: new WeakSet(),
    nativeSettingsRoot: null,
  };

  function readStore(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '{}');
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    } catch { return {}; }
  }

  function writeStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (error) { console.warn('PixVerse 本地结果保存失败。', error); }
  }

  function readSettings() {
    try {
      const value = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    } catch {
      return {};
    }
  }

  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings)); }
    catch (error) { console.warn('PixVerse 面板设置保存失败。', error); }
  }

  function nodeIdFor(panel) {
    const type = panelType(panel);
    const nodes = [...document.querySelectorAll('.react-flow__node[data-id]')];
    const kindOf = node => {
      const identity = `${node?.getAttribute('data-type') || ''} ${String(node?.className || '')}`.toLowerCase();
      if (identity.includes('video')) return 'video';
      if (identity.includes('image') || identity.includes('picture')) return 'image';
      return null;
    };
    const matching = nodes.filter(node => kindOf(node) === type);
    const directNode = panel.closest('.react-flow__node[data-id]');
    if (directNode && kindOf(directNode) === type) return directNode.dataset.id;

    const selected = matching.filter(node => node.classList.contains('selected') || node.getAttribute('aria-selected') === 'true');
    if (selected.length === 1) return selected[0].dataset.id;

    const active = state.activePromptNode;
    if (active?.type === type && matching.some(node => node.dataset.id === active.id)) return active.id;

    const storedId = panel.getAttribute('data-node-id');
    if (storedId && matching.some(node => node.dataset.id === storedId)) return storedId;

    const raised = matching.filter(node => {
      const zIndex = Number.parseInt(node.style.zIndex || getComputedStyle(node).zIndex, 10);
      return zIndex >= 10;
    });
    return raised.length === 1 ? raised[0].dataset.id : null;
  }

  function rememberPromptNode(target) {
    const node = target?.closest?.('.react-flow__node[data-id]');
    if (!node) return;
    const identity = `${node.getAttribute('data-type') || ''} ${String(node.className || '')}`.toLowerCase();
    const type = identity.includes('video') ? 'video' :
      identity.includes('image') || identity.includes('picture') ? 'image' : null;
    state.activePromptNode = type ? { id: node.dataset.id, type } : null;
  }

  function panelType(panel) {
    if (panel.hasAttribute('data-xyq-selected-video-footer-panel')) return 'video';
    if (panel.hasAttribute('data-xyq-selected-image-footer-panel')) return 'image';
    if (panel.querySelector('button[data-action="video-generate-submit"],button[data-action="video-cancel-pre-submit"]')) return 'video';
    if (panel.querySelector('button[data-action="image-generate-submit"],button[data-action="image-cancel-pre-submit"]')) return 'image';
    return null;
  }

  // The canvas bundle does not ship our data-xyq selectors. Find its native
  // prompt surface by the stable toolbar/editor classes and mark the actual
  // active surface before any PixVerse controls are rendered.
  function markNativePanels() {
    for (const toolbar of document.querySelectorAll('.xyq-canvas-generation-toolbar')) {
      const videoSubmit = toolbar.querySelector('button[data-action="video-generate-submit"],button[data-action="video-cancel-pre-submit"]');
      const imageSubmit = toolbar.querySelector('button[data-action="image-generate-submit"],button[data-action="image-cancel-pre-submit"]');
      const type = videoSubmit ? 'video' : imageSubmit ? 'image' : null;
      if (!type) continue;

      let panel = toolbar.parentElement;
      while (panel && panel !== document.body) {
        const editor = panel.querySelector('.xyq-canvas-rich-prompt-editor,[contenteditable="true"]');
        if (editor && panel.querySelector('.xyq-canvas-generation-toolbar') === toolbar) break;
        panel = panel.parentElement;
      }
      if (!panel || panel === document.body) continue;

      const typeAttribute = type === 'video'
        ? 'data-xyq-selected-video-footer-panel'
        : 'data-xyq-selected-image-footer-panel';
      const otherAttribute = type === 'video'
        ? 'data-xyq-selected-image-footer-panel'
        : 'data-xyq-selected-video-footer-panel';
      if (!panel.hasAttribute(typeAttribute)) panel.setAttribute(typeAttribute, 'true');
      if (panel.hasAttribute(otherAttribute)) panel.removeAttribute(otherAttribute);
      const nodeId = nodeIdFor(panel);
      if (nodeId && panel.getAttribute('data-node-id') !== String(nodeId)) panel.setAttribute('data-node-id', String(nodeId));
    }
  }

  function keepPromptPanelInsideCanvas(panel, nodeId) {
    if (!panel?.isConnected || state.promptLayoutPending.has(panel)) return;
    const previous = state.promptOffsets.get(panel);
    const sameNode = previous?.nodeId === String(nodeId || '');
    const offset = sameNode ? previous : { nodeId: String(nodeId || ''), x: 0, y: 0 };
    if (!sameNode && previous) panel.style.removeProperty('translate');
    state.promptOffsets.set(panel, offset);
    state.promptLayoutPending.add(panel);
    requestAnimationFrame(() => {
      state.promptLayoutPending.delete(panel);
      if (!panel.isConnected) return;
      const viewport = panel.closest('.react-flow') || document.querySelector('.react-flow');
      if (!viewport) return;
      const bounds = viewport.getBoundingClientRect();
      const rect = panel.getBoundingClientRect();
      const gutter = 12;
      const baseLeft = rect.left - offset.x;
      const baseTop = rect.top - offset.y;
      const leftLimit = bounds.left + gutter;
      const rightLimit = bounds.right - gutter;
      const topLimit = bounds.top + gutter;
      const bottomLimit = bounds.bottom - gutter;
      let x = 0;
      let y = 0;
      if (rect.width <= rightLimit - leftLimit && (baseLeft < leftLimit || baseLeft + rect.width > rightLimit)) {
        x = (leftLimit + rightLimit - rect.width) / 2 - baseLeft;
      } else if (baseLeft < leftLimit) {
        x = leftLimit - baseLeft;
      } else if (baseLeft + rect.width > rightLimit) {
        x = rightLimit - baseLeft - rect.width;
      }
      if (rect.height <= bottomLimit - topLimit && (baseTop < topLimit || baseTop + rect.height > bottomLimit)) {
        y = Math.max(topLimit - baseTop, bottomLimit - baseTop - rect.height);
      } else if (baseTop < topLimit) {
        y = topLimit - baseTop;
      } else if (baseTop + rect.height > bottomLimit) {
        y = bottomLimit - baseTop - rect.height;
      }
      offset.x = x;
      offset.y = y;
      if (x || y) panel.style.setProperty('translate', `${x}px ${y}px`, 'important');
      else panel.style.removeProperty('translate');
    });
  }

  function observePromptViewport() {
    const viewport = document.querySelector('.react-flow');
    if (!viewport || state.observedPromptViewports.has(viewport) || typeof ResizeObserver !== 'function') return;
    state.observedPromptViewports.add(viewport);
    new ResizeObserver(() => {
      for (const panel of document.querySelectorAll(PANEL_SELECTOR)) {
        keepPromptPanelInsideCanvas(panel, nodeIdFor(panel));
      }
    }).observe(viewport);
  }

  function capability(type) { return state.capabilities?.[type] || null; }

  function modelsFor(type) {
    const models = capability(type)?.models || {};
    const visible = Object.entries(models).filter(([id]) => !isModelHidden(type, id));
    return visible.length ? visible : Object.entries(models);
  }

  function vendorForModel(id) {
    const key = String(id || '').toLowerCase();
    if (key === 'v6' || key.startsWith('pixverse-')) return { key: 'pixverse', label: 'PixVerse' };
    if (key.startsWith('gpt-image-')) return { key: 'gpt-image', label: 'GPT Image' };
    const prefix = key.split('-')[0] || 'other';
    const labels = { seedance: 'Seedance', kling: 'Kling', wan: 'Wan', veo: 'Veo', minimax: 'MiniMax', qwen: 'Qwen', gemini: 'Gemini', seedream: 'Seedream', anycook: 'AnyCook', grok: 'Grok', flux: 'Flux' };
    return { key: prefix, label: labels[prefix] || (prefix[0]?.toUpperCase() + prefix.slice(1)) };
  }

  function groupHiddenKey(type, vendorKey) { return `__pixverse_group__:${type}:${vendorKey}`; }
  function isModelHidden(type, id) {
    const group = vendorForModel(id);
    return state.hiddenModelIds.includes(String(id)) || state.hiddenModelIds.includes(groupHiddenKey(type, group.key));
  }

  function modelGroups(type) {
    const groups = new Map();
    for (const entry of allModelsFor(type)) {
      const [id] = entry;
      const vendor = vendorForModel(id);
      if (!groups.has(vendor.key)) groups.set(vendor.key, { ...vendor, entries: [] });
      groups.get(vendor.key).entries.push(entry);
    }
    return [...groups.values()];
  }

  function labelForModel(model, id) {
    if (id === 'v6') return 'PixVerse V6';
    if (id === 'pixverse-c1') return 'PixVerse C1';
    return String(model.display_name || id).replace(/^PixVerse\s+/i, '');
  }

  function modelFor(type, nodeId) {
    const models = modelsFor(type);
    const cap = capability(type);
    const saved = state.settings[nodeId] || {};
    const preferred = type === 'video' ? 'v6' : 'gpt-image-2.5-flare';
    const defaultId = models.some(([id]) => id === preferred) ? preferred :
      (models.some(([id]) => id === cap?.default_model) ? cap.default_model : (models[0]?.[0] || ''));
    return models.some(([id]) => id === saved.model) ? saved.model : (models.some(([id]) => id === defaultId) ? defaultId : (models[0]?.[0] || defaultId));
  }

  function rawParameter(type, modelId, name) {
    const cap = capability(type);
    const model = cap?.models?.[modelId];
    return model?.parameters?.[name] ?? cap?.parameters?.[name] ?? null;
  }

  function parameter(type, modelId, name) {
    const value = rawParameter(type, modelId, name);
    return value && value.supported !== false ? value : null;
  }

  function valuesFor(type, modelId, name) {
    const values = parameter(type, modelId, name)?.enum;
    return Array.isArray(values) ? values : [];
  }

  function settingsFor(type, nodeId) {
    const modelId = modelFor(type, nodeId);
    const saved = state.settings[nodeId] || {};
    const qualityValues = valuesFor(type, modelId, 'quality');
    const ratioValues = valuesFor(type, modelId, 'aspect_ratio');
    const countValues = generationCountValues(type, modelId);
    const videoRatioOptions = ['auto', '16:9', '21:9', '9:16', '4:3', '3:4', '1:1'];
    const selectableRatioValues = type === 'video'
      ? ratioValues.filter(value => videoRatioOptions.includes(String(value)))
      : ratioValues;
    const choose = (key, values, fallback) => values.includes(saved[key]) ? saved[key] : (values.includes(fallback) ? fallback : (values[0] ?? ''));
    const durationParam = parameter(type, modelId, 'duration');
    const requestedDuration = durationParam?.default;
    const model = capability(type)?.models?.[modelId];
    return {
      model: modelId,
      mode: saved.mode || (type === 'video' ? 'text_to_video' : 'text_to_image'),
      quality: choose('quality', qualityValues, parameter(type, modelId, 'quality')?.default),
      aspectRatio: choose('aspectRatio', selectableRatioValues, parameter(type, modelId, 'aspect_ratio')?.default),
      duration: choose('duration', valuesFor(type, modelId, 'duration'), requestedDuration),
      audio: typeof saved.audio === 'boolean' ? saved.audio : (rawParameter(type, modelId, 'audio')?.default ?? (rawParameter(type, modelId, 'audio')?.supported !== false)),
      relaxMode: typeof saved.relaxMode === 'boolean' ? saved.relaxMode : false,
      offPeak: typeof saved.offPeak === 'boolean' ? saved.offPeak : false,
      count: countValues.includes(Number(saved.count)) ? Number(saved.count) : 1,
    };
  }

  function updateSettings(nodeId, changes) {
    state.settings[nodeId] = { ...(state.settings[nodeId] || {}), ...changes };
    saveSettings();
  }

  function generationCostKey(type, settings, mode) {
    return [type, settings.model, settings.aspectRatio, settings.quality, settings.duration,
      settings.audio, settings.relaxMode, settings.offPeak, settings.count, mode].map(value => String(value ?? '')).join('|');
  }

  function estimateCredits(type, settings, mode) {
    const model = capability(type)?.models?.[settings.model];
    if (settings.relaxMode && model?.relax_mode_zero_credit === true) return 0;
    const observed = state.observedCosts[generationCostKey(type, settings, mode)];
    return Number.isFinite(observed) ? observed : null;
  }

  function estimatedMode(type, nodeId) {
    const graph = canvasGraph();
    const nodeIds = new Set(Object.keys(graph.nodes));
    const entries = Array.isArray(graph.edges) ? graph.edges.map((edge, index) => [String(index), edge]) : Object.entries(graph.edges);
    const sourceIds = [];
    for (const [key, edge] of entries) {
      const endpoints = edgeEndpoints(edge, key, nodeIds);
      if (endpoints?.[1] === String(nodeId)) sourceIds.push(endpoints[0]);
    }
    const kinds = [...new Set(sourceIds)].map(id => graphNodeKind(graph.nodes[id], graph.assets[id])).filter(Boolean);
    if (type === 'image') return kinds.includes('image') ? 'image_to_image' : 'text_to_image';
    if (kinds.includes('video')) return 'reference-video';
    const imageCount = kinds.filter(kind => kind === 'image').length;
    if (imageCount >= 2) return 'transition';
    if (imageCount === 1) return 'image_to_video';
    return 'text_to_video';
  }

  function generationSettingsMatch(result, type, settings, mode) {
    const actual = result?.generationSettings;
    return Boolean(actual && actual.type === type && actual.model === settings.model &&
      String(actual.quality ?? '') === String(settings.quality ?? '') &&
      String(actual.aspectRatio ?? '') === String(settings.aspectRatio ?? '') &&
      String(actual.duration ?? '') === String(settings.duration ?? '') &&
      actual.audio === settings.audio && actual.relaxMode === settings.relaxMode &&
      actual.offPeak === settings.offPeak && String(actual.count ?? 1) === String(settings.count ?? 1) && actual.mode === mode);
  }

  function syncNativeCost(panel, type, nodeId) {
    const credit = panel?.querySelector('.xyq-generation-credit-cost');
    if (!credit) return;
    const settings = settingsFor(type, nodeId);
    const mode = estimatedMode(type, nodeId);
    const estimate = estimateCredits(type, settings, mode);
    const result = state.results[nodeId];
    const actualApplies = Number.isFinite(result?.costCredits) && generationSettingsMatch(result, type, settings, mode);
    const display = actualApplies ? String(result.costCredits) : (estimate == null ? '—' : String(estimate));
    let valueNode = [...credit.querySelectorAll('span')].find(node => /^(--|—|\d+)\s*$/.test(node.textContent.trim()));
    if (!valueNode) {
      const walker = document.createTreeWalker(credit, NodeFilter.SHOW_TEXT);
      let current;
      while ((current = walker.nextNode())) {
        if (/^(--|—|\d+)\s*$/.test(current.textContent.trim())) { valueNode = current; break; }
      }
    }
    if (valueNode) valueNode.textContent = display;
    credit.title = actualApplies
      ? `PixVerse account usage 实测消耗 ${result.costCredits} 积分。`
      : estimate == null
        ? '没有找到这组模型与参数的 account usage 记录；完成生成后显示实际消耗。'
        : `依据同一模型与参数组合的历史 account usage 记录预估 ${estimate} 积分；最终以本次实际记录为准。`;
    credit.setAttribute('aria-label', actualApplies
      ? `PixVerse API 实际消耗 ${result.costCredits} 积分`
      : (estimate == null ? 'PixVerse API 预估积分 —' : `根据历史使用记录估算 ${estimate} 积分`));
  }

  function cleanHost(button) {
    return button.closest('[data-generation-toolbar-dropdown-trigger="true"]') || button;
  }

  function hideOriginalPixVerseControls(panel) {
    const actions = new Set([
      'select-image-model',
      'open-image-size-settings',
      'select-video-model',
      'open-video-ratio-settings',
      'select-video-resolution',
      'open-video-duration-settings',
    ]);
    for (const button of panel.querySelectorAll('button[data-action]')) {
      if (!actions.has(button.getAttribute('data-action'))) continue;
      cleanHost(button).classList.add('xyq-pv-native-hidden');
    }
    // A few bundle revisions render the native model label in its toolbar
    // item without the expected data-action on the button. Hide that stable
    // item slot as well so only the CLI-backed model picker remains.
    const nativeModelItem = panel.querySelector('[data-generation-toolbar-item-id="model"]');
    if (nativeModelItem) nativeModelItem.classList.add('xyq-pv-native-hidden');
    const styleItem = panel.querySelector('[data-generation-toolbar-item-id="novel-style"]');
    if (styleItem) styleItem.classList.add('xyq-pv-native-hidden');
    for (const action of ['select-video-reference-mode', 'select-video-camera-motion']) {
      const native = panel.querySelector(`button[data-action="${action}"]`);
      if (native) cleanHost(native).classList.add('xyq-pv-native-hidden');
    }
    // The CLI toolbar provides the single overflow menu with the original
    // style/reference/camera actions. The native overflow trigger would show
    // a second ellipsis beside it, so hide only that trigger inside this panel.
    const nativeOverflow = panel.querySelector('button[data-action="generation-toolbar-more"]');
    if (nativeOverflow) cleanHost(nativeOverflow).classList.add('xyq-pv-native-hidden');
  }

  function ensurePopoverRoot() {
    let root = document.getElementById('xyq-pixverse-popover-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'xyq-pixverse-popover-root';
      document.body.append(root);
    }
    return root;
  }

  function closePopover() {
    ensurePopoverRoot().replaceChildren();
    document.querySelectorAll('.xyq-pv-trigger[aria-expanded="true"]').forEach(trigger => trigger.setAttribute('aria-expanded', 'false'));
  }

  function placePopover(popover, trigger) {
    ensurePopoverRoot().append(popover);
    const rect = trigger.getBoundingClientRect();
    const box = popover.getBoundingClientRect();
    const margin = 10;
    const left = Math.max(margin, Math.min(rect.left + rect.width / 2 - box.width / 2, window.innerWidth - box.width - margin));
    const above = rect.top - box.height - 8;
    const top = above >= margin ? above : Math.min(window.innerHeight - box.height - margin, rect.bottom + 8);
    popover.style.left = Math.round(left) + 'px';
    popover.style.top = Math.max(margin, Math.round(top)) + 'px';
  }

  function makePopover(title, trigger, extraClass) {
    const popover = document.createElement('section');
    popover.className = 'xyq-pv-popover' + (extraClass ? ' ' + extraClass : '');
    popover.setAttribute('role', 'dialog');
    if (title) {
      const heading = document.createElement('div');
      heading.className = 'xyq-pv-popover-title';
      heading.textContent = title;
      popover.append(heading);
    }
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
    placePopover(popover, trigger);
    return popover;
  }

  function chevronIcon() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '12');
    svg.setAttribute('height', '12');
    svg.setAttribute('viewBox', '0 0 12 12');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M10 4L6.00091 7.99901L2.0019 4');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.2');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.append(path);
    return svg;
  }

  function makeTrigger(label, value, kind, title) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'xyq-pv-trigger xyq-pv-trigger-' + kind;
    button.dataset.pvControl = kind;
    button.setAttribute('aria-label', title || label);
    button.title = title || label;
    const text = document.createElement('span');
    text.className = 'xyq-pv-trigger-label';
    text.textContent = value;
    button.append(text);
    if (kind !== 'more') {
      const chevron = document.createElement('span');
      chevron.className = 'xyq-pv-chevron';
      chevron.setAttribute('aria-hidden', 'true');
      chevron.append(chevronIcon());
      button.append(chevron);
    }
    return button;
  }

  function niceRatio(value) {
    const labels = {
      auto: '自动',
      '16:9': '16:9（横屏）',
      '21:9': '21:9（电影）',
      '9:16': '9:16（竖屏）',
    };
    return labels[String(value)] || String(value);
  }

  function niceQuality(type, value) {
    const key = String(value || '').toLowerCase();
    const aliases = { '1080p': '1K', '1.5k': '1.5K', '1440p': '2K', '2160p': '4K', '4320p': '8K' };
    if (type === 'image') return aliases[key] || String(value || '');
    return String(value || '').toUpperCase();
  }

  function ratioIcon(value) {
    // These seven paths are copied from the original ratio icon exports in
    // assets/static/js/async/82112.e673d87d13.js. Unknown ratios intentionally
    // keep an empty slot instead of drawing an approximate replacement.
    const paths = {
      auto: ['0 0 16 16', 'M12.77 2.67a2 2 0 0 1 1.897 1.997v6.666a2 2 0 0 1-1.897 1.998l-.103.002H3.333l-.103-.002a1.968 1.968 0 0 1-.189-.02h-.003l-.04-.008a1.994 1.994 0 0 1-.152-.03l-.024-.007a2.01 2.01 0 0 1-.155-.046l-.046-.019c-.037-.014-.074-.028-.11-.044l-.016-.008-.054-.027a1.956 1.956 0 0 1-.106-.056l-.084-.053-.067-.043-.076-.059c-.024-.018-.05-.037-.073-.057-.024-.02-.047-.043-.07-.064-.02-.019-.04-.036-.058-.055l-.07-.077-.056-.064c-.02-.024-.037-.049-.055-.074l-.053-.073c-.017-.025-.032-.05-.048-.076a1.905 1.905 0 0 1-.13-.253l-.029-.071a1.999 1.999 0 0 1-.086-.291l-.015-.078a1.983 1.983 0 0 1-.025-.193c0-.016-.003-.032-.004-.049l-.003-.103V4.667A2 2 0 0 1 3.23 2.669l.103-.002h9.334l.103.002ZM8 12h2.22V7.113H8V12ZM3.333 4a.667.667 0 0 0-.666.667V6h7.666l.102.005a1 1 0 0 1 .898.995v5h1.334a.667.667 0 0 0 .666-.667V4.667A.667.667 0 0 0 12.667 4H3.333Zm-.666 7.333c0 .369.298.667.666.667h3.554V7.113h-4.22v4.22Z'],
      '16:9': ['0 0 20 20', 'M15.833 13.017v1.666H4.167v-1.666h11.666Zm.834-.834V7.808a.833.833 0 0 0-.834-.833H4.167a.833.833 0 0 0-.834.833v4.375c0 .46.374.834.834.834v1.666l-.129-.003a2.5 2.5 0 0 1-2.368-2.368l-.003-.129V7.808a2.5 2.5 0 0 1 2.5-2.5h11.666a2.5 2.5 0 0 1 2.5 2.5v4.375a2.5 2.5 0 0 1-2.5 2.5v-1.666c.46 0 .834-.373.834-.834Z'],
      '21:9': ['0 0 20 20', 'M15.833 13.017v1.666H4.167v-1.666h11.666Zm.834-.834V7.808a.833.833 0 0 0-.834-.833H4.167a.833.833 0 0 0-.834.833v4.375c0 .46.374.834.834.834v1.666l-.129-.003a2.5 2.5 0 0 1-2.368-2.368l-.003-.129V7.808a2.5 2.5 0 0 1 2.5-2.5h11.666a2.5 2.5 0 0 1 2.5 2.5v4.375a2.5 2.5 0 0 1-2.5 2.5v-1.666c.46 0 .834-.373.834-.834Z'],
      '9:16': ['0 0 20 20', 'M12.183 16.667v1.666H7.808v-1.666h4.375Zm.834-.834V4.167a.833.833 0 0 0-.834-.834H7.808a.834.834 0 0 0-.829.748l-.004.086v11.666c0 .46.373.834.833.834v1.666l-.128-.003a2.5 2.5 0 0 1-2.372-2.497V4.167a2.5 2.5 0 0 1 2.5-2.5h4.375a2.5 2.5 0 0 1 2.5 2.5v11.666a2.5 2.5 0 0 1-2.371 2.497l-.129.003v-1.666c.46 0 .834-.373.834-.834Z'],
      '4:3': ['0 0 20 20', 'M15.833 14.583v1.667H4.167v-1.667h11.666Zm.834-.833v-7.5a.833.833 0 0 0-.834-.833H4.167a.833.833 0 0 0-.834.833v7.5c0 .46.374.833.834.833v1.667l-.129-.003a2.5 2.5 0 0 1-2.368-2.368l-.003-.129v-7.5a2.5 2.5 0 0 1 2.5-2.5h11.666a2.5 2.5 0 0 1 2.5 2.5v7.5a2.5 2.5 0 0 1-2.371 2.497l-.129.003v-1.667c.46 0 .834-.373.834-.833Z'],
      '3:4': ['0 0 20 20', 'M13.75 16.667v1.666h-7.5v-1.666h7.5Zm.833-.834V4.167a.833.833 0 0 0-.833-.834h-7.5a.834.834 0 0 0-.83.748l-.003.086v11.666c0 .46.373.834.833.834v1.666l-.129-.003a2.5 2.5 0 0 1-2.371-2.497V4.167A2.5 2.5 0 0 1 6.121 1.67l.129-.003h7.5l.129.003a2.5 2.5 0 0 1 2.371 2.497v11.666l-.003.129a2.5 2.5 0 0 1-2.368 2.368l-.129.003v-1.666c.46 0 .833-.373.833-.834Z'],
      '1:1': ['0 0 20 20', 'M15 15.833V17.5H5v-1.667h10Zm.833-.833V5A.833.833 0 0 0 15 4.167H5A.833.833 0 0 0 4.167 5v10c0 .46.373.833.833.833V17.5a2.5 2.5 0 0 1-2.497-2.371L2.5 15V5A2.5 2.5 0 0 1 5 2.5h10l.129.003A2.5 2.5 0 0 1 17.5 5v10l-.003.129a2.5 2.5 0 0 1-2.368 2.368L15 17.5v-1.667c.46 0 .833-.373.833-.833Z'],
    };
    const entry = paths[String(value)];
    if (!entry) {
      const empty = document.createElement('span');
      empty.className = 'xyq-pv-ratio-icon is-empty';
      empty.setAttribute('aria-hidden', 'true');
      return empty;
    }
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'xyq-pv-ratio-icon');
    svg.setAttribute('width', '20');
    svg.setAttribute('height', '20');
    svg.setAttribute('viewBox', entry[0]);
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', entry[1]);
    path.setAttribute('data-follow-fill', '#000');
    path.setAttribute('fill', 'currentColor');
    svg.append(path);
    return svg;
  }

  function addChoice(popover, label, selected, onClick, icon) {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'xyq-pv-choice' + (selected ? ' is-selected' : '');
    if (icon) row.append(icon);
    const text = document.createElement('span');
    text.className = 'xyq-pv-choice-label';
    text.textContent = label;
    row.append(text);
    const check = document.createElement('span');
    check.className = 'xyq-pv-choice-check';
    check.textContent = selected ? '✓' : '';
    row.append(check);
    row.addEventListener('click', onClick);
    popover.append(row);
    return row;
  }

  function settingSection(popover, title, gridClass) {
    const section = document.createElement('section');
    section.className = 'xyq-pv-setting-section';
    if (title) {
      const heading = document.createElement('div');
      heading.className = 'xyq-pv-setting-heading';
      heading.textContent = title;
      section.append(heading);
    }
    if (gridClass) {
      const grid = document.createElement('div');
      grid.className = `xyq-pv-setting-grid ${gridClass}`;
      section.append(grid);
      popover.append(section);
      return grid;
    }
    popover.append(section);
    return section;
  }

  function settingOption(grid, label, selected, disabled, onClick, icon) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'xyq-pv-setting-option' + (selected ? ' is-selected' : '');
    button.disabled = Boolean(disabled);
    button.setAttribute('aria-pressed', String(Boolean(selected)));
    if (icon) button.append(icon);
    const text = document.createElement('span');
    text.textContent = label;
    button.append(text);
    const check = document.createElement('span');
    check.className = 'xyq-pv-setting-option-check';
    check.textContent = selected ? '✓' : '';
    check.setAttribute('aria-hidden', 'true');
    button.append(check);
    if (!disabled) button.addEventListener('click', onClick);
    grid.append(button);
    return button;
  }

  function orderedRatios(type, values) {
    const order = ['auto', '16:9', '21:9', '9:16', '4:3', '3:4', '1:1'];
    const listed = values.map(String);
    const known = order.filter(value => listed.includes(value));
    // Video exposes only the seven native canvas ratio choices. Extra CLI
    // ratios (currently 3:2 and 2:3) stay unavailable until native artwork is
    // supplied; they are never silently mapped to another ratio.
    return type === 'video' ? order : [...known, ...listed.filter(value => !order.includes(value))];
  }

  function commitSetting(panel, nodeId, changes) {
    updateSettings(nodeId, changes);
    closePopover();
    renderPanel(panel);
  }

  function videoSettingsPopover(trigger, nodeId, panel) {
    const settings = settingsFor('video', nodeId);
    const popover = makePopover('', trigger, 'xyq-pv-video-settings-popover');
    const quality = rawParameter('video', settings.model, 'quality');
    const qualityGrid = settingSection(popover, '分辨率', 'xyq-pv-video-quality-grid');
    if (quality?.supported === false || !valuesFor('video', settings.model, 'quality').length) {
      settingOption(qualityGrid, '默认', true, true, () => {});
    } else {
      for (const value of valuesFor('video', settings.model, 'quality')) {
        settingOption(qualityGrid, niceQuality('video', value), String(value) === String(settings.quality), false,
          () => commitSetting(panel, nodeId, { quality: value }));
      }
    }

    const ratio = rawParameter('video', settings.model, 'aspect_ratio');
    const ratioGrid = settingSection(popover, '宽高比', 'xyq-pv-video-ratio-grid');
    if (ratio?.supported === false || !valuesFor('video', settings.model, 'aspect_ratio').length) {
      settingOption(ratioGrid, '默认', true, true, () => {});
    } else {
      const supportedRatios = valuesFor('video', settings.model, 'aspect_ratio').map(String);
      for (const value of orderedRatios('video', supportedRatios)) {
        const supported = supportedRatios.includes(value);
        const option = settingOption(ratioGrid, niceRatio(value), String(value) === String(settings.aspectRatio), !supported,
          () => commitSetting(panel, nodeId, { aspectRatio: value }), ratioIcon(value));
        option.title = supported ? value : `当前模型不支持 ${value}；该选项不可用`;
        option.classList.toggle('is-unavailable', !supported);
      }
    }

    const durationValues = valuesFor('video', settings.model, 'duration').map(Number).filter(Number.isFinite);
    const durationSection = settingSection(popover, '时长', 'xyq-pv-video-duration-grid');
    if (durationValues.length) {
      const slider = document.createElement('input');
      slider.type = 'range';
      slider.min = '0';
      slider.max = String(durationValues.length - 1);
      slider.step = '1';
      slider.setAttribute('aria-label', '视频时长');
      const currentIndex = Math.max(0, durationValues.indexOf(Number(settings.duration)));
      slider.value = String(currentIndex);
      const durationValue = document.createElement('label');
      durationValue.className = 'xyq-pv-video-duration-value';
      const durationInput = document.createElement('input');
      durationInput.type = 'number';
      durationInput.min = String(durationValues[0]);
      durationInput.max = String(durationValues[durationValues.length - 1]);
      durationInput.step = '1';
      durationInput.value = String(durationValues[currentIndex]);
      durationInput.setAttribute('aria-label', '视频时长秒数');
      const durationUnit = document.createElement('span');
      durationUnit.textContent = '秒';
      durationValue.append(durationInput, durationUnit);
      durationSection.append(slider, durationValue);
      const paintDuration = index => {
        const percent = durationValues.length < 2 ? 0 : (index / (durationValues.length - 1)) * 100;
        slider.style.setProperty('--xyq-duration-progress', `${percent}%`);
        slider.setAttribute('aria-valuetext', `${durationValues[index]} 秒`);
        durationInput.value = String(durationValues[index]);
        const triggerLabel = panel.querySelector('.xyq-pv-trigger-video-settings .xyq-pv-trigger-label');
        if (triggerLabel) triggerLabel.textContent = `${niceRatio(settings.aspectRatio)} · ${niceQuality('video', settings.quality)} · ${durationValues[index]}s`;
        updateSettings(nodeId, { duration: durationValues[index] });
        syncNativeCost(panel, 'video', nodeId);
      };
      slider.addEventListener('input', () => {
        paintDuration(Number(slider.value));
      });
      durationInput.addEventListener('change', () => {
        const requested = Number(durationInput.value);
        const index = durationValues.reduce((best, value, candidate) =>
          Math.abs(value - requested) < Math.abs(durationValues[best] - requested) ? candidate : best, 0);
        slider.value = String(index);
        paintDuration(index);
      });
      paintDuration(currentIndex);
    }

    const countValues = generationCountValues('video', settings.model);
    const countGrid = settingSection(popover, '创建数量', 'xyq-pv-count-options');
    for (const value of [1, 2, 3, 4]) {
      const supported = countValues.includes(value);
      const option = settingOption(countGrid, String(value), value === Number(settings.count), !supported,
        () => commitSetting(panel, nodeId, { count: value }));
      option.classList.toggle('is-unavailable', !supported);
    }
    placePopover(popover, trigger);
  }

  function imageSettingsPopover(trigger, nodeId, panel) {
    const settings = settingsFor('image', nodeId);
    const popover = makePopover('', trigger, 'xyq-pv-image-size-popover');
    const quality = rawParameter('image', settings.model, 'quality');
    const qualityGrid = settingSection(popover, '清晰度', 'xyq-pv-image-quality-grid');
    if (quality?.supported === false || !valuesFor('image', settings.model, 'quality').length) {
      settingOption(qualityGrid, '默认', true, true, () => {});
    } else {
      for (const value of valuesFor('image', settings.model, 'quality')) {
        settingOption(qualityGrid, niceQuality('image', value), String(value) === String(settings.quality), false,
          () => commitSetting(panel, nodeId, { quality: value }));
      }
    }

    const model = capability('image')?.models?.[settings.model] || {};
    const effort = rawParameter('image', settings.model, 'effort');
    if (effort?.supported !== false && Array.isArray(effort?.enum) && effort.enum.length) {
      const effortTitle = model.catalog?.settingDisplay?.effort?.title || model.settingDisplay?.effort?.title || '生成强度';
      const effortGrid = settingSection(popover, effortTitle, 'xyq-pv-image-quality-grid');
      const current = state.settings[nodeId]?.effort ?? effort.default ?? effort.enum[0];
      for (const value of effort.enum) settingOption(effortGrid, String(value), String(value) === String(current), false,
        () => commitSetting(panel, nodeId, { effort: value }));
    }

    const ratio = rawParameter('image', settings.model, 'aspect_ratio');
    const ratioGrid = settingSection(popover, '比例', 'xyq-pv-image-ratio-grid');
    const ratios = orderedRatios('image', valuesFor('image', settings.model, 'aspect_ratio'));
    for (const value of ratios) settingOption(ratioGrid, value === 'auto' ? '自动' : value,
      String(value) === String(settings.aspectRatio), false,
      () => commitSetting(panel, nodeId, { aspectRatio: value }), ratioIcon(value));
    if (ratio?.supported === false || !ratios.length) {
      settingOption(ratioGrid, '默认', true, true, () => {});
    }
    placePopover(popover, trigger);
  }

  function modelPopover(trigger, type, nodeId, panel) {
    const popover = makePopover('模型选择', trigger, 'xyq-pv-model-popover');
    for (const [id, model] of modelsFor(type)) {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'xyq-pv-model-row' + (id === modelFor(type, nodeId) ? ' is-selected' : '');
      const icon = document.createElement('span');
      icon.className = 'xyq-pv-model-icon';
      icon.setAttribute('aria-hidden', 'true');
      row.append(icon);
      const copy = document.createElement('span');
      copy.className = 'xyq-pv-model-copy';
      const name = document.createElement('span');
      name.className = 'xyq-pv-model-name';
      name.textContent = labelForModel(model, id);
      copy.append(name);
      const description = document.createElement('span');
      description.className = 'xyq-pv-model-description';
      description.textContent = model.description || '';
      if (description.textContent) copy.append(description);
      row.append(copy);
      if (model.new === true || model.is_new === true || model.badge === '新') {
        const badge = document.createElement('span');
        badge.className = 'xyq-pv-new-badge';
        badge.textContent = '新';
        row.append(badge);
      }
      const check = document.createElement('span');
      check.className = 'xyq-pv-choice-check';
      check.textContent = id === modelFor(type, nodeId) ? '✓' : '';
      row.append(check);
      row.addEventListener('click', () => {
        updateSettings(nodeId, { model: id });
        closePopover();
        renderPanel(panel);
      });
      popover.append(row);
    }
    placePopover(popover, trigger);
  }

  function ratioPopover(trigger, type, nodeId, panel) {
    const settings = settingsFor(type, nodeId);
    const ratioValues = valuesFor(type, settings.model, 'aspect_ratio');
    const qualityValues = valuesFor(type, settings.model, 'quality');
    const popover = makePopover(type === 'image' ? '画幅与分辨率' : '画幅', trigger, 'xyq-pv-parameter-popover');
    if (ratioValues.length) {
      const group = document.createElement('div');
      group.className = 'xyq-pv-popover-group';
      group.textContent = '画幅';
      popover.append(group);
      const order = ['auto', '16:9', '21:9', '9:16', '4:3', '3:4', '1:1'];
      const listed = ratioValues.map(String);
      const known = listed.filter(value => order.includes(value));
      const ordered = type === 'image'
        ? order.filter(value => known.includes(value))
        : [...order.filter(value => listed.includes(value)), ...listed.filter(value => !order.includes(value))];
      for (const value of ordered) {
        addChoice(popover, niceRatio(value), String(value) === String(settings.aspectRatio), () => {
          updateSettings(nodeId, { aspectRatio: value });
          closePopover();
          renderPanel(panel);
        }, ratioIcon(value));
      }
    }
    if (type === 'image' && qualityValues.length) {
      const group = document.createElement('div');
      group.className = 'xyq-pv-popover-group';
      group.textContent = '分辨率';
      popover.append(group);
      for (const value of qualityValues) {
        addChoice(popover, niceQuality(type, value), String(value) === String(settings.quality), () => {
          updateSettings(nodeId, { quality: value });
          closePopover();
          renderPanel(panel);
        });
      }
    }
    if (type === 'image') {
      const countValues = generationCountValues(type, settings.model);
      if (countValues.length > 1) {
        const group = document.createElement('div');
        group.className = 'xyq-pv-popover-group';
        group.textContent = '生成数量';
        popover.append(group);
        for (const value of countValues) addChoice(popover, `×${value}`, String(value) === String(settings.count), () => {
          updateSettings(nodeId, { count: value });
          closePopover();
          renderPanel(panel);
        });
      }
      appendRelaxToggle(popover, nodeId, settings, panel);
    }
    placePopover(popover, trigger);
  }

  function generationCountValues(type, modelId) {
    const listed = valuesFor(type, modelId, 'count').map(Number).filter(value => Number.isInteger(value) && value > 0);
    return listed.length ? listed : [1, 2, 3, 4];
  }

  function appendRelaxToggle(container, nodeId, settings, panel) {
    const row = document.createElement('label');
    row.className = 'xyq-pv-switch-row';
    const label = document.createElement('span');
    label.textContent = '休闲模式';
    const toggle = document.createElement('input');
    toggle.type = 'checkbox';
    toggle.checked = Boolean(settings.relaxMode);
    toggle.setAttribute('aria-label', '休闲模式');
    row.append(label, toggle);
    container.append(row);
    toggle.addEventListener('change', () => {
      updateSettings(nodeId, { relaxMode: toggle.checked });
      renderPanel(panel);
    });
  }

  function countPopover(trigger, type, nodeId, panel) {
    const settings = settingsFor(type, nodeId);
    const values = generationCountValues(type, settings.model);
    if (values.length < 2) return;
    const popover = makePopover('生成数量', trigger, 'xyq-pv-parameter-popover');
    for (const value of values) addChoice(popover, `×${value}`, String(value) === String(settings.count), () => {
      updateSettings(nodeId, { count: value });
      closePopover();
      renderPanel(panel);
    });
    placePopover(popover, trigger);
  }

  function qualityPopover(trigger, type, nodeId, panel) {
    const settings = settingsFor(type, nodeId);
    const values = valuesFor(type, settings.model, 'quality');
    const popover = makePopover('分辨率', trigger, 'xyq-pv-parameter-popover');
    for (const value of values) {
      addChoice(popover, niceQuality(type, value), String(value) === String(settings.quality), () => {
        updateSettings(nodeId, { quality: value });
        closePopover();
        renderPanel(panel);
      });
    }
    placePopover(popover, trigger);
  }

  function durationPopover(trigger, nodeId, panel) {
    const settings = settingsFor('video', nodeId);
    const values = valuesFor('video', settings.model, 'duration').map(Number).filter(Number.isFinite);
    if (!values.length) return;
    const popover = makePopover('视频时长', trigger, 'xyq-pv-duration-popover');
    const current = Number(settings.duration);
    let index = values.indexOf(current);
    if (index < 0) index = 0;
    const row = document.createElement('div');
    row.className = 'xyq-pv-duration-row';
    const slider = document.createElement('input');
    slider.type = 'range';
    slider.min = '0';
    slider.max = String(values.length - 1);
    slider.step = '1';
    slider.value = String(index);
    slider.setAttribute('aria-label', '视频时长');
    const valueBox = document.createElement('label');
    valueBox.className = 'xyq-pv-duration-value';
    const input = document.createElement('input');
    input.type = 'number';
    input.min = String(Math.min(...values));
    input.max = String(Math.max(...values));
    input.step = '1';
    input.value = String(values[index]);
    input.setAttribute('aria-label', '秒');
    const unit = document.createElement('span');
    unit.textContent = '秒';
    valueBox.append(input, unit);
    row.append(slider, valueBox);
    const commit = value => {
      const nearest = values.reduce((best, item) => Math.abs(item - value) < Math.abs(best - value) ? item : best, values[0]);
      updateSettings(nodeId, { duration: nearest });
      input.value = String(nearest);
      slider.value = String(values.indexOf(nearest));
      renderPanel(panel);
    };
    slider.addEventListener('input', () => {
      input.value = String(values[Number(slider.value)]);
      commit(Number(input.value));
    });
    input.addEventListener('change', () => commit(Number(input.value) || values[0]));
    popover.append(row);
    placePopover(popover, trigger);
  }

  function audioPopover(trigger, nodeId, panel) {
    const settings = settingsFor('video', nodeId);
    const audio = parameter('video', settings.model, 'audio');
    const popover = makePopover('', trigger, 'xyq-pv-audio-popover');
    const row = document.createElement('label');
    row.className = 'xyq-pv-audio-row';
    const label = document.createElement('span');
    label.textContent = '生成音频';
    const toggle = document.createElement('input');
    toggle.type = 'checkbox';
    toggle.checked = Boolean(settings.audio);
    toggle.disabled = audio?.supported === false;
    toggle.setAttribute('aria-label', '生成音频');
    row.append(label, toggle);
    popover.append(row);
    if (toggle.disabled) {
      const note = document.createElement('div');
      note.className = 'xyq-pv-audio-note';
      note.textContent = '当前模型不支持切换音频设置';
      popover.append(note);
    }
    toggle.addEventListener('change', () => {
      updateSettings(nodeId, { audio: toggle.checked });
      renderPanel(panel);
    });
    placePopover(popover, trigger);
  }

  function makeInlineSwitch(label, checked, disabled, title, onChange) {
    const row = document.createElement('label');
    row.className = 'xyq-pv-inline-switch' + (disabled ? ' is-disabled' : '');
    row.title = title || label;
    const text = document.createElement('span');
    text.textContent = label;
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = Boolean(checked);
    input.disabled = Boolean(disabled);
    input.setAttribute('aria-label', label);
    row.append(text, input);
    input.addEventListener('change', () => onChange(input.checked));
    return row;
  }

  function nativeAction(panel, action) {
    return panel.querySelector(`button[data-action="${action}"]`);
  }

  function nativeStyleButton(panel) {
    const item = panel.querySelector('[data-generation-toolbar-item-id="novel-style"]');
    return item?.querySelector('button,[role="button"]') || null;
  }

  function morePopover(trigger, panel) {
    const popover = makePopover('更多', trigger, 'xyq-pv-more-popover');
    const entries = [
      ['风格', nativeStyleButton(panel)],
      ['参考模式', nativeAction(panel, 'select-video-reference-mode')],
      ['运镜', nativeAction(panel, 'select-video-camera-motion')],
    ];
    for (const [label, target] of entries) {
      if (!target) continue;
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'xyq-pv-more-row';
      const icon = target.querySelector('svg');
      if (icon) {
        const clone = icon.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        row.append(clone);
      } else {
        const spacer = document.createElement('span');
        spacer.className = 'xyq-pv-more-icon-slot';
        row.append(spacer);
      }
      const name = document.createElement('span');
      name.textContent = label;
      row.append(name);
      const current = String(target.innerText || target.textContent || '').trim().replace(/\s+/g, ' ');
      const value = document.createElement('span');
      value.className = 'xyq-pv-more-value';
      value.textContent = current && current !== label ? current.replace(label, '').trim() : '未选择';
      row.append(value, chevronIcon());
      row.addEventListener('click', () => { closePopover(); target.click(); });
      popover.append(row);
    }
    placePopover(popover, trigger);
  }

  function makeInlineControls(panel, type, nodeId, toolbar) {
    const controls = document.createElement('div');
    controls.className = 'xyq-pixverse-inline-controls';
    controls.dataset.nodeId = nodeId;
    controls.dataset.nodeType = type;
    const settings = settingsFor(type, nodeId);
    const model = capability(type)?.models?.[settings.model];
    if (!model) {
      const message = document.createElement('span');
      message.className = 'xyq-pv-inline-message is-error';
      message.textContent = state.error || 'PixVerse CLI 模型能力不可用';
      controls.append(message);
      return controls;
    }

    const modelButton = makeTrigger('', labelForModel(model, settings.model), 'model', '模型选择');
    modelButton.addEventListener('click', () => modelPopover(modelButton, type, nodeId, panel));
    controls.append(modelButton);

    if (type === 'image') {
      const plainRatio = settings.aspectRatio === 'auto' ? '自动' : String(settings.aspectRatio || '');
      const value = plainRatio + ' · ' + niceQuality(type, settings.quality);
      const sizeButton = makeTrigger('', value, 'image-size', '画幅与分辨率');
      sizeButton.insertBefore(ratioIcon(settings.aspectRatio), sizeButton.firstChild);
      sizeButton.style.minWidth = '118px';
      sizeButton.addEventListener('click', () => imageSettingsPopover(sizeButton, nodeId, panel));
      controls.append(sizeButton);

      const countValues = generationCountValues(type, settings.model);
      const countButton = makeTrigger('', `×${settings.count}`, 'count', '生成数量');
      countButton.disabled = countValues.length < 2;
      countButton.addEventListener('click', () => countPopover(countButton, type, nodeId, panel));
      controls.append(countButton);

      controls.append(makeInlineSwitch('休闲模式', settings.relaxMode, false, '休闲模式', enabled => {
        updateSettings(nodeId, { relaxMode: enabled });
        renderPanel(panel);
      }));
    } else {
      const parameterButton = makeTrigger('', `${niceRatio(settings.aspectRatio)} · ${niceQuality(type, settings.quality)} · ${settings.duration}s`, 'video-settings', '生成参数');
      parameterButton.insertBefore(ratioIcon(settings.aspectRatio), parameterButton.firstChild);
      parameterButton.addEventListener('click', () => videoSettingsPopover(parameterButton, nodeId, panel));
      controls.append(parameterButton);

      const audioSpec = rawParameter(type, settings.model, 'audio');
      controls.append(makeInlineSwitch('音频', settings.audio, audioSpec?.supported === false,
        audioSpec?.supported === false ? '当前模型暂不支持音频' : '生成音频', enabled => {
          updateSettings(nodeId, { audio: enabled });
          renderPanel(panel);
        }));
      controls.append(makeInlineSwitch('休闲模式', settings.relaxMode, false, '休闲模式', enabled => {
        updateSettings(nodeId, { relaxMode: enabled });
        renderPanel(panel);
      }));

      const offPeakSpec = rawParameter(type, settings.model, 'off_peak');
      controls.append(makeInlineSwitch(offPeakSpec?.supported === true ? '错峰模式' : '错峰模式 · 暂不支持',
        settings.offPeak, offPeakSpec?.supported !== true,
        offPeakSpec?.supported === true ? '错峰模式' : '当前模型暂不支持错峰模式', enabled => {
          updateSettings(nodeId, { offPeak: enabled });
          renderPanel(panel);
        }));

    }

    const moreButton = makeTrigger('', '…', 'more', '更多');
    moreButton.addEventListener('click', () => morePopover(moreButton, panel));
    controls.append(moreButton);

    return controls;
  }

  function renderPanel(panel) {
    if (!panel?.isConnected) return;
    const type = panelType(panel);
    const nodeId = nodeIdFor(panel);
    const toolbar = panel.querySelector('.xyq-canvas-generation-toolbar');
    if (!type || !nodeId || !toolbar) return;
    keepPromptPanelInsideCanvas(panel, nodeId);
    hideOriginalPixVerseControls(panel);
    let controls = toolbar.querySelector('.xyq-pixverse-inline-controls');
    const settings = settingsFor(type, nodeId);
    const signature = [type, nodeId, settings.model, settings.aspectRatio, settings.quality, settings.duration, settings.audio, settings.relaxMode, settings.offPeak, settings.count, state.hiddenModelIds.join(','), state.capabilities?.fetchedAt || ''].join('|');
    syncNativeCost(panel, type, nodeId);
    if (controls?.dataset.signature === signature) {
      keepSubmitActionsVisible(panel);
      return;
    }
    controls?.remove();
    controls = makeInlineControls(panel, type, nodeId, toolbar);
    controls.dataset.signature = signature;
    // Match the original GenerationFooterToolbar item order. Its CSS module
    // hashes leading/visibleRow, so anchor on stable IDs instead of appending
    // to the toolbar root after its credit and submit actions.
    const mentionItem = toolbar.querySelector('[data-generation-toolbar-item-id="mention"]');
    const anchorItem = mentionItem;
    if (anchorItem?.parentElement) anchorItem.insertAdjacentElement('afterend', controls);
    else {
      const modelItem = toolbar.querySelector('[data-generation-toolbar-item-id="model"]');
      if (modelItem?.parentElement) modelItem.insertAdjacentElement('beforebegin', controls);
      else toolbar.prepend(controls);
    }
    keepSubmitActionsVisible(panel);
  }

  function keepSubmitActionsVisible(panel) {
    const toolbar = panel?.querySelector('.xyq-canvas-generation-toolbar');
    const actions = toolbar?.querySelector('.xyq-canvas-generation-button-container');
    const flow = document.querySelector('.react-flow');
    if (!toolbar || !actions || !flow || state.actionLayoutPending.has(actions)) return;
    state.actionLayoutPending.add(actions);
    requestAnimationFrame(() => {
      state.actionLayoutPending.delete(actions);
      if (!toolbar.isConnected || !actions.isConnected || !flow.isConnected) return;
      const flowRect = flow.getBoundingClientRect();
      const toolbarRect = toolbar.getBoundingClientRect();
      const actionsRect = actions.getBoundingClientRect();
      const visibleRight = Math.min(flowRect.right, window.innerWidth);
      const previousOffset = state.actionOffsets.get(actions) || 0;
      const baseLeft = actionsRect.left - previousOffset;
      const shouldPin = toolbarRect.right > visibleRight + 2 || actionsRect.right > visibleRight + 2;
      const nextOffset = shouldPin
        ? Math.max(flowRect.left + 8 - baseLeft, Math.min(0, visibleRight - 8 - (baseLeft + actionsRect.width)))
        : 0;
      if (Math.abs(nextOffset - previousOffset) < 1) return;
      state.actionOffsets.set(actions, nextOffset);
      if (nextOffset) {
        actions.style.setProperty('translate', `${nextOffset}px 0`, 'important');
        actions.style.setProperty('position', 'relative', 'important');
        actions.style.setProperty('z-index', '2', 'important');
        actions.style.setProperty('padding-left', '8px', 'important');
        actions.style.setProperty('background', 'linear-gradient(90deg, transparent, #1c1c1c 8px)', 'important');
      } else {
        for (const property of ['translate', 'position', 'z-index', 'padding-left', 'background']) {
          actions.style.removeProperty(property);
        }
      }
    });
  }

  function renderAll() {
    markNativePanels();
    for (const panel of document.querySelectorAll(PANEL_SELECTOR)) renderPanel(panel);
  }

  function queueScan() {
    if (state.scanQueued) return;
    state.scanQueued = true;
    requestAnimationFrame(() => {
      state.scanQueued = false;
      markNativePanels();
      observePromptViewport();
      updatePlaceholder();
      renderAll();
      updateSubmitStates();
      renderAllNodes();
      installTopbarSettings();
      installNativePixverseSettings();
      installPixverseUserMenu();
      removeFloatingTutorialAction();
      installChatgptToggle();
      installPixverseAuthListeners();
    });
  }

  function refreshAfterNodeSelection(event) {
    const target = event.target instanceof Element ? event.target : null;
    if (!target?.closest('.react-flow__node[data-id]')) return;
    rememberPromptNode(target);
    // React Flow updates the selected node and swaps the floating generation
    // panel after pointer handling. Rescan after that render so the toolbar
    // follows the newly selected node, including video <-> image switches.
    requestAnimationFrame(() => requestAnimationFrame(queueScan));
  }

  function openPromptFromNodeTitle(event) {
    const target = event.target instanceof Element ? event.target : null;
    const title = target?.closest('[data-xyq-node-title-editable="true"]');
    if (!title || target.closest('input,textarea,[contenteditable="true"]')) return;
    const node = title.closest('.react-flow__node[data-id]');
    const surface = node?.querySelector('[data-xyq-node-id][data-xyq-node-type]');
    if (!surface || surface.querySelector('img,video')) return;
    const identity = `${node.getAttribute('data-type') || ''} ${surface.getAttribute('data-xyq-node-type') || ''} ${String(node.className || '')}`.toLowerCase();
    if (!identity.includes('video') && !identity.includes('image') && !identity.includes('picture')) return;
    const nodeId = node.dataset.id;
    const type = identity.includes('video') ? 'video' : 'image';
    state.activePromptNode = { id: nodeId, type };

    // The native node title selects the node but does not open its generation panel.
    // React Flow can replace the node while applying selection, so resolve the
    // native surface again after that render instead of clicking a stale node.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const currentNode = [...document.querySelectorAll('.react-flow__node[data-id]')]
        .find(candidate => candidate.dataset.id === nodeId);
      const currentSurface = currentNode?.querySelector('[data-xyq-node-id][data-xyq-node-type]');
      if (currentSurface && !currentSurface.querySelector('img,video')) currentSurface.click();
      queueScan();
    }));
  }

  function selectionSnapshot() {
    const selectedNodes = [...document.querySelectorAll('.react-flow__node[data-id]')]
      .filter(node => node.classList.contains('selected') || node.getAttribute('aria-selected') === 'true')
      .map(node => node.dataset.id)
      .sort();
    const panels = [...document.querySelectorAll(PANEL_SELECTOR)]
      .map(panel => `${panelType(panel)}:${panel.getAttribute('data-node-id') || panel.closest('.react-flow__node[data-id]')?.dataset.id || ''}`)
      .sort();
    return JSON.stringify({ selectedNodes, panels });
  }

  function canvasGraph() {
    try {
      const saved = JSON.parse(localStorage.getItem('xyq_local_save_v1') || '{}');
      const assets = saved?.doc?.assets || {};
      const canvasId = new URL(location.href).searchParams.get('canvasId');
      const canvas = assets[canvasId] || Object.values(assets).find(asset => asset?.type === 'canvas');
      return {
        saved,
        assets,
        nodes: canvas?.content?.nodes || {},
        edges: canvas?.content?.edges || {},
      };
    } catch { return { saved: {}, assets: {}, nodes: {}, edges: {} }; }
  }

  function graphNodeKind(node, asset) {
    const source = `${node?.type || ''} ${node?.data?.type || ''} ${asset?.type || ''} ${asset?.content?.type || ''}`.toLowerCase();
    if (source.includes('video')) return 'video';
    if (source.includes('image') || source.includes('picture')) return 'image';
    return null;
  }

  function mediaIdsFor(node, asset) {
    const content = asset?.content || node?.data || {};
    const ids = [];
    const add = value => { if (value != null && String(value).trim() && !ids.includes(String(value))) ids.push(String(value)); };
    add(content.pippitAssetId || content.PippitAssetID || content.asset_id || content.assetId || content.mediaId);
    const candidates = content.candidatePippitAssetIds || content.candidate_asset_ids;
    if (Array.isArray(candidates)) candidates.forEach(add);
    else if (candidates && typeof candidates === 'object') Object.keys(candidates).filter(key => candidates[key]).forEach(add);
    return ids;
  }

  function edgeEndpoints(edge, key, nodeIds) {
    const source = edge?.source ?? edge?.sourceNodeId ?? edge?.source_node_id ?? edge?.sourceId ?? edge?.from;
    const target = edge?.target ?? edge?.targetNodeId ?? edge?.target_node_id ?? edge?.targetId ?? edge?.to;
    if (source != null && target != null) return [String(source), String(target)];
    const text = String(key || edge?.id || '');
    const match = text.match(/(?:edge[-_:])?(.+?)[-_>]+(.+)$/);
    if (match && nodeIds.has(match[1]) && nodeIds.has(match[2])) return [match[1], match[2]];
    return null;
  }

  async function incomingReferences(targetNodeId) {
    const graph = canvasGraph();
    const nodeIds = new Set(Object.keys(graph.nodes));
    const edgeEntries = Array.isArray(graph.edges) ? graph.edges.map((edge, index) => [String(index), edge]) : Object.entries(graph.edges);
    const sources = [];
    for (const [key, edge] of edgeEntries) {
      const endpoints = edgeEndpoints(edge, key, nodeIds);
      if (endpoints && endpoints[1] === String(targetNodeId)) sources.push(endpoints[0]);
    }
    const refs = [];
    for (const sourceId of [...new Set(sources)]) {
      const node = graph.nodes[sourceId];
      const asset = graph.assets[sourceId];
      const kind = graphNodeKind(node, asset);
      if (!kind) continue;
      const result = state.results[sourceId];
      if (result?.assetId && result.type === kind) {
        refs.push({ kind, value: String(result.assetId), mediaId: null });
        continue;
      }
      for (const mediaId of mediaIdsFor(node, asset)) {
        const resolved = await window.electronAPI?.resolveMediaPath?.(mediaId);
        if (resolved?.ok && resolved.path) {
          refs.push({ kind, value: resolved.path, mediaId });
          break;
        }
        const mediaEntry = graph.saved?.media?.[mediaId];
        if (mediaEntry?.filePath || mediaEntry?.path) throw new Error('原文件已移动或删除');
      }
    }
    return refs;
  }

  function automaticMode(type, refs) {
    const images = refs.filter(ref => ref.kind === 'image');
    const videos = refs.filter(ref => ref.kind === 'video');
    if (type === 'image') {
      if (videos.length) throw new Error('PixVerse CLI 图片模式不支持以视频节点作为图像参考。');
      return images.length ? { mode: 'image_to_image', refs: images } : { mode: 'text_to_image', refs: [] };
    }
    if (videos.length) return { mode: 'reference-video', refs: videos };
    if (images.length >= 2) return { mode: 'transition', refs: images.slice(0, 2) };
    if (images.length === 1) return { mode: 'image_to_video', refs: images };
    return { mode: 'text_to_video', refs: [] };
  }

  function promptText(panel) {
    const editor = panel.querySelector('.xyq-canvas-rich-prompt-editor,[contenteditable="true"]');
    return String(editor?.innerText || editor?.textContent || '').trim();
  }

  function submitButtonFor(panel) {
    const button = panel.querySelector([
      'button[data-action="video-generate-submit"]',
      'button[data-action="image-generate-submit"]',
      'button.xyq-canvas-generation-create-button',
    ].join(','));
    if (!button) return null;
    const action = panelType(panel) === 'video' ? 'video-generate-submit' : 'image-generate-submit';
    if (button.dataset.action !== action) button.dataset.action = action;
    return button;
  }

  function updateSubmitStates() {
    for (const panel of document.querySelectorAll(PANEL_SELECTOR)) {
      const button = submitButtonFor(panel);
      if (!button) continue;
      const nodeId = nodeIdFor(panel);
      button.disabled = !promptText(panel) || Boolean(nodeId && state.busy.has(nodeId));
    }
  }

  function bindPromptState(editor) {
    if (state.promptEditors.has(editor)) return;
    state.promptEditors.add(editor);
    const update = () => requestAnimationFrame(updateSubmitStates);
    for (const eventName of ['input', 'keyup', 'paste', 'drop', 'compositionend']) {
      editor.addEventListener(eventName, update);
    }
  }

  function setNodeStatus(nodeId, status, message) {
    state.statuses.set(String(nodeId), { status, message: String(message || '') });
    renderNode(String(nodeId));
  }

  function ensureResultRoot() {
    if (state.resultRoot?.isConnected) return state.resultRoot;
    let root = document.getElementById('xyq-pixverse-result-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'xyq-pixverse-result-root';
      document.body.append(root);
    }
    state.resultRoot = root;
    return root;
  }

  function nodeRoot(nodeId) {
    return [...document.querySelectorAll('.react-flow__node[data-id]')].find(node => node.dataset.id === String(nodeId)) || null;
  }

  function renderNode(nodeId) {
    const result = state.results[nodeId];
    const status = state.statuses.get(nodeId);
    const root = nodeRoot(nodeId);
    const portal = ensureResultRoot();
    let overlay = [...portal.querySelectorAll('.xyq-pv-result')].find(node => node.dataset.nodeId === nodeId);
    if (!result && !status) { overlay?.remove(); return; }
    if (!root) { if (overlay) overlay.style.display = 'none'; return; }
    const host = root.querySelector('.xyq-media-node-card') || root;
    const rect = host.getBoundingClientRect();
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'xyq-pv-result';
      overlay.dataset.nodeId = nodeId;
      portal.append(overlay);
    }
    overlay.style.display = rect.width && rect.height ? 'flex' : 'none';
    overlay.style.left = `${Math.max(0, rect.left)}px`;
    overlay.style.top = `${Math.max(0, rect.top)}px`;
    overlay.style.width = `${Math.max(0, rect.width)}px`;
    overlay.style.height = `${Math.max(0, rect.height)}px`;
    const source = result?.isPinned && result.localUrl ? result.localUrl : result?.playUrl;
    const signature = `${result?.assetId || ''}|${source || ''}|${status?.status || ''}|${status?.message || ''}|${result?.costCredits ?? ''}`;
    if (overlay.dataset.signature === signature) return;
    overlay.dataset.signature = signature;
    overlay.replaceChildren();

    const media = document.createElement('div');
    media.className = 'xyq-pv-result-media';
    if (result && source) {
      const element = document.createElement(result.type === 'video' ? 'video' : 'img');
      if (result.type === 'video') {
        element.controls = true;
        element.playsInline = true;
        element.preload = 'metadata';
      } else {
        element.alt = 'PixVerse 生成结果';
      }
      element.src = source;
      element.addEventListener('error', () => {
        const error = document.createElement('div');
        error.className = 'xyq-pv-result-error';
        error.textContent = result.isPinned ? '本地文件暂时无法读取' : '播放链接可能已过期；asset ID 仍可用于固定到本地。';
        media.replaceChildren(error);
      }, { once: true });
      media.append(element);
    }
    overlay.append(media);

    const badge = document.createElement('div');
    badge.className = `xyq-pv-result-badge${status?.status === 'error' ? ' is-error' : ''}${status?.status === 'busy' ? ' is-busy' : ''}`;
    badge.textContent = status?.message || (result?.costCredits == null ? '已完成 · 实际积分 —' : `已完成 · 实际消耗 ${result.costCredits} 积分`);
    badge.title = badge.textContent;
    overlay.append(badge);

    if (result?.assetId) {
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = 'xyq-pv-result-pin';
      pin.dataset.nodeId = nodeId;
      const pinBusy = state.busy.has(`pin:${nodeId}`);
      pin.textContent = pinBusy ? '固定中…' : (result.isPinned ? '已固定到本地' : '固定到本地');
      pin.disabled = Boolean(result.isPinned || pinBusy);
      pin.title = result.isPinned ? '本地 results/ 文件，断网也可访问' : '通过 PixVerse CLI 将此 asset 下载到本地 results/';
      overlay.append(pin);
    }
  }

  function renderAllNodes() {
    const ids = new Set([...Object.keys(state.results), ...state.statuses.keys()]);
    for (const id of ids) renderNode(id);
  }

  function updateBalanceText(value, label) {
    const candidates = [...document.querySelectorAll('button,[role="button"],[aria-label],[title]')];
    const target = candidates.find(element => /积分余额/.test(`${element.getAttribute('aria-label') || ''} ${element.getAttribute('title') || ''} ${element.textContent || ''}`));
    if (!target) return false;
    const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
    let node;
    let replaced = false;
    while ((node = walker.nextNode())) {
      if (/^(--|—|未登录|\d[\d,]*)\s*$/.test(node.textContent.trim())) {
        node.textContent = value;
        replaced = true;
        break;
      }
    }
    target.setAttribute('aria-label', `积分余额 ${value}`);
    target.title = label;
    return replaced;
  }

  function applyBalanceDisplay() {
    if (state.balanceDisplay) updateBalanceText(state.balanceDisplay.value, state.balanceDisplay.label);
    installPixverseUserMenu();
  }

  async function refreshBalance() {
    try {
      const api = window.electronAPI;
      if (!api?.pixverseAccountInfo) throw new Error('PixVerse 账户查询 IPC 不可用');
      const result = await api.pixverseAccountInfo();
      if (result?.ok && Number.isFinite(result.balance)) {
        state.balance = result.balance;
        state.balanceDisplay = { value: result.balance.toLocaleString('en-US'), label: 'PixVerse CLI account info 的 credits.total' };
        applyBalanceDisplay();
        return result.balance;
      }
      const authFailure = /auth|login|token|expired|unauthorized|未登录/i.test(result?.error || '');
      state.balance = null;
      state.balanceDisplay = { value: authFailure ? '未登录' : '—', label: result?.error || 'PixVerse 账户查询失败' };
      applyBalanceDisplay();
      return null;
    } catch (error) {
      state.balance = null;
      const message = String(error?.message || error);
      state.balanceDisplay = { value: /auth|login|token|expired|未登录/i.test(message) ? '未登录' : '—', label: message };
      applyBalanceDisplay();
      return null;
    }
  }

  function updatePlaceholder() {
    for (const panel of document.querySelectorAll(PANEL_SELECTOR)) {
      const editor = panel.querySelector('.xyq-canvas-rich-prompt-editor,[contenteditable="true"]');
      if (!editor) continue;
      const placeholder = panel.hasAttribute('data-xyq-selected-video-footer-panel')
        ? '描述你想生成的短片内容，@引用素材'
        : '描述你想要生成的画面内容，@引用素材';
      editor.setAttribute('data-placeholder', placeholder);
      editor.setAttribute('aria-label', placeholder);
      editor.setAttribute('aria-placeholder', placeholder);
      bindPromptState(editor);
      // The bundled ProseMirror placeholder CSS reads data-placeholder from
      // its empty first paragraph, not from the editor wrapper.
      const isEmpty = !String(editor.innerText || editor.textContent || '').trim();
      for (const paragraph of editor.querySelectorAll('p.is-editor-empty:first-child,p[data-placeholder]')) {
        paragraph.setAttribute('data-placeholder', placeholder);
      }
      if (isEmpty) {
        const paragraph = editor.querySelector('p');
        paragraph?.setAttribute('data-placeholder', placeholder);
        paragraph?.setAttribute('aria-label', placeholder);
      }
    }
    updateSubmitStates();
  }

  async function loadCapabilities() {
    try {
      const api = window.electronAPI;
      if (!api?.pixverseCapabilities) throw new Error('Electron PixVerse 能力接口未启用。');
      const [video, image] = await Promise.all([api.pixverseCapabilities('video'), api.pixverseCapabilities('image')]);
      if (!video?.ok || !image?.ok) throw new Error(video?.error || image?.error || 'PixVerse capabilities 读取失败');
      state.capabilities = {
        video: video.data?.capability || null,
        image: image.data?.capability || null,
      };
      if (!state.capabilities.video?.models || !state.capabilities.image?.models) throw new Error('PixVerse capabilities 没有返回视频和图片模型清单');
      const relaxFreeModels = new Set(['gemini-3.1-flash', 'gemini-3.1-flash-lite', 'gemini-2.5-flash', 'gemini-nano-banana-2.1']);
      for (const [id, model] of Object.entries(state.capabilities.video.models)) {
        model.iconUrl = '';
        // User-confirmed test/account rule: Wan 3.0 in Relax mode is zero-credit.
        model.relax_mode_zero_credit = id === 'wan-3.0';
        model.relax_mode_credit_cost = model.relax_mode_zero_credit ? 0 : null;
      }
      for (const [id, model] of Object.entries(state.capabilities.image.models)) {
        model.iconUrl = '';
        model.relax_mode_zero_credit = relaxFreeModels.has(id);
        model.relax_mode_credit_cost = model.relax_mode_zero_credit ? 0 : null;
      }
      await loadHiddenModels();
      state.error = '';
    } catch (error) {
      state.error = '读取 PixVerse CLI 模型能力失败：' + (error?.message || '本地接口不可用');
    }
    queueScan();
  }

  async function submitGeneration(panel, button) {
    const type = panelType(panel);
    const nodeId = nodeIdFor(panel);
    if (!type || !nodeId || state.busy.has(nodeId)) return;
    const originalDisabled = Boolean(button?.disabled);
    const prompt = promptText(panel);
    if (!prompt) {
      setNodeStatus(nodeId, 'error', '请先填写提示词。');
      return;
    }
    if (!state.capabilities[type]?.models) await loadCapabilities();
    if (!state.capabilities[type]?.models) {
      setNodeStatus(nodeId, 'error', state.error || 'PixVerse CLI 模型能力不可用。');
      return;
    }

    const settings = settingsFor(type, nodeId);
    state.busy.add(nodeId);
    if (button) { button.disabled = true; button.setAttribute('aria-busy', 'true'); }
    setNodeStatus(nodeId, 'busy', '生成中：正在等待 PixVerse CLI 返回结果…');

    try {
      const refs = await incomingReferences(nodeId);
      const selected = automaticMode(type, refs);
      const mode = selected.mode;
      const api = window.electronAPI;
      if (!api?.pixverseGenerate) throw new Error('PixVerse 生成 IPC 不可用。');
      if (type === 'video' && (mode === 'transition' || mode === 'reference-video')) {
        const capResult = await api.pixverseCapabilities(mode === 'transition' ? 'transition' : 'reference');
        const models = capResult?.data?.capability?.models;
        if (!capResult?.ok || !models?.[settings.model]) {
          throw new Error(capResult?.error || `当前 CLI capabilities 不支持模型 ${settings.model} 的${mode === 'transition' ? '首尾帧生成' : '参考视频生成'}。`);
        }
      } else if (type === 'video' && !state.capabilities.video.variants?.[mode]) {
        throw new Error(`PixVerse CLI capabilities 未声明 ${mode} 模式。`);
      }
      if (type === 'video' && mode === 'transition' && selected.refs.length !== 2) throw new Error('首尾帧生成需要恰好两张已连接图片。');
      if (type === 'video' && mode === 'reference-video' && !selected.refs.length) throw new Error('参考视频生成需要已连接的视频。');
      if (type === 'video' && mode === 'image_to_video' && !selected.refs.length) throw new Error('图生视频需要已连接的图片。');

      const payload = {
        kind: type,
        mode,
        model: settings.model,
        prompt,
        quality: settings.quality || undefined,
        aspect: mode === 'transition' ? undefined : (settings.aspectRatio || undefined),
        duration: settings.duration || undefined,
        refPaths: selected.refs.map(ref => ref.value),
        audio: settings.audio,
        relaxMode: settings.relaxMode ? true : undefined,
        offPeak: settings.offPeak ? true : undefined,
        count: Number(settings.count) || 1,
      };
      const result = await api.pixverseGenerate(payload);
      if (Number.isFinite(result?.balance)) {
        state.balance = result.balance;
        state.balanceDisplay = { value: result.balance.toLocaleString('en-US'), label: 'PixVerse CLI account info 的 credits.total' };
        applyBalanceDisplay();
      } else {
        state.balance = null;
        state.balanceDisplay = { value: '—', label: 'PixVerse CLI account info 未返回已核实余额' };
        applyBalanceDisplay();
      }
      if (!result?.ok) throw new Error(result?.error || 'PixVerse CLI 生成失败。');
      if (!result.url || !result.assetId) throw new Error('PixVerse CLI 未同时返回已验证的播放 URL 与 asset ID。');
      state.results[nodeId] = {
        type,
        model: settings.model,
        mode,
        generationSettings: {
          type,
          model: settings.model,
          quality: settings.quality,
          aspectRatio: settings.aspectRatio,
          duration: settings.duration,
          audio: settings.audio,
          relaxMode: settings.relaxMode,
          offPeak: settings.offPeak,
          count: Number(settings.count) || 1,
          mode,
        },
        playUrl: result.url,
        assetId: String(result.assetId),
        costCredits: Number.isFinite(result.costCredits) ? result.costCredits : null,
        isPinned: false,
        generatedAt: new Date().toISOString(),
      };
      if (Number.isFinite(result.costCredits)) {
        state.observedCosts[generationCostKey(type, settings, mode)] = result.costCredits;
        writeStore(USAGE_HISTORY_KEY, state.observedCosts);
      }
      writeStore(RESULTS_KEY, state.results);
      state.statuses.delete(nodeId);
      renderNode(nodeId);
    } catch (error) {
      setNodeStatus(nodeId, 'error', `生成失败：${String(error?.message || error)}`);
    } finally {
      state.busy.delete(nodeId);
      if (button) {
        button.disabled = originalDisabled || !promptText(panel);
        button.removeAttribute('aria-busy');
      }
      queueScan();
    }
  }

  async function pinResult(nodeId) {
    const result = state.results[nodeId];
    if (!result?.assetId || result.isPinned || state.busy.has(`pin:${nodeId}`)) return;
    const api = window.electronAPI;
    if (!api?.pixversePin) { setNodeStatus(nodeId, 'error', 'PixVerse 本地固定 IPC 不可用。'); return; }
    state.busy.add(`pin:${nodeId}`);
    setNodeStatus(nodeId, 'busy', '正在下载到本地…');
    try {
      const pinned = await api.pixversePin(result.assetId, `${result.type}-${result.assetId}`);
      if (!pinned?.ok || !pinned.url) throw new Error(pinned?.error || 'PixVerse CLI asset download 没有返回本地媒体地址。');
      result.localUrl = pinned.url;
      result.localFilePath = pinned.filePath || null;
      result.localFileName = pinned.filePath ? pinned.filePath.split(/[\\/]/).pop() : null;
      result.isPinned = true;
      writeStore(RESULTS_KEY, state.results);
      state.statuses.delete(nodeId);
      renderNode(nodeId);
    } catch (error) {
      setNodeStatus(nodeId, 'error', `固定到本地失败：${String(error?.message || error)}`);
    } finally {
      state.busy.delete(`pin:${nodeId}`);
      renderNode(nodeId);
    }
  }

  function allModelsFor(type) {
    return Object.entries(capability(type)?.models || {});
  }

  async function loadHiddenModels() {
    if (state.hiddenModelSettingsReady) return;
    try {
      const result = await window.electronAPI?.pixverseUiSettings?.();
      state.hiddenModelIds = Array.isArray(result?.hiddenModelIds) ? result.hiddenModelIds : [];
    } catch (_) { state.hiddenModelIds = []; }
    state.hiddenModelSettingsReady = true;
    let repaired = false;
    for (const type of ['video', 'image']) {
      const models = allModelsFor(type);
      if (models.length && models.every(([id]) => state.hiddenModelIds.includes(id))) {
        const defaultId = capability(type)?.default_model;
        const keep = models.some(([id]) => id === defaultId) ? defaultId : models[0][0];
        state.hiddenModelIds = state.hiddenModelIds.filter(id => id !== keep);
        repaired = true;
      }
    }
    if (repaired) await window.electronAPI?.setPixverseHiddenModels?.(state.hiddenModelIds);
    queueScan();
  }

  async function setModelVisibility(type, modelId, visible) {
    const current = new Set(state.hiddenModelIds);
    const models = allModelsFor(type);
    const visibleCount = models.filter(([id]) => !isModelHidden(type, id)).length;
    const group = vendorForModel(modelId);
    const groupIsHidden = current.has(groupHiddenKey(type, group.key));
    if (!visible && visibleCount <= 1 && !groupIsHidden) return;
    if (visible) current.delete(modelId); else current.add(modelId);
    const result = await window.electronAPI?.setPixverseHiddenModels?.([...current]);
    if (!result?.ok) throw new Error(result?.error || '模型可见性保存失败');
    state.hiddenModelIds = result.hiddenModelIds || [...current];
    queueScan();
    renderSettingsContent();
  }

  async function setModelGroupVisibility(type, vendor, visible) {
    const current = new Set(state.hiddenModelIds);
    const sentinel = groupHiddenKey(type, vendor.key);
    const members = vendor.entries.map(([id]) => id);
    const sceneModels = allModelsFor(type).map(([id]) => id);
    const visibleBefore = sceneModels.filter(id => !isModelHidden(type, id)).length;
    if (!visible && visibleBefore <= members.filter(id => !state.hiddenModelIds.includes(id)).length) return;
    if (visible) current.delete(sentinel); else current.add(sentinel);
    const result = await window.electronAPI?.setPixverseHiddenModels?.([...current]);
    if (!result?.ok) throw new Error(result?.error || '模型分组可见性保存失败');
    state.hiddenModelIds = result.hiddenModelIds || [...current];
    queueScan();
    renderSettingsContent();
  }

  function settingsGroupTitle(text, summary) {
    const title = document.createElement('div');
    title.className = 'xyq-pv-settings-group-title';
    const name = document.createElement('strong');
    name.textContent = text;
    const count = document.createElement('span');
    count.textContent = summary;
    title.append(name, count);
    return title;
  }

  function nativeSettingsToggle(checked, disabled, label, onChange) {
    const reference = findNativeAgentSettingsDialog()?.querySelector('[role="switch"]');
    const toggle = reference?.cloneNode(true) || document.createElement('button');
    toggle.removeAttribute('id');
    toggle.type = 'button';
    toggle.setAttribute('role', 'switch');
    toggle.setAttribute('aria-label', label);
    toggle.setAttribute('aria-checked', checked ? 'true' : 'false');
    toggle.setAttribute('data-state', checked ? 'checked' : 'unchecked');
    toggle.toggleAttribute('data-checked', checked);
    toggle.toggleAttribute('data-unchecked', !checked);
    toggle.toggleAttribute('data-disabled', Boolean(disabled));
    toggle.disabled = Boolean(disabled);
    const thumb = toggle.querySelector('[data-slot="switch-thumb"]');
    if (thumb) thumb.setAttribute('data-state', checked ? 'checked' : 'unchecked');
    toggle.addEventListener('click', async event => {
      event.preventDefault();
      if (toggle.disabled || toggle.dataset.busy === 'true') return;
      toggle.dataset.busy = 'true';
      toggle.disabled = true;
      try { await onChange(!checked); }
      catch (error) {
        toggle.setAttribute('aria-checked', checked ? 'true' : 'false');
        toggle.setAttribute('data-state', checked ? 'checked' : 'unchecked');
        toggle.toggleAttribute('data-checked', checked);
        toggle.toggleAttribute('data-unchecked', !checked);
        window.alert(String(error?.message || error));
      } finally {
        toggle.dataset.busy = 'false';
        if (toggle.isConnected) toggle.disabled = Boolean(disabled);
      }
    });
    return toggle;
  }

  function renderModelSettings(container) {
    const api = window.electronAPI;
    if (!state.capabilities.video?.models || !state.capabilities.image?.models) {
      const error = document.createElement('p');
      error.className = 'xyq-pv-settings-hint';
      error.textContent = state.error || 'PixVerse CLI 模型列表不可用';
      container.append(error);
      return;
    }
    for (const [type, title] of [['video', '视频模型'], ['image', '图片模型']]) {
      const models = allModelsFor(type);
      const hiddenCount = models.filter(([id]) => isModelHidden(type, id)).length;
      const group = document.createElement('section');
      group.className = 'xyq-pv-settings-group';
      group.append(settingsGroupTitle(title, hiddenCount ? `已隐藏 ${hiddenCount} 个` : '全部模型可见'));
      for (const vendor of modelGroups(type)) {
        const sentinel = groupHiddenKey(type, vendor.key);
        const vendorHeader = document.createElement('div');
        vendorHeader.className = 'xyq-pv-settings-vendor-header';
        const vendorName = document.createElement('strong');
        vendorName.textContent = vendor.label;
        const vendorCount = document.createElement('span');
        vendorCount.textContent = `${vendor.entries.length} 个模型`;
        const groupToggle = nativeSettingsToggle(!state.hiddenModelIds.includes(sentinel), false,
          `${vendor.label} 全组可见`, async visible => {
            try { await setModelGroupVisibility(type, vendor, visible); }
            catch (error) { window.alert(String(error?.message || error)); }
            finally { renderSettingsContent(); }
          });
        const sceneVisible = models.filter(([id]) => !isModelHidden(type, id)).length;
        const vendorVisible = vendor.entries.filter(([id]) => !isModelHidden(type, id)).length;
        groupToggle.disabled = groupToggle.disabled || (groupToggle.getAttribute('aria-checked') === 'true' && sceneVisible <= vendorVisible);
        vendorHeader.append(vendorName, vendorCount, groupToggle);
        group.append(vendorHeader);
        for (const [id, model] of vendor.entries) {
          const row = document.createElement('div');
          row.className = 'xyq-pv-settings-model-row';
          const name = document.createElement('span');
          name.textContent = labelForModel(model, id);
          const visible = !state.hiddenModelIds.includes(id);
          const toggle = nativeSettingsToggle(visible,
            visible && !state.hiddenModelIds.includes(sentinel) && sceneVisible <= 1,
            `${labelForModel(model, id)} 可见`, async nextVisible => {
              try { await setModelVisibility(type, id, nextVisible); }
              catch (error) { window.alert(String(error?.message || error)); }
              finally { renderSettingsContent(); }
            });
          row.append(name, toggle);
          group.append(row);
        }
      }
      if (models.filter(([id]) => !isModelHidden(type, id)).length <= 1) {
        const hint = document.createElement('p');
        hint.className = 'xyq-pv-settings-hint';
        hint.textContent = '至少保留一个模型可见。';
        group.append(hint);
      }
      container.append(group);
    }
  }

  function appendAuthOutput(container, line) {
    state.authOutputLines = state.authOutputLines || [];
    state.authOutputLines.push(String(line));
    const row = document.createElement('div');
    row.className = 'xyq-pv-auth-output-line';
    row.textContent = line;
    const match = String(line).match(/https:\/\/[^\s<>"']+/i);
    if (match) {
      const link = document.createElement('button');
      link.type = 'button';
      link.className = 'xyq-pv-link-button';
      link.textContent = '打开授权链接';
      link.addEventListener('click', () => window.electronAPI?.openPixverseAuthUrl?.(match[0]));
      row.append(' ', link);
    }
    container.append(row);
    container.scrollTop = container.scrollHeight;
  }

  async function renderAccountSettings(container, forceRefresh) {
    const api = window.electronAPI;
    container.replaceChildren();
    const card = document.createElement('section');
    card.className = 'xyq-pv-settings-account-card';
    const title = document.createElement('h3');
    title.textContent = 'PixVerse 账号';
    const status = document.createElement('p');
    status.className = 'xyq-pv-settings-account-status';
    status.textContent = '正在读取 CLI 账户状态…';
    const detail = document.createElement('div');
    detail.className = 'xyq-pv-settings-account-detail';
    card.append(title, status, detail);
    container.append(card);

    const controls = document.createElement('div');
    controls.className = 'xyq-pv-settings-account-actions';
    const output = document.createElement('div');
    output.className = 'xyq-pv-auth-output';
    state.authOutputLines = state.authOutputLines || [];
    state.authOutputContainer = output;
    const refreshButton = document.createElement('button');
    refreshButton.type = 'button';
    refreshButton.textContent = '刷新状态';
    refreshButton.addEventListener('click', () => renderAccountSettings(container, true));
    const loginButton = document.createElement('button');
    loginButton.type = 'button';
    loginButton.textContent = '登录 PixVerse';
    loginButton.addEventListener('click', async () => {
      output.replaceChildren();
      state.authOutputLines = [];
      state.authOutputContainer = output;
      state.authRunning = true;
      const result = await api?.pixverseAuthStart?.();
      if (!result?.ok) { state.authRunning = false; appendAuthOutput(output, result?.error || '无法启动 PixVerse 登录流程。'); }
      else appendAuthOutput(output, '请在授权流程结束前保持此窗口打开；可在授权页完成验证。');
      renderAccountSettings(container, true);
    });
    const cancelButton = document.createElement('button');
    cancelButton.type = 'button';
    cancelButton.dataset.pvAuthCancel = 'true';
    cancelButton.textContent = '取消登录';
    cancelButton.addEventListener('click', () => api?.pixverseAuthCancel?.());
    const logoutButton = document.createElement('button');
    logoutButton.type = 'button';
    logoutButton.textContent = '退出登录';
    logoutButton.addEventListener('click', async () => {
      if (!window.confirm('确定退出当前 PixVerse CLI 账号吗？')) return;
      const result = await api?.pixverseAuthLogout?.();
      if (!result?.ok) appendAuthOutput(output, result?.error || 'PixVerse 退出登录失败。');
      state.balance = null;
      state.balanceDisplay = { value: '未登录', label: 'PixVerse CLI 未登录' };
      applyBalanceDisplay();
      renderAccountSettings(container, true);
    });
    const switchButton = document.createElement('button');
    switchButton.type = 'button';
    switchButton.textContent = '切换账号';
    switchButton.addEventListener('click', async () => {
      if (!window.confirm('切换账号会先退出当前 PixVerse CLI 账号，再启动新的浏览器授权。继续吗？')) return;
      const result = await api?.pixverseAuthLogout?.();
      if (!result?.ok) { appendAuthOutput(output, result?.error || '退出当前账号失败。'); return; }
      state.balance = null;
      state.balanceDisplay = { value: '正在切换…', label: 'PixVerse 账号切换中' };
      applyBalanceDisplay();
      output.replaceChildren();
      const started = await api?.pixverseAuthStart?.();
      if (!started?.ok) appendAuthOutput(output, started?.error || '无法启动新的 PixVerse 登录流程。');
      renderAccountSettings(container, true);
    });
    const copyButton = document.createElement('button');
    copyButton.type = 'button';
    copyButton.textContent = '复制登录信息';
    copyButton.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(state.authOutputLines.join('\n')); }
      catch (_) { appendAuthOutput(output, '剪贴板不可用；请手动选择上方登录信息复制。'); }
    });
    controls.append(refreshButton, loginButton, cancelButton, logoutButton, switchButton, copyButton);
    container.append(controls, output);
    for (const line of state.authOutputLines) {
      const row = document.createElement('div');
      row.className = 'xyq-pv-auth-output-line';
      row.textContent = line;
      const match = line.match(/https:\/\/[^\s<>"']+/i);
      if (match) {
        const link = document.createElement('button');
        link.type = 'button'; link.className = 'xyq-pv-link-button'; link.textContent = '打开授权链接';
        link.addEventListener('click', () => api?.openPixverseAuthUrl?.(match[0]));
        row.append(' ', link);
      }
      output.append(row);
    }

    if (forceRefresh || !state.accountInfo || !state.accountCheckedAt) {
      const result = await api?.pixverseAccountInfo?.();
      state.accountInfo = result || { ok: false, error: 'PixVerse CLI 账户查询 IPC 不可用' };
      state.accountCheckedAt = new Date();
      if (state.accountInfo.ok) {
        state.balance = state.accountInfo.balance;
        state.balanceDisplay = { value: Number(state.accountInfo.balance).toLocaleString('en-US'), label: 'PixVerse CLI account info 的 credits.total' };
        applyBalanceDisplay();
      }
    }
    const info = state.accountInfo;
    const loggedIn = Boolean(info?.ok && Number.isFinite(info.balance));
    status.textContent = loggedIn ? '已登录' : (/login|auth|token|expired|未登录/i.test(info?.error || '') ? '未登录或登录已过期' : '状态未知');
    detail.replaceChildren();
    const fields = [
      ['账号', info?.accountName || 'CLI 未返回可确认的账号名'],
      ['工作区', info?.workspaceName || 'CLI 未返回可确认的工作区'],
      ['会员', info?.memberLabel || '—'],
      ['API 钱包余额', loggedIn ? Number(info.balance).toLocaleString('en-US') : '—'],
      ['上次检查', state.accountCheckedAt.toLocaleString()],
    ];
    for (const [label, value] of fields) {
      const line = document.createElement('div');
      const key = document.createElement('span');
      key.textContent = label;
      const val = document.createElement('strong');
      val.textContent = String(value);
      line.append(key, val);
      detail.append(line);
    }
    if (!loggedIn && info?.error) {
      const error = document.createElement('p');
      error.className = 'xyq-pv-settings-hint is-error';
      error.textContent = info.error;
      card.append(error);
    }
    const hint = document.createElement('p');
    hint.className = 'xyq-pv-settings-hint';
    hint.textContent = 'PixVerse CLI 登录信息保存在 ~/.pixverse/config.json；应用不读取或展示 token。CLI 登录有效期约 30 天，过期后需要重新登录。余额为 API 钱包。';
    card.append(hint);
    loginButton.hidden = loggedIn;
    logoutButton.hidden = !loggedIn;
    switchButton.hidden = !loggedIn;
    cancelButton.hidden = !state.authRunning;
  }

  function renderSettingsContent() {
    if (state.nativeSettingsRoot?.isConnected) {
      renderNativePixverseSettings(state.nativeSettingsRoot);
      return;
    }
    const root = document.getElementById('xyq-pv-settings-root');
    if (!root) return;
    const body = root.querySelector('.xyq-pv-settings-body');
    if (!body) return;
    body.replaceChildren();
    if (state.settingsTab === 'account') {
      renderAccountSettings(body, false);
      return;
    }
    renderModelSettings(body);
  }

  function findNativeAgentSettingsDialog() {
    const selectors = '[role="dialog"],[aria-modal="true"],[data-slot="dialog-content"]';
    const hasSettings = element => {
      const text = String(element.innerText || element.textContent || '').replace(/\s+/g, ' ');
      return text.includes('Agent 设置') && text.includes('自动生成倒计时') && text.includes('定时任务');
    };
    const dialog = [...document.querySelectorAll(selectors)].find(hasSettings);
    if (dialog) return dialog;
    const title = [...document.querySelectorAll('h1,h2,h3,[role="heading"],div,span')]
      .find(element => element.children.length === 0 && String(element.textContent || '').trim() === 'Agent 设置');
    for (let parent = title?.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
      if (hasSettings(parent)) return parent;
    }
    return null;
  }

  function nativeSettingsContentHost(dialog) {
    const candidates = [...dialog.querySelectorAll('*')].filter(element => {
      const text = String(element.innerText || element.textContent || '').replace(/\s+/g, ' ');
      return element.children.length > 1 && text.includes('自动生成倒计时') && text.includes('定时任务');
    }).sort((left, right) => String(left.innerText || left.textContent || '').length - String(right.innerText || right.textContent || '').length);
    return candidates[0] || dialog;
  }

  function renderNativePixverseSettings(root) {
    const body = root.querySelector('.xyq-pv-native-settings-body');
    if (!body) return;
    root.querySelectorAll('[data-pv-native-tab]').forEach(button => {
      button.classList.toggle('is-active', button.dataset.pvNativeTab === state.settingsTab);
    });
    body.replaceChildren();
    if (state.settingsTab === 'account') renderAccountSettings(body, false);
    else renderModelSettings(body);
  }

  function installNativePixverseSettings() {
    const dialog = findNativeAgentSettingsDialog();
    if (!dialog) {
      if (!state.nativeSettingsRoot?.isConnected) state.nativeSettingsRoot = null;
      return;
    }
    let root = dialog.querySelector('[data-xyq-pixverse-native-settings]');
    if (!root) {
      root = document.createElement('section');
      root.className = 'xyq-pv-native-settings';
      root.dataset.xyqPixverseNativeSettings = 'true';
      const header = document.createElement('div');
      header.className = 'xyq-pv-native-settings-header';
      const title = document.createElement('strong');
      title.textContent = 'PixVerse';
      const hint = document.createElement('span');
      hint.textContent = 'CLI 模型与账号';
      header.append(title, hint);
      const tabs = document.createElement('nav');
      tabs.className = 'xyq-pv-native-settings-tabs';
      tabs.innerHTML = '<button type="button" data-pv-native-tab="models">模型</button><button type="button" data-pv-native-tab="account">PixVerse 账号</button>';
      const body = document.createElement('div');
      body.className = 'xyq-pv-native-settings-body';
      root.append(header, tabs, body);
      root.addEventListener('click', event => {
        const button = event.target instanceof Element ? event.target.closest('[data-pv-native-tab]') : null;
        if (!button) return;
        state.settingsTab = button.dataset.pvNativeTab === 'account' ? 'account' : 'models';
        if (state.settingsTab === 'account') state.accountInfo = null;
        renderNativePixverseSettings(root);
      });
      nativeSettingsContentHost(dialog).append(root);
    }
    state.nativeSettingsRoot = root;
    state.settingsTab = state.settingsTab || 'models';
    renderNativePixverseSettings(root);
  }

  function containsNativeAgentSettings(node) {
    if (!(node instanceof Element)) return false;
    const selectors = '[role="dialog"],[aria-modal="true"],[data-slot="dialog-content"]';
    if (!node.matches(selectors) && !node.querySelector(selectors)) return false;
    const matches = element => {
      const text = String(element.innerText || element.textContent || '').replace(/\s+/g, ' ');
      return text.includes('Agent 设置') && text.includes('自动生成倒计时') && text.includes('定时任务');
    };
    return (node.matches(selectors) && matches(node)) || [...node.querySelectorAll(selectors)].some(matches);
  }

  function observeNativeSettingsPortals() {
    const observer = new MutationObserver(records => {
      const opened = records.some(record => [...record.addedNodes].some(containsNativeAgentSettings));
      if (opened) requestAnimationFrame(() => requestAnimationFrame(installNativePixverseSettings));
      const closed = records.some(record => [...record.removedNodes].some(node =>
        node instanceof Element && (node.matches('[data-xyq-pixverse-native-settings]') || node.querySelector('[data-xyq-pixverse-native-settings]'))));
      if (closed) state.nativeSettingsRoot = null;
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  async function openPixverseSettings() {
    await loadCapabilities();
    await loadHiddenModels();
    state.settingsTab = state.settingsTab || 'models';
    if (!findNativeAgentSettingsDialog()) findTextButton('Agent 设置')?.click();
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const dialog = findNativeAgentSettingsDialog();
      if (dialog) {
        state.nativeSettingsRoot = null;
        installNativePixverseSettings();
      } else {
        state.error = '没有找到小云雀原生 Agent 设置窗口；PixVerse 设置暂不可用。';
      }
    }));
  }

  function findTextButton(text) {
    return [...document.querySelectorAll('button,[role="button"]')].find(button => String(button.innerText || button.textContent || '').replace(/\s+/g, ' ').trim().startsWith(text)) || null;
  }

  function installTopbarSettings() {
    document.querySelectorAll('[data-xyq-pixverse-settings-entry]').forEach(button => button.remove());
    const market = [...document.querySelectorAll('button,[role="button"]')].find(button => /积分超市/.test(button.textContent || ''));
    const pointButton = document.querySelector('button[class*="pointsComboButton"],[class*="pointsComboButton"] button');
    for (const button of [...document.querySelectorAll('button,[role="button"]')]) {
      const text = String(button.textContent || '').replace(/\s+/g, ' ');
      if (/积分超市/.test(text)) button.remove();
      else if (/开会员|低至\s*4\.5\s*折/.test(text) && !button.matches('[data-xyq-pixverse-settings-entry]')) button.remove();
    }
    document.querySelectorAll('[class*="subscriptionComboButton"]').forEach(item => item.remove());
    document.querySelectorAll('[class*="pointsSubscriptionDivider"]').forEach(item => item.remove());
    if (pointButton) {
      pointButton.dataset.xyqPixverseBalance = 'true';
      if (pointButton.dataset.xyqPixverseCreditHandler !== 'true') {
        pointButton.dataset.xyqPixverseCreditHandler = 'true';
        pointButton.addEventListener('click', event => {
          event.preventDefault();
          event.stopPropagation();
          event.stopImmediatePropagation();
          toggleCreditHistory(pointButton);
        }, true);
      }
      for (const item of pointButton.querySelectorAll('span')) {
        if (/^[•·]$/.test(String(item.textContent || '').trim())) item.remove();
      }
      const walker = document.createTreeWalker(pointButton, NodeFilter.SHOW_TEXT);
      const remove = [];
      let textNode;
      while ((textNode = walker.nextNode())) if (/^\s*[•·]\s*$/.test(textNode.textContent)) remove.push(textNode);
      remove.forEach(node => node.remove());
    }
    if (pointButton && !pointButton.dataset.xyqPixverseIcon) {
      const oldIcon = pointButton.querySelector('svg');
      if (oldIcon) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '14'); svg.setAttribute('height', '14');
        svg.setAttribute('viewBox', '0 0 512 512'); svg.setAttribute('fill', 'none');
        if (oldIcon.getAttribute('class')) svg.setAttribute('class', oldIcon.getAttribute('class'));
        svg.innerHTML = '<path d="M228.644 466.117L122.175 416.017V141.86C122.175 128.843 127.871 114.395 137.076 105.19L161.695 80.573L269.318 430.764C276.887 455.216 251.806 477.016 228.644 466.117Z" fill="url(#paint0_linear_5086_5968)"/><path d="M377.055 192.636L255.62 59.066C236.768 38.33 204.41 37.56 184.593 57.376L137.077 105.19C128.007 115.555 122.825 126.452 122.825 139.47V413.627L365.989 267.737C392.549 251.802 397.89 215.552 377.055 192.635" fill="url(#paint1_linear_5086_5968)"/><defs><linearGradient id="paint0_linear_5086_5968" x1="-71.1972" y1="141.162" x2="267.465" y2="465.119" gradientUnits="userSpaceOnUse"><stop stop-color="#FE9E58"/><stop offset="0.396" stop-color="#E470EC"/><stop offset="1" stop-color="#442FBA"/></linearGradient><linearGradient id="paint1_linear_5086_5968" x1="316.198" y1="138.773" x2="-22.4628" y2="462.73" gradientUnits="userSpaceOnUse"><stop stop-color="#FFA052"/><stop offset="0.396" stop-color="#E36CFA" stop-opacity="0.8"/><stop offset="1" stop-color="#442FBA" stop-opacity="0.7"/></linearGradient></defs>';
        oldIcon.replaceWith(svg);
        pointButton.dataset.xyqPixverseIcon = 'true';
      }
    }
  }

  function localResultForUsageItem(item) {
    const videoId = String(item?.video_id ?? '');
    if (!videoId) return null;
    return Object.entries(state.results).find(([, result]) =>
      String(result?.videoId ?? '') === videoId || String(result?.assetId ?? '') === videoId
    ) || null;
  }

  function setCreditHistoryMessage(popover, message, isError) {
    let note = popover.querySelector('.xyq-pv-credit-note');
    if (!note) {
      note = document.createElement('p');
      note.className = 'xyq-pv-credit-note';
      popover.append(note);
    }
    note.textContent = message;
    note.classList.toggle('is-error', Boolean(isError));
  }

  async function loadCreditHistory(popover) {
    const header = popover.querySelector('.xyq-pv-credit-balance');
    if (header) header.textContent = `PixVerse API 余额：${state.balanceDisplay?.value || '读取中…'}`;
    const list = popover.querySelector('.xyq-pv-credit-list');
    if (!list) return;
    list.replaceChildren();
    const loading = document.createElement('p');
    loading.className = 'xyq-pv-credit-note';
    loading.textContent = '正在读取 PixVerse 消费记录…';
    list.append(loading);
    const [balanceResult, usageResult] = await Promise.all([
      window.electronAPI?.pixverseAccountInfo?.(),
      window.electronAPI?.pixverseAccountUsage?.(),
    ]);
    if (balanceResult?.ok && Number.isFinite(balanceResult.balance)) {
      state.balance = balanceResult.balance;
      state.balanceDisplay = { value: balanceResult.balance.toLocaleString('en-US'), label: 'PixVerse CLI account info 的 credits.total' };
      applyBalanceDisplay();
      if (header) header.textContent = `PixVerse API 余额：${state.balanceDisplay.value}`;
    } else {
      state.balance = null;
      state.balanceDisplay = { value: /auth|login|token|expired|未登录/i.test(balanceResult?.error || '') ? '未登录' : '—', label: balanceResult?.error || 'PixVerse 账户查询失败' };
      applyBalanceDisplay();
      if (header) header.textContent = `PixVerse API 余额：${state.balanceDisplay.value}`;
    }
    list.replaceChildren();
    if (!usageResult?.ok || !Array.isArray(usageResult.items)) {
      const error = document.createElement('p');
      error.className = 'xyq-pv-credit-note is-error';
      error.textContent = usageResult?.error || 'PixVerse 消费记录读取失败。';
      list.append(error);
      return;
    }
    state.creditUsage = usageResult.items;
    if (!usageResult.items.length) {
      const empty = document.createElement('p');
      empty.className = 'xyq-pv-credit-note';
      empty.textContent = '暂无 PixVerse 消费记录。';
      list.append(empty);
      return;
    }
    for (const item of usageResult.items) {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'xyq-pv-credit-row';
      const title = document.createElement('span');
      title.className = 'xyq-pv-credit-row-title';
      const model = document.createElement('strong');
      model.textContent = String(item.video_source || 'PixVerse 模型');
      const cost = document.createElement('span');
      cost.className = 'xyq-pv-credit-row-cost';
      cost.textContent = Number.isFinite(item.credits) ? `−${item.credits}` : '—';
      title.append(model, cost);
      const time = document.createElement('span');
      time.className = 'xyq-pv-credit-row-time';
      const timestamp = Date.parse(item.create_time || '');
      time.textContent = Number.isFinite(timestamp) ? new Date(timestamp).toLocaleString() : String(item.create_time || '时间未知');
      row.append(title, time);
      row.addEventListener('click', () => {
        const local = localResultForUsageItem(item);
        if (!local) {
          setCreditHistoryMessage(popover, '本地无此生成记录。', false);
          return;
        }
        const [nodeId] = local;
        closePopover();
        const node = [...document.querySelectorAll('.react-flow__node[data-id]')].find(candidate => candidate.dataset.id === String(nodeId));
        if (node) {
          node.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' });
          node.click();
          state.activePromptNode = { id: String(nodeId), type: local[1]?.type || 'video' };
        }
        renderNode(String(nodeId));
      });
      list.append(row);
    }
  }

  function toggleCreditHistory(trigger) {
    const root = ensurePopoverRoot();
    if (root.querySelector('.xyq-pv-credit-history-popover')) {
      closePopover();
      return;
    }
    closePopover();
    const popover = makePopover('积分记录', trigger, 'xyq-pv-credit-history-popover');
    const balance = document.createElement('div');
    balance.className = 'xyq-pv-credit-balance';
    balance.textContent = `PixVerse API 余额：${state.balanceDisplay?.value || '读取中…'}`;
    const list = document.createElement('div');
    list.className = 'xyq-pv-credit-list';
    popover.append(balance, list);
    placePopover(popover, trigger);
    loadCreditHistory(popover);
  }

  function installPixverseUserMenu() {
    const candidates = [...document.querySelectorAll('[role="menuitem"],button,[role="button"]')];
    const teamEntry = candidates.find(item => String(item.textContent || '').replace(/\s+/g, ' ').trim() === '创建团队空间');
    const priorEntry = document.querySelector('[data-xyq-pixverse-user-menu-entry]');
    if (!teamEntry && !priorEntry) return;
    const menuSource = teamEntry || priorEntry;
    const menu = menuSource.closest('[role="menu"],[data-slot="dropdown-menu-content"],[data-radix-menu-content]') || menuSource.parentElement;
    if (!menu) return;
    const item = teamEntry ? (teamEntry.closest('[role="menuitem"],button,[role="button"]') || teamEntry) : null;
    let accountEntry = menu.querySelector('[data-xyq-pixverse-user-menu-entry]');
    if (!accountEntry) {
      accountEntry = document.createElement('button');
      accountEntry.type = 'button';
      accountEntry.className = 'xyq-pv-user-menu-entry';
      accountEntry.dataset.xyqPixverseUserMenuEntry = 'true';
      accountEntry.addEventListener('click', () => {
        state.settingsTab = 'account';
        openPixverseSettings();
      });
      if (item) item.insertAdjacentElement('beforebegin', accountEntry);
      else menu.append(accountEntry);
    }
    const balance = state.balanceDisplay?.value || '—';
    accountEntry.textContent = state.balance == null
      ? 'PixVerse 账号：未登录'
      : `PixVerse 账号：已登录 · 余额 ${balance}`;
    if (item && item !== accountEntry) item.remove();
  }

  function removeFloatingTutorialAction() {
    const controls = [...document.querySelectorAll('button,[role="button"]')];
    for (const button of controls) {
      const label = `${button.getAttribute('aria-label') || ''} ${button.getAttribute('title') || ''} ${button.innerText || button.textContent || ''}`.replace(/\s+/g, ' ').trim();
      if (!/使用教程/.test(label)) continue;
      let group = button.closest('[aria-label="画布左侧菜单"]');
      if (!group) {
        for (let parent = button.parentElement, depth = 0; parent && parent !== document.body && depth < 10; parent = parent.parentElement, depth++) {
          const labels = [...parent.querySelectorAll('button,[role="button"]')].map(item =>
            `${item.getAttribute('aria-label') || ''} ${item.getAttribute('title') || ''} ${item.innerText || item.textContent || ''}`
          ).join(' ').replace(/\s+/g, ' ');
          if (/添加节点/.test(labels) && /工具箱/.test(labels) && /快捷键说明/.test(labels) && /指针工具/.test(labels)) {
            group = parent;
            break;
          }
        }
      }
      if (!group) continue;
      const labels = [...group.querySelectorAll('button,[role="button"]')].map(item =>
        `${item.getAttribute('aria-label') || ''} ${item.getAttribute('title') || ''} ${item.innerText || item.textContent || ''}`
      ).join(' ').replace(/\s+/g, ' ');
      if (/添加节点/.test(labels) && /工具箱/.test(labels) && /快捷键说明/.test(labels) && /指针工具/.test(labels)) button.remove();
    }
  }

  function chatPanelElements() {
    const newChat = findTextButton('新对话');
    const memory = findTextButton('项目记忆');
    const composer = [...document.querySelectorAll('textarea,[contenteditable="true"],input')].find(element =>
      /综合助手对话/.test([element.getAttribute('placeholder'), element.getAttribute('aria-label'), element.getAttribute('data-placeholder')].join(' ')));
    if (!newChat || !composer) return null;
    let header = newChat.parentElement;
    while (header && header !== document.body && !(memory && header.contains(memory))) header = header.parentElement;
    if (!header || header === document.body) header = newChat.parentElement;
    let panel = newChat.parentElement;
    while (panel && panel !== document.body) {
      const rect = panel.getBoundingClientRect();
      if (panel.contains(composer) && rect.right > window.innerWidth * .65 && rect.width > window.innerWidth * .2 && rect.width < window.innerWidth * .75 && rect.height > window.innerHeight * .5) break;
      panel = panel.parentElement;
    }
    if (!panel || panel === document.body) return null;
    return { newChat, memory, composer, header, panel };
  }

  function updateChatgptBounds() {
    if (!state.chatgptMode) { window.electronAPI?.setChatgptPanel?.({ visible: false }); return; }
    const items = chatPanelElements();
    if (!items) return;
    const panelRect = items.panel.getBoundingClientRect();
    const headerRect = items.header.getBoundingClientRect();
    const y = Math.max(panelRect.top, headerRect.bottom);
    window.electronAPI?.setChatgptPanel?.({ visible: true, bounds: {
      x: Math.round(panelRect.left), y: Math.round(y),
      width: Math.round(panelRect.width), height: Math.max(0, Math.round(panelRect.bottom - y)),
    } });
  }

  function setChatgptMode(enabled) {
    state.chatgptMode = Boolean(enabled);
    const items = chatPanelElements();
    if (items) {
      for (const element of [items.newChat, items.memory]) {
        if (!element) continue;
        if (state.chatgptMode) {
          if (!element.hasAttribute('data-xyq-chat-original-display')) element.setAttribute('data-xyq-chat-original-display', element.style.display || '');
          element.style.display = 'none';
        } else if (element.hasAttribute('data-xyq-chat-original-display')) {
          element.style.display = element.getAttribute('data-xyq-chat-original-display');
          element.removeAttribute('data-xyq-chat-original-display');
        }
      }
    }
    state.chatgptControls?.querySelectorAll('[data-chatgpt-mode]').forEach(button => button.classList.toggle('is-active', button.dataset.chatgptMode === (state.chatgptMode ? 'chatgpt' : 'xiaoyunque')));
    requestAnimationFrame(updateChatgptBounds);
  }

  function installChatgptToggle() {
    const items = chatPanelElements();
    if (!items) return;
    if (!state.chatgptControls?.isConnected) {
      const controls = document.createElement('div');
      controls.className = 'xyq-chatgpt-mode-toggle';
      controls.innerHTML = '<button type="button" data-chatgpt-mode="xiaoyunque">小云雀</button><button type="button" data-chatgpt-mode="chatgpt">ChatGPT</button><button type="button" class="xyq-chatgpt-open-browser">在浏览器中打开</button>';
      controls.addEventListener('click', event => {
        const target = event.target instanceof Element ? event.target : null;
        const mode = target?.closest('[data-chatgpt-mode]')?.dataset.chatgptMode;
        if (mode) setChatgptMode(mode === 'chatgpt');
        if (target?.closest('.xyq-chatgpt-open-browser')) window.electronAPI?.openChatgptInBrowser?.();
      });
      items.header.append(controls);
      state.chatgptControls = controls;
    }
    updateChatgptBounds();
  }

  let authEventListenersReady = false;
  function installPixverseAuthListeners() {
    if (authEventListenersReady) return;
    authEventListenersReady = true;
    window.electronAPI?.onPixverseAuthOutput?.(data => {
      const output = state.authOutputContainer;
      const line = String(data?.text || '');
      if (!line) return;
      if (output) appendAuthOutput(output, line);
      state.authRunning = true;
      const cancel = document.querySelector('#xyq-pv-settings-root [data-pv-auth-cancel]');
      if (cancel) cancel.hidden = false;
    });
    window.electronAPI?.onPixverseAuthFinished?.(async result => {
      state.authRunning = false;
      state.accountInfo = result?.account || null;
      state.accountCheckedAt = new Date();
      await refreshBalance();
      renderSettingsContent();
    });
    window.electronAPI?.onChatgptLoadError?.(data => {
      const controls = state.chatgptControls;
      if (controls) controls.dataset.loadError = String(data?.description || '加载失败');
    });
  }

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const pin = target.closest('.xyq-pv-result-pin');
    if (pin) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      pinResult(pin.dataset.nodeId);
      return;
    }
    const submit = target.closest('button[data-action="video-generate-submit"],button[data-action="image-generate-submit"],button.xyq-canvas-generation-create-button');
    if (submit) {
      const panel = submit.closest(PANEL_SELECTOR);
      if (!panel || submitButtonFor(panel) !== submit) return;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      if (!submit.disabled) submitGeneration(panel, submit);
      return;
    }
    if (!target.closest('#xyq-pixverse-popover-root')) closePopover();
  }, true);

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closePopover();
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      const panel = event.target instanceof Element ? event.target.closest(PANEL_SELECTOR) : null;
      if (!panel) return;
      const submit = submitButtonFor(panel);
      if (!submit || submit.disabled) return;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      submitGeneration(panel, submit);
    }
  }, true);
  document.addEventListener('scroll', () => { closePopover(); renderAllNodes(); }, true);
  window.addEventListener('resize', () => { closePopover(); queueScan(); renderAllNodes(); });
  // The canvas is a large React tree. The former document-wide child-list
  // observer also watched the controls injected by this script; each scan
  // could then schedule another scan and keep the renderer busy indefinitely.
  // Watch only the app root and ignore mutations that consist solely of our
  // own overlays/controls. React's own node/panel updates still trigger a scan.
  const injectedUiSelector = [
    '.xyq-pixverse-inline-controls',
    '#xyq-pixverse-result-root',
    '#xyq-pv-settings-root',
    '[data-xyq-pixverse-native-settings]',
    '[data-xyq-pixverse-settings-entry]',
    '[data-xyq-pixverse-user-menu-entry]',
    '.xyq-chatgpt-mode-toggle',
  ].join(',');
  function isInjectedUiNode(node) {
    if (!(node instanceof Element)) return false;
    return node.matches(injectedUiSelector) || Boolean(node.closest(injectedUiSelector));
  }
  const observer = new MutationObserver(records => {
    const appChanged = records.some(record => {
      const target = record.target instanceof Element ? record.target : record.target.parentElement;
      if (target && isInjectedUiNode(target)) return false;
      const changedNodes = [...record.addedNodes, ...record.removedNodes];
      return changedNodes.length === 0 || changedNodes.some(node => !isInjectedUiNode(node));
    });
    if (!appChanged) return;
    applyBalanceDisplay();
    queueScan();
  });
  observer.observe(document.getElementById('root') || document.documentElement, { childList: true, subtree: true });
  observeNativeSettingsPortals();
  let lastSelection = selectionSnapshot();
  const selectionObserver = new MutationObserver(records => {
    const selectionChanged = records.some(record => {
      const target = record.target instanceof Element ? record.target : record.target.parentElement;
      return Boolean(target?.matches('.react-flow__node[data-id],' + PANEL_SELECTOR));
    });
    if (!selectionChanged) return;
    const currentSelection = selectionSnapshot();
    if (currentSelection === lastSelection) return;
    lastSelection = currentSelection;
    queueScan();
  });
  selectionObserver.observe(document.getElementById('root') || document.documentElement, {
    attributes: true,
    attributeFilter: ['class', 'aria-selected', 'data-xyq-selected-video-footer-panel', 'data-xyq-selected-image-footer-panel', 'data-node-id'],
    subtree: true,
  });
  document.addEventListener('pointerup', refreshAfterNodeSelection, true);
  document.addEventListener('click', refreshAfterNodeSelection, true);
  document.addEventListener('click', openPromptFromNodeTitle, true);
  document.addEventListener('pointerdown', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest('.react-flow__node[data-id]')) rememberPromptNode(target);
  }, true);
  updatePlaceholder();
  queueScan();
  Promise.all([loadCapabilities(), refreshBalance()]);
})();
