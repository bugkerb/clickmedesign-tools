import { copyText, escapeHtml } from '../app.js';
import {
  generateApiToken,
  generatePassword,
  generateUuidV4,
  generateUuidV7
} from '../core/uuid-pass.mjs';

export function mountTool(root) {
  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title">
          <h2>CSPRNG Generator Controls</h2>
          <button type="button" class="btn btn-primary btn-sm" id="ug-regen">Regenerate Batch</button>
        </div>
        <div class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label for="ug-type">Identifier / Secret Type</label>
              <select id="ug-type" class="select">
                <option value="uuid4">UUID v4 (Random)</option>
                <option value="uuid7">UUID v7 (Time-Ordered DB Key)</option>
                <option value="apikey">API Key (cmd_live_...)</option>
                <option value="password">High-Entropy Password</option>
              </select>
            </div>
            <div class="field">
              <label for="ug-count">Batch Count (1–50)</label>
              <input id="ug-count" class="input" type="number" min="1" max="50" value="8" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="ug-len">Password / Key Length <span id="ug-len-v">24</span></label>
              <input id="ug-len" type="range" min="10" max="64" value="24" />
            </div>
            <div class="field">
              <label for="ug-prefix">API Key Prefix</label>
              <input id="ug-prefix" class="input" type="text" value="cmd_live_" style="font-family:var(--mono);" />
            </div>
          </div>
          <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:0.82rem;">
            <label><input type="checkbox" id="ug-up" checked /> Uppercase</label>
            <label><input type="checkbox" id="ug-low" checked /> Lowercase</label>
            <label><input type="checkbox" id="ug-num" checked /> Digits</label>
            <label><input type="checkbox" id="ug-sym" checked /> Symbols</label>
          </div>
          <div id="ug-entropy" style="font-size:0.84rem;color:var(--muted);"></div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>Generated Output (Web Crypto CSPRNG)</h2>
          <button type="button" class="btn btn-secondary btn-sm" id="ug-copy">Copy All</button>
        </div>
        <pre id="ug-out" class="code-output" style="min-height:260px;"></pre>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);

  function render() {
    const type = $('#ug-type').value;
    const count = Math.max(1, Math.min(50, Number($('#ug-count').value || 8)));
    const len = Number($('#ug-len').value || 24);
    $('#ug-len-v').textContent = String(len);

    const lines = [];
    let entropyInfo = '122+ bits cryptographic randomness via window.crypto.getRandomValues()';
    for (let i = 0; i < count; i += 1) {
      if (type === 'uuid4') lines.push(generateUuidV4());
      else if (type === 'uuid7') lines.push(generateUuidV7(Date.now() + i));
      else if (type === 'apikey') lines.push(generateApiToken($('#ug-prefix').value || 'sk_', len));
      else {
        const res = generatePassword({
          length: len,
          upper: $('#ug-up').checked,
          lower: $('#ug-low').checked,
          digits: $('#ug-num').checked,
          symbols: $('#ug-sym').checked
        });
        lines.push(res.password);
        entropyInfo = `Estimated Entropy: ${res.entropyBits} bits (${escapeHtml(res.strength)})`;
      }
    }
    $('#ug-entropy').innerHTML = `<span class="status-pill status-ok">${entropyInfo}</span>`;
    $('#ug-out').textContent = lines.join('\n');
  }

  ['#ug-type', '#ug-count', '#ug-len', '#ug-prefix', '#ug-up', '#ug-low', '#ug-num', '#ug-sym'].forEach((id) =>
    $(id).addEventListener('input', render)
  );
  $('#ug-regen').addEventListener('click', render);
  $('#ug-copy').addEventListener('click', (e) => copyText($('#ug-out').textContent, e.currentTarget));

  render();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
