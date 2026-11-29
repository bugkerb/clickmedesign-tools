import { copyText } from '../app.js';
import { buildFluidClamp, convertPxUnits, TAILWIND_SCALE } from '../core/units.mjs';

export function mountTool(root) {
  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title"><h2>PX ↔ REM ↔ Tailwind Converter</h2></div>
        <div class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label for="u-px">Pixels (px)</label>
              <input id="u-px" class="input" type="number" value="24" step="1" />
            </div>
            <div class="field">
              <label for="u-base">Root Font Size (px)</label>
              <input id="u-base" class="input" type="number" value="16" min="8" max="32" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="u-rem">REM Value</label>
              <input id="u-rem" class="input" type="number" step="0.0625" value="1.5" />
            </div>
            <div class="field">
              <label>PT &amp; Nearest Tailwind Token</label>
              <div id="u-tw" class="input" style="font-family:var(--mono);background:var(--bg-elevated);">24px = 18pt • p-6</div>
            </div>
          </div>
        </div>

        <div class="panel-title" style="margin-top:20px;"><h2>Fluid Responsive clamp() Typography</h2></div>
        <div class="form-row-2">
          <div class="field"><label for="cl-min">Min Font (px)</label><input id="cl-min" class="input" type="number" value="20" /></div>
          <div class="field"><label for="cl-max">Max Font (px)</label><input id="cl-max" class="input" type="number" value="48" /></div>
          <div class="field"><label for="cl-vmin">Min Viewport (px)</label><input id="cl-vmin" class="input" type="number" value="375" /></div>
          <div class="field"><label for="cl-vmax">Max Viewport (px)</label><input id="cl-vmax" class="input" type="number" value="1280" /></div>
        </div>
        <div style="margin-top:12px;display:flex;gap:8px;align-items:center;">
          <pre id="cl-out" class="code-output" style="flex:1;"></pre>
          <button type="button" class="btn btn-primary btn-sm" id="cl-copy">Copy CSS</button>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title"><h2>Tailwind Spacing &amp; Typography Reference</h2></div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;">
          ${TAILWIND_SCALE.map(
            (s) => `
            <button type="button" data-pick-px="${s.px}" style="padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg-elevated);color:var(--text);text-align:left;cursor:pointer;font-family:var(--mono);font-size:0.78rem;">
              <strong>${s.token}</strong> → ${s.px}px<br/><span style="color:var(--muted);">${(s.px / 16).toFixed(3).replace(/\.?0+$/, '')}rem</span>
            </button>`
          ).join('')}
        </div>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);

  function syncFromPx() {
    const res = convertPxUnits($('#u-px').value, $('#u-base').value);
    $('#u-rem').value = res.rem;
    $('#u-tw').textContent = `${res.pt}pt • ${res.tailwindClass}`;
  }

  function syncFromRem() {
    const base = Number($('#u-base').value) || 16;
    const px = Number((Number($('#u-rem').value || 0) * base).toFixed(2));
    $('#u-px').value = px;
    const res = convertPxUnits(px, base);
    $('#u-tw').textContent = `${res.pt}pt • ${res.tailwindClass}`;
  }

  function syncClamp() {
    const res = buildFluidClamp({
      minPx: Number($('#cl-min').value),
      maxPx: Number($('#cl-max').value),
      minViewport: Number($('#cl-vmin').value),
      maxViewport: Number($('#cl-vmax').value),
      rootPx: Number($('#u-base').value) || 16
    });
    $('#cl-out').textContent = res.css;
  }

  $('#u-px').addEventListener('input', syncFromPx);
  $('#u-base').addEventListener('input', () => {
    syncFromPx();
    syncClamp();
  });
  $('#u-rem').addEventListener('input', syncFromRem);
  ['#cl-min', '#cl-max', '#cl-vmin', '#cl-vmax'].forEach((id) =>
    $(id).addEventListener('input', syncClamp)
  );
  root.querySelectorAll('[data-pick-px]').forEach((btn) =>
    btn.addEventListener('click', () => {
      $('#u-px').value = btn.getAttribute('data-pick-px');
      syncFromPx();
    })
  );
  $('#cl-copy').addEventListener('click', (e) => copyText($('#cl-out').textContent, e.currentTarget));

  syncFromPx();
  syncClamp();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
