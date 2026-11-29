import { copyText, escapeHtml } from '../app.js';
import { buildBoxShadowCss, buildGlassmorphismCss, buildGradientCss } from '../core/css-gen.mjs';

const GRAD_PRESETS = [
  { name: 'Emerald Edge', type: 'linear', angle: 135, stops: [{ color: '#10b981', pos: 0 }, { color: '#3b82f6', pos: 100 }] },
  { name: 'Sunset Pulse', type: 'linear', angle: 120, stops: [{ color: '#f97316', pos: 0 }, { color: '#ec4899', pos: 55 }, { color: '#8b5cf6', pos: 100 }] },
  { name: 'Midnight Glow', type: 'radial', angle: 0, stops: [{ color: '#1d4ed8', pos: 0 }, { color: '#090c12', pos: 100 }] }
];

export function mountTool(root) {
  let mode = 'gradient';
  let gradState = structuredClone(GRAD_PRESETS[0]);
  let shadowLayers = [
    { x: 0, y: 2, blur: 6, spread: 0, color: '#000000', opacity: 0.14, inset: false, enabled: true },
    { x: 0, y: 18, blur: 36, spread: -6, color: '#0f172a', opacity: 0.34, inset: false, enabled: true }
  ];
  let glassState = {
    bgColor: '#ffffff',
    bgOpacity: 0.14,
    blur: 16,
    saturation: 145,
    borderOpacity: 0.28,
    borderRadius: 18
  };

  root.innerHTML = `
    <div class="tabs-row">
      <button type="button" class="tab-btn active" data-css-mode="gradient">Gradient Builder</button>
      <button type="button" class="tab-btn" data-css-mode="shadow">Layered Box-Shadow</button>
      <button type="button" class="tab-btn" data-css-mode="glass">Glassmorphism Studio</button>
    </div>

    <div class="workspace-grid">
      <div class="panel" id="css-controls-panel"></div>

      <div class="panel">
        <div class="panel-title">
          <h2>Live Preview &amp; CSS Output</h2>
          <button type="button" class="btn btn-primary btn-sm" id="css-copy-btn">Copy CSS</button>
        </div>
        <div id="css-preview-stage" style="height:260px;border-radius:12px;border:1px solid var(--border);display:grid;place-items:center;margin-bottom:16px;overflow:hidden;position:relative;"></div>
        <div class="field">
          <label>Production CSS</label>
          <pre id="css-code-out" class="code-output"></pre>
        </div>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);

  function renderOutput() {
    const stage = $('#css-preview-stage');
    const codeOut = $('#css-code-out');

    if (mode === 'gradient') {
      const res = buildGradientCss(gradState);
      stage.style.background = res.value;
      stage.innerHTML = '';
      codeOut.textContent = res.css;
    } else if (mode === 'shadow') {
      const res = buildBoxShadowCss(shadowLayers);
      stage.style.background = '#f1f5f9';
      stage.innerHTML = `<div style="width:170px;height:110px;border-radius:14px;background:#ffffff;display:grid;place-items:center;font-weight:700;color:#0f172a;box-shadow:${escapeHtml(res.value)};">Elevated Card</div>`;
      codeOut.textContent = res.css;
    } else {
      const res = buildGlassmorphismCss(glassState);
      stage.style.background = 'radial-gradient(circle at 20% 20%, #10b981 0%, transparent 45%), radial-gradient(circle at 80% 75%, #3b82f6 0%, transparent 50%), #090c12';
      stage.innerHTML = `
        <div style="width:240px;padding:22px;color:#ffffff;background:${res.bgRgba};backdrop-filter:${res.filterVal};-webkit-backdrop-filter:${res.filterVal};border:1px solid ${res.borderRgba};border-radius:${glassState.borderRadius}px;box-shadow:0 12px 36px rgba(0,0,0,0.22);">
          <div style="font-weight:700;font-size:1rem;">Frosted Glass</div>
          <div style="font-size:0.8rem;opacity:0.85;margin-top:4px;">backdrop-filter: blur(${glassState.blur}px)</div>
        </div>`;
      codeOut.textContent = res.css;
    }
  }

  function renderControls() {
    const panel = $('#css-controls-panel');
    if (mode === 'gradient') {
      panel.innerHTML = `
        <div class="panel-title">
          <h2>Gradient Controls</h2>
          <button type="button" class="btn btn-secondary btn-sm" id="grad-add-stop">+ Add Stop</button>
        </div>
        <div class="chip-bar" style="margin-bottom:12px;">
          ${GRAD_PRESETS.map((p, i) => `<button type="button" class="btn btn-secondary btn-sm" data-grad-preset="${i}">${escapeHtml(p.name)}</button>`).join('')}
        </div>
        <div class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label for="grad-type">Type</label>
              <select id="grad-type" class="select">
                <option value="linear" ${gradState.type === 'linear' ? 'selected' : ''}>Linear</option>
                <option value="radial" ${gradState.type === 'radial' ? 'selected' : ''}>Radial</option>
                <option value="conic" ${gradState.type === 'conic' ? 'selected' : ''}>Conic</option>
              </select>
            </div>
            <div class="field">
              <label for="grad-angle">Angle <span id="grad-angle-v">${gradState.angle}°</span></label>
              <input id="grad-angle" type="range" min="0" max="360" value="${gradState.angle}" />
            </div>
          </div>
          <div id="grad-stops-list" class="form-grid"></div>
        </div>`;

      panel.querySelector('#grad-type').addEventListener('change', (e) => {
        gradState.type = e.target.value;
        renderOutput();
      });
      panel.querySelector('#grad-angle').addEventListener('input', (e) => {
        gradState.angle = Number(e.target.value);
        panel.querySelector('#grad-angle-v').textContent = `${gradState.angle}°`;
        renderOutput();
      });
      panel.querySelector('#grad-add-stop').addEventListener('click', () => {
        gradState.stops.push({ color: '#8b5cf6', pos: 50 });
        renderControls();
      });
      panel.querySelectorAll('[data-grad-preset]').forEach((b) =>
        b.addEventListener('click', () => {
          gradState = structuredClone(GRAD_PRESETS[Number(b.getAttribute('data-grad-preset'))]);
          renderControls();
        })
      );

      const list = panel.querySelector('#grad-stops-list');
      list.innerHTML = gradState.stops
        .map(
          (st, idx) => `
          <div style="display:grid;grid-template-columns:46px 1fr 72px auto;gap:8px;align-items:center;">
            <input type="color" value="${st.color}" data-stop-col="${idx}" style="width:44px;height:36px;border:1px solid var(--border);border-radius:6px;background:var(--code-bg);" />
            <input type="range" min="0" max="100" value="${st.pos}" data-stop-pos="${idx}" />
            <span class="badge-mono" style="text-align:center;">${st.pos}%</span>
            <button type="button" class="btn btn-secondary btn-sm" data-stop-del="${idx}" ${gradState.stops.length <= 2 ? 'disabled' : ''}>✕</button>
          </div>`
        )
        .join('');

      list.querySelectorAll('[data-stop-col]').forEach((el) =>
        el.addEventListener('input', (e) => {
          gradState.stops[Number(e.target.getAttribute('data-stop-col'))].color = e.target.value;
          renderOutput();
        })
      );
      list.querySelectorAll('[data-stop-pos]').forEach((el) =>
        el.addEventListener('input', (e) => {
          const i = Number(e.target.getAttribute('data-stop-pos'));
          gradState.stops[i].pos = Number(e.target.value);
          e.target.nextElementSibling.textContent = `${e.target.value}%`;
          renderOutput();
        })
      );
      list.querySelectorAll('[data-stop-del]').forEach((el) =>
        el.addEventListener('click', (e) => {
          gradState.stops.splice(Number(e.target.getAttribute('data-stop-del')), 1);
          renderControls();
        })
      );
    } else if (mode === 'shadow') {
      panel.innerHTML = `
        <div class="panel-title">
          <h2>Shadow Layers</h2>
          <button type="button" class="btn btn-secondary btn-sm" id="sh-add">+ Add Layer</button>
        </div>
        <div id="sh-list" class="form-grid"></div>`;
      panel.querySelector('#sh-add').addEventListener('click', () => {
        shadowLayers.push({ x: 0, y: 8, blur: 20, spread: 0, color: '#000000', opacity: 0.16, inset: false, enabled: true });
        renderControls();
      });

      const list = panel.querySelector('#sh-list');
      list.innerHTML = shadowLayers
        .map(
          (l, i) => `
          <div style="border:1px solid var(--border);border-radius:8px;padding:12px;background:var(--bg-elevated);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong>Layer ${i + 1}</strong>
              <div class="chip-bar">
                <label style="font-size:0.78rem;display:flex;align-items:center;gap:4px;"><input type="checkbox" data-sh-inset="${i}" ${l.inset ? 'checked' : ''} /> Inset</label>
                <button type="button" class="btn btn-secondary btn-sm" data-sh-del="${i}" ${shadowLayers.length <= 1 ? 'disabled' : ''}>Remove</button>
              </div>
            </div>
            <div class="form-row-2" style="gap:8px;">
              <label style="font-size:0.76rem;">X (${l.x}px)<input type="range" min="-40" max="40" value="${l.x}" data-sh-k="x" data-sh-i="${i}" /></label>
              <label style="font-size:0.76rem;">Y (${l.y}px)<input type="range" min="-40" max="60" value="${l.y}" data-sh-k="y" data-sh-i="${i}" /></label>
              <label style="font-size:0.76rem;">Blur (${l.blur}px)<input type="range" min="0" max="80" value="${l.blur}" data-sh-k="blur" data-sh-i="${i}" /></label>
              <label style="font-size:0.76rem;">Spread (${l.spread}px)<input type="range" min="-25" max="25" value="${l.spread}" data-sh-k="spread" data-sh-i="${i}" /></label>
              <label style="font-size:0.76rem;">Opacity (${l.opacity})<input type="range" min="0" max="1" step="0.02" value="${l.opacity}" data-sh-k="opacity" data-sh-i="${i}" /></label>
              <label style="font-size:0.76rem;">Color <input type="color" value="${l.color}" data-sh-k="color" data-sh-i="${i}" style="width:100%;height:30px;" /></label>
            </div>
          </div>`
        )
        .join('');

      list.querySelectorAll('[data-sh-k]').forEach((el) =>
        el.addEventListener('input', (e) => {
          const i = Number(e.target.getAttribute('data-sh-i'));
          const k = e.target.getAttribute('data-sh-k');
          shadowLayers[i][k] = k === 'color' ? e.target.value : Number(e.target.value);
          renderOutput();
        })
      );
      list.querySelectorAll('[data-sh-inset]').forEach((el) =>
        el.addEventListener('change', (e) => {
          shadowLayers[Number(e.target.getAttribute('data-sh-inset'))].inset = e.target.checked;
          renderOutput();
        })
      );
      list.querySelectorAll('[data-sh-del]').forEach((el) =>
        el.addEventListener('click', (e) => {
          shadowLayers.splice(Number(e.target.getAttribute('data-sh-del')), 1);
          renderControls();
        })
      );
    } else {
      panel.innerHTML = `
        <div class="panel-title"><h2>Glassmorphism Parameters</h2></div>
        <div class="form-grid">
          <div class="field">
            <label>Blur <span id="gl-blur-v">${glassState.blur}px</span></label>
            <input type="range" min="0" max="40" value="${glassState.blur}" data-gl="blur" />
          </div>
          <div class="field">
            <label>Background Opacity <span id="gl-op-v">${glassState.bgOpacity}</span></label>
            <input type="range" min="0.02" max="0.65" step="0.02" value="${glassState.bgOpacity}" data-gl="bgOpacity" />
          </div>
          <div class="field">
            <label>Saturation <span id="gl-sat-v">${glassState.saturation}%</span></label>
            <input type="range" min="80" max="220" step="5" value="${glassState.saturation}" data-gl="saturation" />
          </div>
          <div class="field">
            <label>Border Opacity <span id="gl-bop-v">${glassState.borderOpacity}</span></label>
            <input type="range" min="0" max="0.8" step="0.02" value="${glassState.borderOpacity}" data-gl="borderOpacity" />
          </div>
          <div class="form-row-2">
            <div class="field">
              <label>Border Radius (${glassState.borderRadius}px)</label>
              <input type="range" min="0" max="40" value="${glassState.borderRadius}" data-gl="borderRadius" />
            </div>
            <div class="field">
              <label>Tint Color</label>
              <input type="color" value="${glassState.bgColor}" data-gl="bgColor" style="width:100%;height:38px;" />
            </div>
          </div>
        </div>`;

      panel.querySelectorAll('[data-gl]').forEach((el) =>
        el.addEventListener('input', (e) => {
          const k = e.target.getAttribute('data-gl');
          glassState[k] = k === 'bgColor' ? e.target.value : Number(e.target.value);
          renderOutput();
        })
      );
    }
    renderOutput();
  }

  root.querySelectorAll('[data-css-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-css-mode]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      mode = btn.getAttribute('data-css-mode');
      renderControls();
    });
  });

  $('#css-copy-btn').addEventListener('click', (e) =>
    copyText($('#css-code-out').textContent, e.currentTarget)
  );

  renderControls();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
