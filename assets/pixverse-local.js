(() => {
  'use strict';

  const SETTINGS_KEY = 'xyq_pixverse_settings_v1';
  const RESULTS_KEY = 'xyq_pixverse_results_v1';
  const PANEL_SELECTOR = '[data-xyq-selected-node-footer-panel]';
  const states = {
    capabilities: null,
    capabilityError: '',
    settings: readStore(SETTINGS_KEY),
    results: readStore(RESULTS_KEY),
    nodeStatus: new Map(),
    references: new Map(),
    busyNodes: new Set(),
    panelWidgets: new Map(),
    portalRoot: null,
    scanning: false,
  };

  function readStore(key) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || '{}');
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function writeStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (error) { console.warn('PixVerse 本地信息保存失败。', error); }
  }

  function currentNodeId(panel) {
    const panelNode = panel?.closest('.react-flow__node[data-id]');
    if (panelNode?.dataset.id) return panelNode.dataset.id;
    const nodes = [...document.querySelectorAll('.react-flow__node[data-id]')];
    const selected = nodes.find(node => node.classList.contains('selected') || node.getAttribute('aria-selected') === 'true');
    if (selected?.dataset.id) return selected.dataset.id;
    const raised = nodes.filter(node => {
      const z = Number.parseInt(node.style.zIndex || getComputedStyle(node).zIndex, 10);
      return z >= 10;
    });
    return raised.length === 1 ? raised[0].dataset.id : null;
  }

  function panelType(panel) {
    if (panel?.hasAttribute('data-xyq-selected-video-footer-panel') || panel?.querySelector('[data-action="video-generate-submit"]')) return 'video';
    if (panel?.hasAttribute('data-xyq-selected-image-footer-panel') || panel?.querySelector('[data-action="image-generate-submit"]')) return 'image';
    return null;
  }

  function activePanelForNode(nodeId) {
    const panels = [...document.querySelectorAll(PANEL_SELECTOR)];
    return panels.find(panel => currentNodeId(panel) === nodeId) || null;
  }

  function getCapability(type) {
    return states.capabilities?.[type] || null;
  }

  function getSettings(nodeId, type) {
    const capability = getCapability(type);
    const saved = states.settings[nodeId] || {};
    const available = Object.entries(capability?.models || {}).filter(([, model]) => !(type === 'image' && model.display_name === 'Seedream 4.0'));
    const firstAvailable = available[0]?.[0] || '';
    const defaultCandidate = capability?.default_model || '';
    const defaultModel = available.some(([id]) => id === defaultCandidate) ? defaultCandidate : firstAvailable;
    const savedIsAvailable = capability?.models?.[saved.model] && !(type === 'image' && capability.models[saved.model].display_name === 'Seedream 4.0');
    const modelId = savedIsAvailable ? saved.model : defaultModel;
    const model = capability?.models?.[modelId];
    const params = model?.parameters || {};
    const defaultMode = type === 'video' ? 'text_to_video' : 'text_to_image';
    const mode = saved.mode || defaultMode;
    const qualityValues = Array.isArray(params.quality?.enum) ? params.quality.enum : [];
    const ratioValues = Array.isArray(params.aspect_ratio?.enum) ? params.aspect_ratio.enum : [];
    const durationValues = Array.isArray(params.duration?.enum) ? params.duration.enum : [];
    const valueOrDefault = (requested, param, values) => values.includes(requested) ? requested : (param?.default ?? values[0] ?? '');
    return {
      model: modelId,
      mode,
      quality: valueOrDefault(saved.quality, params.quality, qualityValues),
      aspectRatio: valueOrDefault(saved.aspectRatio, params.aspect_ratio, ratioValues),
      duration: valueOrDefault(saved.duration, params.duration, durationValues),
    };
  }

  function persistSettings(nodeId, settings) {
    states.settings[nodeId] = settings;
    writeStore(SETTINGS_KEY, states.settings);
  }

  function saveResults() { writeStore(RESULTS_KEY, states.results); }

  function ensurePortalRoot() {
    if (states.portalRoot?.isConnected) return states.portalRoot;
    let root = document.getElementById('xyq-pixverse-portal-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'xyq-pixverse-portal-root';
      document.body.append(root);
    }
    states.portalRoot = root;
    return root;
  }

  function ensurePanelWidget(panel, nodeId) {
    const old = states.panelWidgets.get(nodeId);
    if (old?.panel === panel && old.element.isConnected) return old;
    old?.element.remove();
    const element = document.createElement('div');
    element.className = 'xyq-pixverse-panel-widget';
    element.dataset.nodeId = nodeId;
    const controlsSlot = document.createElement('div');
    controlsSlot.className = 'xyq-pixverse-controls-slot';
    const status = document.createElement('div');
    status.className = 'xyq-pixverse-panel-status';
    status.hidden = true;
    const cost = document.createElement('div');
    cost.className = 'xyq-pixverse-cost-overlay';
    cost.textContent = '—';
    cost.title = 'PixVerse CLI 未提供生成前积分预估';
    element.append(controlsSlot, status, cost);
    ensurePortalRoot().append(element);
    const widget = { panel, nodeId, element, controlsSlot, status, cost };
    states.panelWidgets.set(nodeId, widget);
    return widget;
  }

  function positionPanelWidget(widget) {
    const { panel, controlsSlot, status, cost } = widget;
    const panelStyle = panel?.isConnected ? getComputedStyle(panel) : null;
    if (!panelStyle || panelStyle.display === 'none' || panelStyle.visibility === 'hidden') {
      widget.element.style.display = 'none';
      return;
    }
    const toolbar = panel.querySelector('.xyq-canvas-generation-toolbar');
    const anchor = toolbar?.parentElement || panel;
    const bounds = anchor.getBoundingClientRect();
    const toolbarBounds = toolbar?.getBoundingClientRect() || panel.getBoundingClientRect();
    if (!bounds.width || !bounds.height) {
      widget.element.style.display = 'none';
      return;
    }
    widget.element.style.display = 'block';
    const controls = controlsSlot.querySelector('.xyq-pixverse-controls');
    if (controls) {
      const height = controls.getBoundingClientRect().height;
      controls.style.left = `${Math.max(0, bounds.left)}px`;
      controls.style.width = `${bounds.width}px`;
      controls.style.top = `${Math.max(0, toolbarBounds.top - height - 3)}px`;
    }
    status.style.left = `${Math.max(0, bounds.left)}px`;
    status.style.width = `${bounds.width}px`;
    status.style.top = `${Math.max(0, toolbarBounds.bottom + 2)}px`;
    const credit = panel.querySelector('.xyq-generation-credit-cost');
    if (credit) {
      credit.classList.add('xyq-pixverse-credit-hidden');
      cost.style.display = 'flex';
      const rect = credit.getBoundingClientRect();
      cost.style.left = `${Math.max(0, rect.left)}px`;
      cost.style.top = `${Math.max(0, rect.top)}px`;
      cost.style.width = `${Math.max(rect.width, 26)}px`;
      cost.style.height = `${Math.max(rect.height, 18)}px`;
    } else {
      cost.style.display = 'none';
    }
  }

  function positionAllWidgets() {
    for (const widget of states.panelWidgets.values()) positionPanelWidget(widget);
  }

  function modelList(type) {
    const capability = getCapability(type);
    if (!capability?.models) return [];
    return Object.entries(capability.models).map(([id, model]) => ({
      id,
      label: model.display_name || id,
    })).filter(option => !(type === 'image' && option.label === 'Seedream 4.0'));
  }

  function isVideoModeSupported(mode) {
    return Boolean(getCapability('video')?.variants?.[mode]);
  }

  function requiresImage(type, modelId) {
    const capability = getCapability(type);
    return (capability?.rules || []).some(rule => {
      const whenModel = rule.when?.model;
      const match = whenModel === modelId || whenModel?.in?.includes(modelId);
      return match && rule.parameters?.image?.required === true;
    });
  }

  function modeOptions(type, modelId) {
    if (type === 'video') {
      const options = [];
      if (isVideoModeSupported('text_to_video')) options.push(['text_to_video', '文生视频', false]);
      if (isVideoModeSupported('image_to_video')) options.push(['image_to_video', '图生视频', false]);
      options.push(['transition', '首尾帧（CLI 暂不支持）', true]);
      options.push(['video_reference', '参考视频复刻（CLI 暂不支持）', true]);
      return options;
    }
    const capability = getCapability('image');
    const model = capability?.models?.[modelId];
    const canImageToImage = Boolean((capability?.parameters?.image || capability?.parameters?.images) && Number(model?.parameters?.images?.max_count || 0) > 0);
    const options = [['text_to_image', '文生图', false]];
    if (canImageToImage) options.push(['image_to_image', '图生图', false]);
    options.push(['inpaint', '局部重绘（CLI 暂不支持）', true]);
    return options;
  }

  function createSelect(label, key, options, value) {
    const select = document.createElement('select');
    select.className = `xyq-pixverse-select xyq-pixverse-${key}`;
    select.setAttribute('aria-label', label);
    select.dataset.setting = key;
    for (const option of options) {
      const [optionValue, optionLabel, disabled] = Array.isArray(option) ? option : [String(option), String(option), false];
      const item = document.createElement('option');
      item.value = String(optionValue);
      item.textContent = String(optionLabel);
      item.disabled = Boolean(disabled);
      select.append(item);
    }
    if (value != null) select.value = String(value);
    return select;
  }

  function parameterValues(model, name) {
    const param = model?.parameters?.[name];
    return param && param.supported !== false && Array.isArray(param.enum) ? param.enum : [];
  }

  function setSelectRow(container, label, key, values, value) {
    if (!values.length) return;
    const select = createSelect(label, key, values.map(item => [String(item), String(item), false]), value);
    const field = document.createElement('label');
    field.className = 'xyq-pixverse-field';
    const caption = document.createElement('span');
    caption.textContent = label;
    field.append(caption, select);
    container.append(field);
  }

  function showCost(panel, nodeId, value = null) {
    if (!panel || !nodeId) return;
    const widget = ensurePanelWidget(panel, nodeId);
    let display = value == null ? '—' : String(value);
    let title = value == null ? 'PixVerse CLI 未提供生成前积分预估' : 'PixVerse CLI 返回的实际消耗积分';
    if (widget.cost.textContent !== display) widget.cost.textContent = display;
    if (widget.cost.title !== title) widget.cost.title = title;
    positionPanelWidget(widget);
  }

  function updatePanelStatus(panel, message, kind = 'info') {
    if (!panel) return;
    const nodeId = currentNodeId(panel);
    if (!nodeId) return;
    const widget = ensurePanelWidget(panel, nodeId);
    const status = widget.status;
    status.hidden = !message;
    if (!message) {
      if (status.textContent) status.textContent = '';
      positionPanelWidget(widget);
      return;
    }
    status.dataset.kind = kind;
    if (status.textContent !== message) status.textContent = message;
    if (status.title !== message) status.title = message;
    positionPanelWidget(widget);
  }

  function buildControls(panel, type, nodeId) {
    const widget = ensurePanelWidget(panel, nodeId);
    panel.querySelectorAll('button[data-action*="model"]').forEach(button => button.classList.add('xyq-pixverse-native-model-hidden'));
    const nativeImageSize = panel.querySelector('button[data-action="open-image-size-settings"]');
    if (nativeImageSize) nativeImageSize.classList.add('xyq-pixverse-native-model-hidden');
    const capability = getCapability(type);
    if (!capability) {
      updatePanelStatus(panel, states.capabilityError || '正在读取 PixVerse CLI 模型能力…', states.capabilityError ? 'error' : 'info');
      return;
    }
    const modelOptions = modelList(type);
    if (!modelOptions.length) {
      updatePanelStatus(panel, 'PixVerse CLI 没有返回当前节点类型的模型。', 'error');
      return;
    }

    const previous = widget.controlsSlot.querySelector('.xyq-pixverse-controls');
    const settings = getSettings(nodeId, type);
    if (type === 'video' && requiresImage(type, settings.model) && settings.mode !== 'image_to_video') settings.mode = 'image_to_video';
    const model = capability.models[settings.model];
    const signature = `${type}:${nodeId}:${settings.model}:${settings.mode}:${capability.fetchedAt || ''}`;
    if (previous && previous.dataset.signature === signature) {
      showCost(panel, nodeId);
      positionPanelWidget(widget);
      return;
    }
    previous?.remove();

    const controls = document.createElement('div');
    controls.className = 'xyq-pixverse-controls';
    controls.dataset.signature = signature;
    controls.dataset.nodeId = nodeId;
    controls.dataset.nodeType = type;

    const modelSelect = createSelect('PixVerse 模型', 'model', modelOptions.map(option => [option.id, option.label, false]), settings.model);
    const modeChoices = modeOptions(type, settings.model);
    const allowedMode = modeChoices.some(option => option[0] === settings.mode && !option[2]);
    if (!allowedMode && settings.mode !== 'transition' && settings.mode !== 'inpaint') {
      settings.mode = requiresImage(type, settings.model) && type === 'video'
        ? 'image_to_video'
        : (type === 'video' ? 'text_to_video' : 'text_to_image');
    }
    const modeSelect = createSelect('生成方式', 'mode', modeChoices, settings.mode);

    const row = document.createElement('div');
    row.className = 'xyq-pixverse-control-row';
    const modelField = document.createElement('label');
    modelField.className = 'xyq-pixverse-field xyq-pixverse-model-field';
    const modelCaption = document.createElement('span');
    modelCaption.textContent = 'PixVerse';
    modelField.append(modelCaption, modelSelect);
    const modeField = document.createElement('label');
    modeField.className = 'xyq-pixverse-field';
    const modeCaption = document.createElement('span');
    modeCaption.textContent = '方式';
    modeField.append(modeCaption, modeSelect);
    row.append(modelField, modeField);

    const paramRow = document.createElement('div');
    paramRow.className = 'xyq-pixverse-control-row xyq-pixverse-param-row';
    setSelectRow(paramRow, '画幅', 'aspectRatio', parameterValues(model, 'aspect_ratio'), settings.aspectRatio);
    setSelectRow(paramRow, '分辨率', 'quality', parameterValues(model, 'quality'), settings.quality);
    if (type === 'video') setSelectRow(paramRow, '时长（秒）', 'duration', parameterValues(model, 'duration'), settings.duration);
    controls.append(row);
    if (paramRow.children.length) controls.append(paramRow);

    controls.addEventListener('change', event => {
      const select = event.target.closest('select[data-setting]');
      if (!select) return;
      const key = select.dataset.setting;
      const updated = { ...getSettings(nodeId, type), [key]: select.value };
      if (key === 'model') {
        updated.mode = type === 'video' && requiresImage(type, select.value) ? 'image_to_video' : (type === 'video' ? 'text_to_video' : 'text_to_image');
        updated.quality = '';
        updated.aspectRatio = '';
        updated.duration = '';
      }
      persistSettings(nodeId, updated);
      updatePanelStatus(panel, '', 'info');
      showCost(panel, nodeId);
      if (key === 'model' || key === 'mode') buildControls(panel, type, nodeId);
    });

    widget.controlsSlot.replaceChildren(controls);
    showCost(panel, nodeId);
    updatePanelStatus(panel, '', 'info');

  }

  async function loadCapabilities(refresh = false) {
    try {
      const response = await fetch(`/__pixverse/capabilities${refresh ? '?refresh=1' : ''}`, { cache: 'no-store' });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
      states.capabilities = body;
      states.capabilityError = '';
      scheduleScan();
      return body;
    } catch (error) {
      states.capabilityError = `读取 PixVerse CLI 模型失败：${error.message || '本地服务不可用'}`;
      scheduleScan();
      throw error;
    }
  }

  function getPrompt(panel) {
    const editor = panel.querySelector('.xyq-canvas-rich-prompt-editor,[contenteditable="true"]');
    return String(editor?.innerText || editor?.textContent || '').trim();
  }

  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result || '');
        resolve({ name: file.name, mimeType: file.type || 'image/png', data: dataUrl });
      };
      reader.onerror = () => reject(new Error(`读取参考图失败：${file.name}`));
      reader.readAsDataURL(file);
    });
  }

  function showNodeStatus(nodeId, status, message) {
    if (!nodeId) return;
    states.nodeStatus.set(nodeId, { status, message });
    renderNode(nodeId);
  }

  function nodeRoot(nodeId) {
    return [...document.querySelectorAll('.react-flow__node[data-id]')].find(node => node.dataset.id === nodeId) || null;
  }

  function mediaHost(root) {
    return root?.querySelector('.xyq-media-node-card') || root;
  }

  function renderNode(nodeId) {
    const root = nodeRoot(nodeId);
    const currentResult = states.results[nodeId];
    const currentStatus = states.nodeStatus.get(nodeId);
    const portalRoot = ensurePortalRoot();
    let overlay = [...portalRoot.querySelectorAll('.xyq-pixverse-result-overlay')].find(item => item.dataset.nodeId === nodeId) || null;
    if (!currentResult && !currentStatus) {
      overlay?.remove();
      return;
    }
    if (!root) {
      if (overlay) overlay.style.display = 'none';
      return;
    }
    const host = mediaHost(root);
    if (!host) return;
    const bounds = host.getBoundingClientRect();
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'xyq-pixverse-result-overlay';
      overlay.dataset.nodeId = nodeId;
      portalRoot.append(overlay);
    }
    overlay.style.display = bounds.width && bounds.height ? 'flex' : 'none';
    overlay.style.left = `${Math.max(0, bounds.left)}px`;
    overlay.style.top = `${Math.max(0, bounds.top)}px`;
    overlay.style.width = `${Math.max(0, bounds.width)}px`;
    overlay.style.height = `${Math.max(0, bounds.height)}px`;

    const source = currentResult?.isPinned && currentResult.localUrl ? currentResult.localUrl : currentResult?.playUrl;
    const signature = `${currentResult?.assetId || ''}:${source || ''}:${currentStatus?.status || ''}:${currentStatus?.message || ''}`;
    if (overlay.dataset.signature === signature) return;
    overlay.dataset.signature = signature;
    overlay.replaceChildren();

    const media = document.createElement('div');
    media.className = 'xyq-pixverse-result-media';
    if (currentResult && source) {
      let element;
      if (currentResult.type === 'video') {
        element = document.createElement('video');
        element.controls = true;
        element.playsInline = true;
        element.preload = 'metadata';
      } else {
        element = document.createElement('img');
        element.alt = 'PixVerse 生成结果';
      }
      element.src = source;
      element.addEventListener('error', () => {
        const error = document.createElement('div');
        error.className = 'xyq-pixverse-expired-link';
        error.textContent = currentResult.isPinned
          ? '本地文件暂时无法读取'
          : 'PixVerse 播放链接可能已过期；asset ID 仍可用于固定到本地。';
        media.replaceChildren(error);
      }, { once: true });
      media.append(element);
    }

    const badge = document.createElement('div');
    badge.className = `xyq-pixverse-node-badge${currentStatus?.status === 'error' ? ' is-error' : ''}${currentStatus?.status === 'busy' ? ' is-busy' : ''}`;
    badge.textContent = currentStatus?.message || (currentResult?.costCredits == null ? 'PixVerse 结果；实际积分未返回' : `实际消耗 ${currentResult.costCredits} 积分`);
    badge.title = badge.textContent;
    overlay.append(media, badge);

    if (currentResult && currentResult.assetId) {
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = 'xyq-pixverse-pin';
      pin.dataset.nodeId = nodeId;
      const pinBusy = states.busyNodes.has(`pin:${nodeId}`);
      pin.textContent = pinBusy ? '固定中…' : (currentResult.isPinned ? '已固定到本地' : '固定到本地');
      pin.disabled = Boolean(currentResult.isPinned || pinBusy);
      pin.title = currentResult.isPinned ? '本地 results/ 文件，断网也可访问' : '通过 PixVerse CLI 下载此 asset 到本地 results/';
      overlay.append(pin);
    }
  }

  function renderAllNodes() {
    const ids = new Set([...Object.keys(states.results), ...states.nodeStatus.keys()]);
    ids.forEach(renderNode);
    positionAllWidgets();
  }

  async function submitGeneration(panel, button) {
    const type = panelType(panel);
    const nodeId = currentNodeId(panel);
    if (!type || !nodeId) {
      updatePanelStatus(panel, '无法识别当前画布节点，请先选中图片或视频节点。', 'error');
      return;
    }
    if (states.busyNodes.has(nodeId)) return;
    if (!states.capabilities) {
      try { await loadCapabilities(true); }
      catch (error) { updatePanelStatus(panel, states.capabilityError, 'error'); return; }
    }
    const settings = getSettings(nodeId, type);
    const mode = settings.mode;
    if (mode === 'transition' || mode === 'inpaint') {
      updatePanelStatus(panel, mode === 'transition'
        ? '当前 PixVerse CLI 能力没有首尾帧 transition 模式，暂不支持。'
        : '当前 PixVerse CLI 能力没有局部重绘模式，暂不支持。', 'error');
      return;
    }
    if (type === 'video' && !isVideoModeSupported(mode)) {
      updatePanelStatus(panel, '当前 PixVerse CLI 能力未声明所选视频模式。', 'error');
      return;
    }
    const prompt = getPrompt(panel);
    if (!prompt) {
      updatePanelStatus(panel, '请先填写提示词。', 'error');
      return;
    }
    const selectedFiles = states.references.get(nodeId) || [];
    const needsImage = mode === 'image_to_video' || mode === 'image_to_image';
    if (needsImage && !selectedFiles.length) {
      updatePanelStatus(panel, '当前模式需要参考图，请先用面板里的上传按钮添加图片。', 'error');
      return;
    }
    if (!needsImage && selectedFiles.length) {
      updatePanelStatus(panel, '已选择参考图；请把生成方式切换为图生视频或图生图。', 'error');
      return;
    }

    let encodedReferences = [];
    try {
      encodedReferences = needsImage ? await Promise.all(selectedFiles.map(fileToBase64)) : [];
    } catch (error) {
      updatePanelStatus(panel, error.message || '读取参考图失败。', 'error');
      return;
    }
    const body = {
      type,
      mode,
      model: settings.model,
      prompt,
      quality: settings.quality || undefined,
      aspectRatio: settings.aspectRatio || undefined,
      duration: settings.duration || undefined,
      references: encodedReferences,
    };

    states.busyNodes.add(nodeId);
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    button.title = '正在等待 PixVerse CLI 返回结果';
    showCost(panel, nodeId, null);
    updatePanelStatus(panel, '生成中：正在等待 PixVerse CLI 返回结果…', 'busy');
    showNodeStatus(nodeId, 'busy', '生成中');

    try {
      const response = await fetch('/__pixverse/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const result = await response.json();
      if (!response.ok) {
        if (result.assetId && result.playUrl) {
          states.results[nodeId] = {
            type,
            model: result.model || settings.model,
            playUrl: result.playUrl,
            assetId: result.assetId,
            costCredits: result.costCredits ?? null,
            isPinned: false,
            generatedAt: new Date().toISOString(),
          };
          saveResults();
        }
        throw new Error(result.error || `本地服务返回 ${response.status}`);
      }
      if (!result.playUrl || !result.assetId) throw new Error('PixVerse CLI 没有同时返回可播放 URL 和 asset ID。');
      states.results[nodeId] = {
        type,
        model: result.model || settings.model,
        playUrl: result.playUrl,
        assetId: result.assetId,
        costCredits: result.costCredits ?? null,
        isPinned: false,
        generatedAt: new Date().toISOString(),
      };
      saveResults();
      states.nodeStatus.delete(nodeId);
      renderNode(nodeId);
      showCost(panel, nodeId, result.costCredits ?? null);
      updatePanelStatus(panel, result.costCredits == null ? '已完成；PixVerse CLI 未返回实际积分。' : `已完成；实际消耗 ${result.costCredits} 积分。`, 'success');
    } catch (error) {
      const message = String(error?.message || 'PixVerse 生成失败。');
      showNodeStatus(nodeId, 'error', `生成失败：${message}`);
      updatePanelStatus(panel, `生成失败：${message}`, 'error');
    } finally {
      states.busyNodes.delete(nodeId);
      button.disabled = false;
      button.removeAttribute('aria-busy');
      button.title = '使用 PixVerse CLI 生成';
      scheduleScan();
    }
  }

  async function pinResult(button) {
    const nodeId = button.dataset.nodeId;
    const current = states.results[nodeId];
    if (!current?.assetId || current.isPinned || states.busyNodes.has(`pin:${nodeId}`)) return;
    states.busyNodes.add(`pin:${nodeId}`);
    button.disabled = true;
    button.textContent = '固定中…';
    showNodeStatus(nodeId, 'busy', '正在下载到本地…');
    const panel = activePanelForNode(nodeId);
    try {
      const response = await fetch('/__pixverse/pin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assetId: current.assetId, type: current.type }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || `本地服务返回 ${response.status}`);
      current.localUrl = result.localUrl;
      current.localFileName = result.fileName;
      current.isPinned = true;
      saveResults();
      states.nodeStatus.delete(nodeId);
      renderNode(nodeId);
      updatePanelStatus(panel, '已固定到本地 results/，断网后仍可访问。', 'success');
    } catch (error) {
      showNodeStatus(nodeId, 'error', `固定失败：${error.message || '下载失败'}`);
      updatePanelStatus(panel, `固定到本地失败：${error.message || '下载失败'}`, 'error');
    } finally {
      states.busyNodes.delete(`pin:${nodeId}`);
      renderNode(nodeId);
    }
  }

  function storeSelectedReferences(input, panel) {
    const nodeId = currentNodeId(panel);
    if (!nodeId) return;
    const files = [...(input.files || [])].filter(file => file.type.startsWith('image/'));
    states.references.set(nodeId, files);
    const type = panelType(panel);
    const settings = getSettings(nodeId, type);
    if (files.length && type === 'video' && settings.mode !== 'image_to_video') {
      settings.mode = 'image_to_video';
      persistSettings(nodeId, settings);
      buildControls(panel, type, nodeId);
    } else if (files.length && type === 'image' && settings.mode !== 'image_to_image') {
      settings.mode = 'image_to_image';
      persistSettings(nodeId, settings);
      buildControls(panel, type, nodeId);
    }
    updatePanelStatus(panel, files.length ? `已选 ${files.length} 张参考图。` : '', 'info');
  }

  function getNodeAndPanel(target) {
    const panel = target.closest(PANEL_SELECTOR) || null;
    const node = target.closest('.react-flow__node[data-id]') || null;
    return { panel, node, nodeId: panel ? currentNodeId(panel) : node?.dataset.id || null };
  }

  function handleQuickSkill(target, event) {
    const skill = target.textContent.replace(/\s+/g, '').trim();
    const { panel, node, nodeId } = getNodeAndPanel(target);
    const type = panel ? panelType(panel) : (node?.classList.contains('react-flow__node-biz/video') ? 'video' : 'image');
    if (!nodeId || !type) return;
    const settings = getSettings(nodeId, type);
    if (skill.includes('首尾帧')) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      const message = '当前 PixVerse CLI 能力没有 transition / 首尾帧模式，暂不支持。';
      if (panel) updatePanelStatus(panel, message, 'error');
      else showNodeStatus(nodeId, 'error', message);
      return;
    }
    if (skill.includes('参考视频') || skill.includes('视频复刻')) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      const message = '当前 PixVerse CLI capabilities 没有视频参考 / 视频复刻模式，暂不支持。';
      if (panel) updatePanelStatus(panel, message, 'error');
      else showNodeStatus(nodeId, 'error', message);
      return;
    }
    if (skill.includes('局部重绘')) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      settings.mode = 'inpaint';
      persistSettings(nodeId, settings);
      if (panel) buildControls(panel, type, nodeId);
      const message = '当前 PixVerse CLI 能力没有局部重绘模式，暂不支持。';
      if (panel) updatePanelStatus(panel, message, 'error');
      else showNodeStatus(nodeId, 'error', message);
      return;
    }
    if (type === 'video' && skill.includes('图生视频')) settings.mode = 'image_to_video';
    else if (type === 'video' && skill.includes('文生视频')) settings.mode = 'text_to_video';
    else if (type === 'image' && skill.includes('图生图')) settings.mode = 'image_to_image';
    else if (type === 'image' && skill.includes('文生图')) settings.mode = 'text_to_image';
    else return;
    persistSettings(nodeId, settings);
    if (panel) buildControls(panel, type, nodeId);
  }

  function onDocumentClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const pin = target.closest('.xyq-pixverse-pin');
    if (pin) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      pinResult(pin);
      return;
    }
    const quickSkill = target.closest('[data-action="empty-node-quick-skill"]');
    if (quickSkill) {
      handleQuickSkill(quickSkill, event);
      return;
    }
    const submit = target.closest('button[data-action="video-generate-submit"],button[data-action="image-generate-submit"]');
    if (!submit) return;
    const panel = submit.closest(PANEL_SELECTOR);
    if (!panel) return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    submitGeneration(panel, submit);
  }

  function onFileChange(event) {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || input.type !== 'file') return;
    const panel = input.closest(PANEL_SELECTOR);
    if (panel) storeSelectedReferences(input, panel);
  }

  function scan() {
    states.scanning = false;
    for (const [nodeId, widget] of states.panelWidgets) {
      if (!widget.panel.isConnected) {
        widget.element.remove();
        states.panelWidgets.delete(nodeId);
      }
    }
    for (const panel of document.querySelectorAll(PANEL_SELECTOR)) {
      const type = panelType(panel);
      const nodeId = currentNodeId(panel);
      if (type && nodeId) buildControls(panel, type, nodeId);
    }
    renderAllNodes();
  }

  function scheduleScan() {
    if (states.scanning) return;
    states.scanning = true;
    requestAnimationFrame(scan);
  }

  document.addEventListener('click', onDocumentClick, true);
  document.addEventListener('change', onFileChange, true);
  document.addEventListener('pointermove', scheduleScan, true);
  document.addEventListener('wheel', scheduleScan, { capture: true, passive: true });
  document.addEventListener('scroll', scheduleScan, true);
  window.addEventListener('resize', scheduleScan);
  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest('#xyq-boot-reset')) {
      setTimeout(() => {
        try { localStorage.removeItem(SETTINGS_KEY); localStorage.removeItem(RESULTS_KEY); }
        catch { /* The app's reset flow continues even if storage is unavailable. */ }
      }, 0);
    }
  }, true);

  const observer = new MutationObserver(scheduleScan);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('storage', event => {
    if (event.key === RESULTS_KEY) {
      states.results = readStore(RESULTS_KEY);
      scheduleScan();
    }
  });

  loadCapabilities().catch(() => {});
  scheduleScan();
})();
