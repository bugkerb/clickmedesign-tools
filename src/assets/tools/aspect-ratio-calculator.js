import { copyText, escapeHtml } from '../app.js';
import {
  analyzeAspectRatio,
  ASPECT_PRESETS,
  solveHeightForWidth,
  solveWidthForHeight
} from '../core/aspect-ratio.mjs';

export function mountTool(root) {
  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title"><h2>Dimensions &amp; Presets</h2></div>

        <div class="chip-bar" style="margin-bottom:12px;">
          ${ASPECT_PRESETS.map((p) => `<button type="button" class="btn btn-secondary btn-sm" data-ar-w="${p.w}" data-ar-h="${p.h}">${escapeHtml(p.id)}</button>`).join('')}
        </div>

        <div class="form-grid">
          <div class="form-row-2">
            <div class="field"><label for="ar-w">Base Width (px)</label><input id="ar-w" class="input" type="number" value="1200" min="1" /></div>
            <div class="field"><label for="ar-h">Base Height (px)</label><input id="ar-h" class="input" type="number" value="630" min="1" /></div>
          </div>

          <div class="panel-title" style="margin-top:10px;"><h3>Proportional Resize Solver</h3></div>
          <div class="form-row-2">
            <div class="field"><label for="ar-nw">New Width (px)</label><input id="ar-nw" class="input" type="number" value="800" min="1" /></div>
            <div class="field"><label for="ar-nh">Solved Height (px)</label><input id="ar-nh" class="input" type="number" value="420" min="1" /></div>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>Ratio Preview &amp; CSS Snippet</h2>
          <button type="button" class="btn btn-primary btn-sm" id="ar-copy">Copy CSS</button>
        </div>

        <div style="height:170px;display:grid;place-items:center;border:1px solid var(--border);border-radius:10px;background:var(--bg-elevated);margin-bottom:14px;padding:16px;">
          <div id="ar-box" style="background:linear-gradient(135deg,var(--accent),var(--blue));border-radius:8px;display:grid;place-items:center;color:#fff;font-weight:800;font-family:var(--mono);font-size:0.9rem;"></div>
        </div>

        <div id="ar-stats" style="font-size:0.86rem;color:var(--muted);margin-bottom:10px;"></div>
        <pre id="ar-css" class="code-output"></pre>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);

  function render() {
    const w = Number($('#ar-w').value || 1);
    const h = Number($('#ar-h').value || 1);
    const info = analyzeAspectRatio(w, h);
    $('#ar-stats').textContent = `Ratio: ${info.ratioText} (${info.decimal}:1) • Orientation: ${info.orientation}`;
    $('#ar-css').textContent = info.css;

    const maxPreviewW = 220;
    const maxPreviewH = 130;
    const scale = Math.min(maxPreviewW / w, maxPreviewH / h);
    const box = $('#ar-box');
    box.style.width = `${Math.max(28, Math.round(w * scale))}px`;
    box.style.height = `${Math.max(28, Math.round(h * scale))}px`;
    box.textContent = info.ratioText;
  }

  $('#ar-w').addEventListener('input', () => {
    $('#ar-nh').value = solveHeightForWidth($('#ar-w').value, $('#ar-h').value, $('#ar-nw').value);
    render();
  });
  $('#ar-h').addEventListener('input', () => {
    $('#ar-nh').value = solveHeightForWidth($('#ar-w').value, $('#ar-h').value, $('#ar-nw').value);
    render();
  });
  $('#ar-nw').addEventListener('input', () => {
    $('#ar-nh').value = solveHeightForWidth($('#ar-w').value, $('#ar-h').value, $('#ar-nw').value);
  });
  $('#ar-nh').addEventListener('input', () => {
    $('#ar-nw').value = solveWidthForHeight($('#ar-w').value, $('#ar-h').value, $('#ar-nh').value);
  });

  root.querySelectorAll('[data-ar-w]').forEach((btn) =>
    btn.addEventListener('click', () => {
      $('#ar-w').value = btn.getAttribute('data-ar-w');
      $('#ar-h').value = btn.getAttribute('data-ar-h');
      $('#ar-nw').value = $('#ar-w').value;
      $('#ar-nh').value = $('#ar-h').value;
      render();
    })
  );

  $('#ar-copy').addEventListener('click', (e) => copyText($('#ar-css').textContent, e.currentTarget));
  render();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
