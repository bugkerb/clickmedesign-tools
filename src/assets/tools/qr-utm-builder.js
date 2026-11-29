import { copyText, downloadBlob, escapeHtml } from '../app.js';
import { generateQrMatrix, qrMatrixToSvg } from '../core/qr.mjs';
import { buildUtmUrl, UTM_PRESETS } from '../core/utm.mjs';

export function mountTool(root) {
  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title">
          <h2>UTM Campaign &amp; QR Options</h2>
        </div>

        <div class="chip-bar" style="margin-bottom:12px;">
          ${UTM_PRESETS.map((p) => `<button type="button" class="btn btn-secondary btn-sm" data-utm-preset="${p.id}">${escapeHtml(p.label)}</button>`).join('')}
        </div>

        <div class="form-grid">
          <div class="field">
            <label for="utm-base">Destination URL</label>
            <input id="utm-base" class="input" type="url" value="https://tools.clickmedesign.com/" />
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="utm-source">utm_source</label>
              <input id="utm-source" class="input" type="text" value="qr_flyer" placeholder="e.g. facebook, newsletter" />
            </div>
            <div class="field">
              <label for="utm-medium">utm_medium</label>
              <input id="utm-medium" class="input" type="text" value="offline" placeholder="e.g. cpc, email, social" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="utm-campaign">utm_campaign</label>
              <input id="utm-campaign" class="input" type="text" value="launch_2026" placeholder="e.g. spring_sale" />
            </div>
            <div class="field">
              <label for="utm-content">utm_content (optional)</label>
              <input id="utm-content" class="input" type="text" value="hero_qr" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="utm-term">utm_term (optional)</label>
              <input id="utm-term" class="input" type="text" value="" placeholder="keyword" />
            </div>
            <div class="field">
              <label for="qr-ecc">QR Error Correction</label>
              <select id="qr-ecc" class="select">
                <option value="L">L — 7% (Compact)</option>
                <option value="M" selected>M — 15% (Standard)</option>
                <option value="Q">Q — 25% (Print Friendly)</option>
                <option value="H">H — 30% (Max Resilience)</option>
              </select>
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="qr-fg">QR Module Color</label>
              <input id="qr-fg" type="color" value="#090c12" style="width:100%;height:38px;" />
            </div>
            <div class="field">
              <label for="qr-bg">QR Background Color</label>
              <input id="qr-bg" type="color" value="#ffffff" style="width:100%;height:38px;" />
            </div>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>Tracked URL &amp; Scannable QR Code</h2>
          <div class="chip-bar">
            <button type="button" class="btn btn-primary btn-sm" id="qr-dl-svg">Download SVG</button>
            <button type="button" class="btn btn-secondary btn-sm" id="qr-dl-png">Download PNG</button>
          </div>
        </div>

        <div id="qr-stage" style="display:grid;place-items:center;padding:20px;border-radius:12px;border:1px solid var(--border);background:var(--bg-elevated);margin-bottom:14px;"></div>

        <div id="qr-meta" style="font-size:0.78rem;color:var(--muted);margin-bottom:10px;text-align:center;"></div>

        <div class="field">
          <label>Final Campaign URL <button type="button" class="btn btn-secondary btn-sm" id="utm-copy">Copy URL</button></label>
          <pre id="utm-out" class="code-output"></pre>
        </div>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);
  let lastQr = null;
  let lastSvg = '';

  function render() {
    const res = buildUtmUrl({
      baseUrl: $('#utm-base').value,
      source: $('#utm-source').value,
      medium: $('#utm-medium').value,
      campaign: $('#utm-campaign').value,
      term: $('#utm-term').value,
      content: $('#utm-content').value
    });

    if (!res.ok) {
      $('#utm-out').textContent = res.error;
      $('#qr-stage').innerHTML = `<span class="status-pill status-err">${escapeHtml(res.error)}</span>`;
      return;
    }

    $('#utm-out').textContent = res.url;

    try {
      const ecc = $('#qr-ecc').value;
      const fg = $('#qr-fg').value;
      const bg = $('#qr-bg').value;
      lastQr = generateQrMatrix(res.url, ecc);
      lastSvg = qrMatrixToSvg(lastQr, { fg, bg, margin: 4, pixelSize: 240 });
      $('#qr-stage').innerHTML = lastSvg;
      $('#qr-meta').textContent = `QR Version ${lastQr.version} (${lastQr.size}x${lastQr.size} modules) • ECC ${lastQr.ecc} • Mask ${lastQr.mask}`;
    } catch (err) {
      $('#qr-stage').innerHTML = `<span class="status-pill status-err">${escapeHtml(err.message)}</span>`;
    }
  }

  root.querySelectorAll('[data-utm-preset]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const preset = UTM_PRESETS.find((p) => p.id === btn.getAttribute('data-utm-preset'));
      if (!preset) return;
      $('#utm-source').value = preset.source;
      $('#utm-medium').value = preset.medium;
      $('#utm-campaign').value = preset.campaign;
      $('#utm-content').value = preset.content || '';
      render();
    })
  );

  ['#utm-base', '#utm-source', '#utm-medium', '#utm-campaign', '#utm-term', '#utm-content', '#qr-ecc', '#qr-fg', '#qr-bg'].forEach((id) =>
    $(id).addEventListener('input', render)
  );

  $('#utm-copy').addEventListener('click', (e) => copyText($('#utm-out').textContent, e.currentTarget));
  $('#qr-dl-svg').addEventListener('click', () => {
    if (lastSvg) downloadBlob('campaign-qr.svg', lastSvg, 'image/svg+xml');
  });
  $('#qr-dl-png').addEventListener('click', () => {
    if (!lastQr) return;
    const margin = 4;
    const scale = 16;
    const px = (lastQr.size + margin * 2) * scale;
    const canvas = document.createElement('canvas');
    canvas.width = px;
    canvas.height = px;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = $('#qr-bg').value;
    ctx.fillRect(0, 0, px, px);
    ctx.fillStyle = $('#qr-fg').value;
    for (let r = 0; r < lastQr.size; r += 1) {
      for (let c = 0; c < lastQr.size; c += 1) {
        if (lastQr.modules[r][c]) {
          ctx.fillRect((c + margin) * scale, (r + margin) * scale, scale, scale);
        }
      }
    }
    canvas.toBlob((blob) => downloadBlob('campaign-qr.png', blob, 'image/png'), 'image/png');
  });

  render();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
