import { copyText, downloadBlob, showToast } from '../app.js';
import {
  optimizeSvg,
  svgToBase64Uri,
  svgToCssBackground,
  svgToDataUri,
  svgToReactJsx
} from '../core/svg-opt.mjs';

const SAMPLE_SVG = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Exported from Figma / Inkscape -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="120" height="120" viewBox="0 0 120 120" fill="none" class="brand-emblem">
  <metadata>ClickMeDesign Vector Icon</metadata>
  <defs></defs>
  <g inkscape:groupmode="layer">
    <rect x="8.0000" y="8.0000" width="104.0000" height="104.0000" rx="24.0000" fill="#10b981"/>
    <path d="M 36.1254 62.4987 L 52.8742 78.2513 L 84.5009 42.1234" stroke="#ffffff" stroke-width="10.5000" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>`;

export function mountTool(root) {
  let outMode = 'svg';

  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title">
          <h2>Source SVG Markup</h2>
          <div class="chip-bar">
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
              Upload .svg
              <input type="file" id="svg-file" accept=".svg,image/svg+xml" hidden />
            </label>
            <button type="button" class="btn btn-secondary btn-sm" id="svg-sample">Load Sample</button>
          </div>
        </div>
        <textarea id="svg-input" class="textarea" style="min-height:240px;">${SAMPLE_SVG}</textarea>

        <div class="form-row-2" style="margin-top:12px;">
          <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;">
            <input type="checkbox" id="svg-rm-comments" checked /> Remove comments &amp; metadata
          </label>
          <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;">
            <input type="checkbox" id="svg-rm-attrs" checked /> Strip editor namespaces
          </label>
          <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;">
            <input type="checkbox" id="svg-round" checked /> Round decimals
          </label>
          <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;">
            Precision: <input type="number" id="svg-prec" min="0" max="5" value="2" class="input" style="width:68px;padding:4px 8px;" />
          </label>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>Preview &amp; Encoded Output</h2>
          <div class="chip-bar">
            <span id="svg-savings" class="status-pill status-ok">0% saved</span>
            <button type="button" class="btn btn-primary btn-sm" id="svg-copy">Copy Output</button>
            <button type="button" class="btn btn-secondary btn-sm" id="svg-download">Download .svg</button>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;">
          <div class="tabs-row" style="margin-bottom:0;">
            <button type="button" class="tab-btn active" data-svg-tab="svg">Minified SVG</button>
            <button type="button" class="tab-btn" data-svg-tab="css">CSS Data-URI</button>
            <button type="button" class="tab-btn" data-svg-tab="base64">Base64 URI</button>
            <button type="button" class="tab-btn" data-svg-tab="jsx">React JSX</button>
          </div>
          <select id="svg-bg-mode" class="select" style="width:auto;padding:5px 10px;font-size:0.8rem;">
            <option value="checkerboard">Checkerboard</option>
            <option value="light">Light Canvas</option>
            <option value="dark">Dark Canvas</option>
          </select>
        </div>

        <div id="svg-preview-box" class="checkerboard" style="height:150px;border-radius:10px;border:1px solid var(--border);display:grid;place-items:center;margin-bottom:14px;padding:12px;"></div>
        <pre id="svg-output" class="code-output"></pre>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);

  function render() {
    const raw = $('#svg-input').value;
    const res = optimizeSvg(raw, {
      removeComments: $('#svg-rm-comments').checked,
      removeMetadata: $('#svg-rm-comments').checked,
      removeEditorAttrs: $('#svg-rm-attrs').checked,
      roundDecimals: $('#svg-round').checked,
      precision: Math.max(0, Math.min(5, Number($('#svg-prec').value || 2)))
    });

    $('#svg-savings').textContent = `${res.originalBytes}B → ${res.optimizedBytes}B (-${res.savedPercent}%)`;

    const box = $('#svg-preview-box');
    const bgMode = $('#svg-bg-mode').value;
    box.className = bgMode === 'checkerboard' ? 'checkerboard' : '';
    box.style.backgroundColor = bgMode === 'light' ? '#ffffff' : bgMode === 'dark' ? '#090c12' : '';

    if (res.optimized.includes('<svg')) {
      const uri = svgToDataUri(res.optimized);
      box.innerHTML = `<img src="${uri}" alt="Optimized SVG Preview" style="max-width:120px;max-height:120px;" />`;
    } else {
      box.innerHTML = `<span style="color:var(--muted);font-size:0.85rem;">Paste valid &lt;svg&gt; markup to preview</span>`;
    }

    let out = res.optimized;
    if (outMode === 'css') out = svgToCssBackground(res.optimized);
    else if (outMode === 'base64') out = svgToBase64Uri(res.optimized);
    else if (outMode === 'jsx') out = svgToReactJsx(res.optimized, 'CustomIcon');
    $('#svg-output').textContent = out;
  }

  ['#svg-input', '#svg-rm-comments', '#svg-rm-attrs', '#svg-round', '#svg-prec', '#svg-bg-mode'].forEach((id) =>
    $(id).addEventListener('input', render)
  );

  root.querySelectorAll('[data-svg-tab]').forEach((btn) =>
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-svg-tab]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      outMode = btn.getAttribute('data-svg-tab');
      render();
    })
  );

  $('#svg-file').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    $('#svg-input').value = await file.text();
    render();
    showToast(`Loaded ${file.name}`);
  });

  $('#svg-sample').addEventListener('click', () => {
    $('#svg-input').value = SAMPLE_SVG;
    render();
  });

  $('#svg-copy').addEventListener('click', (e) =>
    copyText($('#svg-output').textContent, e.currentTarget)
  );
  $('#svg-download').addEventListener('click', () => {
    const res = optimizeSvg($('#svg-input').value);
    downloadBlob('optimized.svg', res.optimized, 'image/svg+xml');
  });

  render();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
