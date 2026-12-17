/* EdgeTunnel Stage UI extension: FinalMask profiles + generated-name preview.
 * This file only extends the Admin UI and config JSON. Worker-side generation requires
 * a backend that explicitly supports FinalMaskConfig / CipherSuites / group naming.
 */
(function () {
  'use strict';
  const STAGE_FINALMASK_OPERATORS = ['irancell', 'hamrah-aval', 'rightel', 'other', 'custom'];
  const STAGE_FINALMASK_SELECTABLE_OPERATORS = ['irancell', 'rightel', 'other'];
  const STAGE_FINALMASK_DEFAULT_CIPHERS = 'TLS_AES_256_GCM_SHA384:TLS_CHACHA20_POLY1305_SHA256:TLS_AES_128_GCM_SHA256:TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384:TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384:TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256:TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256:TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256:TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256:TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA:TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA:TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256:TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256';
  let stageFinalMaskDraftProfiles = {};
  let stageFinalMaskBaseOperator = 'irancell';
  let stageFinalMaskCurrentOperator = 'irancell';

  function stageDefaultFinalMaskJSON() {
    return JSON.stringify({tcp:[
      {type:'fragment',settings:{packets:'tlshello',lengths:['0','104','1'],delays:['0'],maxSplit:'0'}},
      {type:'fragment',settings:{packets:'1-1',lengths:['114','1'],delays:['1'],maxSplit:'11'}}
    ]}, null, 2);
  }
  function stageNormalizeFinalMaskJSON(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    try { return JSON.stringify(JSON.parse(value)); } catch (_) { return value.trim(); }
  }
  function stageCaptureFinalMaskDraft() {
    if (stageFinalMaskCurrentOperator !== 'custom') return;
    stageFinalMaskDraftProfiles.custom = {
      CipherSuites: document.getElementById('finalMaskCipherSuites')?.value.trim() || '',
      FinalMask: document.getElementById('finalMaskJSON')?.value.trim() || ''
    };
  }
  function stageRenderFinalMask() {
    const cfg = currentConfig?.FinalMaskConfig || {};
    const saved = cfg.Profiles && typeof cfg.Profiles === 'object' ? cfg.Profiles : {};
    const defaultJSON = stageDefaultFinalMaskJSON();
    const custom = saved.custom && typeof saved.custom === 'object' ? saved.custom : {};
    const customCS = typeof custom.CipherSuites === 'string' ? custom.CipherSuites.trim() : '';
    let customFM = typeof custom.FinalMask === 'string' ? custom.FinalMask : (custom.FinalMask && typeof custom.FinalMask === 'object' ? JSON.stringify(custom.FinalMask, null, 2) : '');
    const customConfigured = cfg.CustomConfigured === true ||
      (customCS && customCS !== STAGE_FINALMASK_DEFAULT_CIPHERS) ||
      (customFM && stageNormalizeFinalMaskJSON(customFM) !== stageNormalizeFinalMaskJSON(defaultJSON));
    stageFinalMaskDraftProfiles = {};
    for (const operator of STAGE_FINALMASK_OPERATORS) {
      const profile = saved[operator] && typeof saved[operator] === 'object' ? saved[operator] : {};
      if (operator === 'custom') {
        stageFinalMaskDraftProfiles.custom = customConfigured ? {CipherSuites:customCS, FinalMask:customFM} : {CipherSuites:'',FinalMask:''};
      } else {
        stageFinalMaskDraftProfiles[operator] = {
          CipherSuites: typeof profile.CipherSuites === 'string' && profile.CipherSuites.trim() ? profile.CipherSuites : STAGE_FINALMASK_DEFAULT_CIPHERS,
          FinalMask: typeof profile.FinalMask === 'string' && profile.FinalMask.trim() ? profile.FinalMask : (profile.FinalMask && typeof profile.FinalMask === 'object' ? JSON.stringify(profile.FinalMask, null, 2) : defaultJSON)
        };
      }
    }
    stageFinalMaskBaseOperator = STAGE_FINALMASK_SELECTABLE_OPERATORS.includes(cfg.Operator) ? cfg.Operator : 'irancell';
    const mode = cfg.ProfileModeVersion === 2 && (cfg.ProfileMode === 'operator' || cfg.ProfileMode === 'custom') ? cfg.ProfileMode : 'operator';
    const modeEl = document.getElementById('finalMaskProfileMode');
    const operatorEl = document.getElementById('finalMaskOperator');
    const operatorGroup = document.getElementById('finalMaskOperatorGroup');
    const enabledEl = document.getElementById('enableFinalMask');
    const customBox = document.getElementById('finalMaskCustomFields');
    const csEl = document.getElementById('finalMaskCipherSuites');
    const fmEl = document.getElementById('finalMaskJSON');
    if (!modeEl || !enabledEl || !customBox || !csEl || !fmEl) return;
    modeEl.value = mode;
    if (operatorEl) operatorEl.value = stageFinalMaskBaseOperator;
    if (operatorGroup) operatorGroup.style.display = mode === 'custom' ? 'none' : '';
    stageFinalMaskCurrentOperator = mode === 'custom' ? 'custom' : stageFinalMaskBaseOperator;
    enabledEl.checked = Boolean(cfg.Enabled);
    customBox.style.display = mode === 'custom' ? '' : 'none';
    csEl.value = mode === 'custom' ? stageFinalMaskDraftProfiles.custom.CipherSuites : '';
    fmEl.value = mode === 'custom' ? stageFinalMaskDraftProfiles.custom.FinalMask : '';
  }
  function stageMarkFinalMaskModified() {
    if (typeof markModified === 'function') markModified('finalmask');
    const saveBtn = document.getElementById('saveFinalMaskBtn');
    const cancelBtn = document.getElementById('cancelFinalMaskBtn');
    if (saveBtn) saveBtn.disabled = false;
    if (cancelBtn) cancelBtn.disabled = false;
  }
  function stageCancelFinalMask() {
    try {
      const originalFinalMask = originalConfig && Object.prototype.hasOwnProperty.call(originalConfig, 'FinalMaskConfig') ? originalConfig.FinalMaskConfig : undefined;
      if (originalFinalMask === undefined) delete currentConfig.FinalMaskConfig;
      else currentConfig.FinalMaskConfig = JSON.parse(JSON.stringify(originalFinalMask));
      stageRenderFinalMask();
      const saveBtn = document.getElementById('saveFinalMaskBtn');
      const cancelBtn = document.getElementById('cancelFinalMaskBtn');
      if (saveBtn) saveBtn.disabled = true;
      if (cancelBtn) cancelBtn.disabled = true;
      if (typeof modifiedSections !== 'undefined') modifiedSections.delete('finalmask');
      if (typeof updateButtonStates === 'function') updateButtonStates();
    } catch (error) { console.warn('[Stage UI] FinalMask cancel failed:', error); }
  }
  function stageSwitchFinalMaskMode() {
    stageCaptureFinalMaskDraft();
    const mode = document.getElementById('finalMaskProfileMode').value === 'custom' ? 'custom' : 'operator';
    document.getElementById('finalMaskCustomFields').style.display = mode === 'custom' ? '' : 'none';
    const operatorGroup = document.getElementById('finalMaskOperatorGroup');
    if (operatorGroup) operatorGroup.style.display = mode === 'custom' ? 'none' : '';
    stageFinalMaskCurrentOperator = mode === 'custom' ? 'custom' : stageFinalMaskBaseOperator;
    if (mode === 'custom') {
      const p = stageFinalMaskDraftProfiles.custom || {CipherSuites:'',FinalMask:''};
      document.getElementById('finalMaskCipherSuites').value = p.CipherSuites || '';
      document.getElementById('finalMaskJSON').value = p.FinalMask || '';
    } else {
      document.getElementById('finalMaskCipherSuites').value = '';
      document.getElementById('finalMaskJSON').value = '';
    }
    stageMarkFinalMaskModified();
  }
  function stageSwitchFinalMaskOperator() {
    const operator = document.getElementById('finalMaskOperator')?.value;
    if (!STAGE_FINALMASK_SELECTABLE_OPERATORS.includes(operator)) return;
    stageFinalMaskBaseOperator = operator;
    stageFinalMaskCurrentOperator = operator;
    stageMarkFinalMaskModified();
  }

  async function stageSaveFinalMask() {
    stageCaptureFinalMaskDraft();
    const mode = document.getElementById('finalMaskProfileMode').value === 'custom' ? 'custom' : 'operator';
    const profiles = {};
    const defaultJSON = stageDefaultFinalMaskJSON();
    for (const operator of STAGE_FINALMASK_OPERATORS) {
      const draft = stageFinalMaskDraftProfiles[operator] || (operator === 'custom' ? {CipherSuites:'',FinalMask:''} : {CipherSuites:STAGE_FINALMASK_DEFAULT_CIPHERS,FinalMask:defaultJSON});
      if (operator === 'custom' && mode !== 'custom') {
        profiles.custom = {CipherSuites:draft.CipherSuites || '',FinalMask:draft.FinalMask || ''};
      } else if (operator === 'custom') {
        if (!draft.CipherSuites || !draft.FinalMask) { showToast('Please enter both Custom Cipher Suites and FinalMask JSON.', 'error'); return; }
        try {
          const parsed = JSON.parse(draft.FinalMask);
          if (!parsed || !Array.isArray(parsed.tcp) || parsed.tcp.length === 0) throw new Error('FinalMask JSON must contain a non-empty tcp array.');
          profiles.custom = {CipherSuites:draft.CipherSuites.trim(),FinalMask:JSON.stringify(parsed)};
        } catch (error) { showToast('Invalid Custom FinalMask JSON: ' + error.message, 'error'); return; }
      } else {
        profiles[operator] = {
          CipherSuites: typeof draft.CipherSuites === 'string' && draft.CipherSuites.trim() ? draft.CipherSuites.trim() : STAGE_FINALMASK_DEFAULT_CIPHERS,
          FinalMask: typeof draft.FinalMask === 'string' && draft.FinalMask.trim() ? draft.FinalMask.trim() : defaultJSON
        };
      }
    }
    const existing = currentConfig.FinalMaskConfig || {};
    currentConfig.FinalMaskConfig = {
      ...existing,
      Enabled: document.getElementById('enableFinalMask').checked,
      ProfileMode: mode,
      ProfileModeVersion: 2,
      Operator: mode === 'custom' ? 'custom' : stageFinalMaskBaseOperator,
      CustomConfigured: mode === 'custom' ? true : Boolean(existing.CustomConfigured),
      Profiles: profiles
    };
    await saveConfigToServer('finalmask');
    const saveBtn = document.getElementById('saveFinalMaskBtn');
    const cancelBtn = document.getElementById('cancelFinalMaskBtn');
    if (typeof modifiedSections !== 'undefined' && !modifiedSections.has('finalmask')) {
      if (saveBtn) saveBtn.disabled = true;
      if (cancelBtn) cancelBtn.disabled = true;
      if (typeof originalConfig !== 'undefined') originalConfig.FinalMaskConfig = JSON.parse(JSON.stringify(currentConfig.FinalMaskConfig));
    }
  }
  function stageUpdateNamePreview() {
    const base = (document.getElementById('subName')?.value || currentConfig?.优选订阅生成?.SUBNAME || 'edgetunnel').trim() || 'edgetunnel';
    const all = document.getElementById('stageNameAll');
    const ech = document.getElementById('stageNameECH');
    const fm = document.getElementById('stageNameFinal');
    if (all) all.textContent = `🟢 ${base} | ALL 01`;
    if (ech) ech.textContent = `🔵 ${base} | MCI-TCI 01`;
    if (fm) fm.textContent = `🟡 ${base} | MTN-RTL 01`;
  }
  function stageBindNamePreview() {
    const input = document.getElementById('subName');
    if (input && !input.dataset.stageNamePreviewBound) {
      input.dataset.stageNamePreviewBound = '1';
      input.addEventListener('input', stageUpdateNamePreview);
    }
  }

  // Export inline handlers.
  window.switchStageFinalMaskMode = stageSwitchFinalMaskMode;
  window.switchStageFinalMaskOperator = stageSwitchFinalMaskOperator;
  window.markStageFinalMaskModified = stageMarkFinalMaskModified;
  window.cancelStageFinalMask = stageCancelFinalMask;
  window.saveStageFinalMask = stageSaveFinalMask;
  window.renderStageFinalMask = stageRenderFinalMask;
  window.updateStageNamePreview = stageUpdateNamePreview;

  // Render extensions whenever the creator dashboard refreshes its configuration.
  const originalRenderUI = window.renderUI;
  if (typeof originalRenderUI === 'function') {
    window.renderUI = function (...args) {
      const result = originalRenderUI.apply(this, args);
      try { stageRenderFinalMask(); stageBindNamePreview(); stageUpdateNamePreview(); } catch (error) { console.warn('[Stage UI] extension render failed:', error); }
      return result;
    };
  }
})();
