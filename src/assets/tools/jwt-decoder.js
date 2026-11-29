import { copyText, escapeHtml } from '../app.js';
import { base64ToUtf8, decodeJwt, utf8ToBase64 } from '../core/jwt.mjs';

function makeSampleJwt() {
  const hdr = utf8ToBase64(JSON.stringify({ alg: 'HS256', typ: 'JWT' }), true);
  const exp = Math.floor(Date.now() / 1000) + 86400;
  const iat = Math.floor(Date.now() / 1000) - 120;
  const pay = utf8ToBase64(
    JSON.stringify({
      sub: 'usr_clickmedesign_01',
      name: 'Nina (Project CEO)',
      scope: ['tools:read', 'pages:deploy'],
      iat,
      exp
    }),
    true
  );
  return `${hdr}.${pay}.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c`;
}

export function mountTool(root) {
  const sample = makeSampleJwt();

  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title">
          <h2>JWT Token (100% Air-Gapped)</h2>
          <div class="chip-bar">
            <button type="button" class="btn btn-secondary btn-sm" id="jwt-sample">Load Sample JWT</button>
            <button type="button" class="btn btn-secondary btn-sm" id="jwt-clear">Clear</button>
          </div>
        </div>
        <textarea id="jwt-in" class="textarea" style="min-height:140px;">${sample}</textarea>
        <div id="jwt-status" style="margin:12px 0;"></div>

        <div class="panel-title" style="margin-top:20px;">
          <h2>UTF-8 Base64 / Base64url Codec</h2>
          <label style="font-size:0.8rem;display:flex;align-items:center;gap:6px;">
            <input type="checkbox" id="b64-urlsafe" checked /> URL-safe (Base64url)
          </label>
        </div>
        <div class="form-grid">
          <div class="field">
            <label for="b64-plain">Plain UTF-8 Text</label>
            <textarea id="b64-plain" class="textarea" style="min-height:76px;">Hello ClickMeDesign สวัสดี 2026 🚀</textarea>
          </div>
          <div class="field">
            <label for="b64-enc">Encoded Base64 <button type="button" class="btn btn-secondary btn-sm" id="b64-copy">Copy</button></label>
            <textarea id="b64-enc" class="textarea" style="min-height:76px;"></textarea>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>Decoded Header &amp; Payload Claims</h2>
          <button type="button" class="btn btn-primary btn-sm" id="jwt-copy-payload">Copy Payload JSON</button>
        </div>
        <div class="form-grid">
          <div class="field">
            <label>HEADER (Algorithm &amp; Token Type)</label>
            <pre id="jwt-hdr" class="code-output"></pre>
          </div>
          <div class="field">
            <label>PAYLOAD (Claims &amp; Timestamps)</label>
            <pre id="jwt-pay" class="code-output"></pre>
          </div>
          <div id="jwt-times" style="font-size:0.8rem;color:var(--muted);display:grid;gap:4px;"></div>
        </div>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);

  function renderJwt() {
    const res = decodeJwt($('#jwt-in').value);
    const st = $('#jwt-status');
    if (!res.ok) {
      st.innerHTML = `<span class="status-pill status-err">Invalid JWT</span> <span style="color:var(--danger);font-size:0.84rem;margin-left:6px;">${escapeHtml(res.error)}</span>`;
      $('#jwt-hdr').textContent = '';
      $('#jwt-pay').textContent = '';
      $('#jwt-times').innerHTML = '';
      return;
    }

    const badgeCls = res.status === 'active' ? 'status-ok' : res.status === 'expired' ? 'status-err' : 'status-warn';
    const warnHtml = res.warnings
      .map((w) => `<div class="status-pill status-warn" style="margin-top:6px;">⚠ ${escapeHtml(w)}</div>`)
      .join('');
    st.innerHTML = `<span class="status-pill ${badgeCls}">${escapeHtml(res.statusLabel)}</span> <span class="badge-mono" style="margin-left:6px;">alg: ${escapeHtml(res.header.alg || 'none')}</span>${warnHtml}`;

    $('#jwt-hdr').textContent = JSON.stringify(res.header, null, 2);
    $('#jwt-pay').textContent = JSON.stringify(res.payload, null, 2);

    const timeRows = [];
    if (res.timestamps.iat) timeRows.push(`<div><strong>iat (Issued):</strong> ${escapeHtml(res.timestamps.iat.local)}</div>`);
    if (res.timestamps.nbf) timeRows.push(`<div><strong>nbf (Not Before):</strong> ${escapeHtml(res.timestamps.nbf.local)}</div>`);
    if (res.timestamps.exp) timeRows.push(`<div><strong>exp (Expires):</strong> ${escapeHtml(res.timestamps.exp.local)}</div>`);
    $('#jwt-times').innerHTML = timeRows.join('');
  }

  function syncEncode() {
    try {
      $('#b64-enc').value = utf8ToBase64($('#b64-plain').value, $('#b64-urlsafe').checked);
    } catch {
      // Ignore intermediate errors
    }
  }

  function syncDecode() {
    try {
      $('#b64-plain').value = base64ToUtf8($('#b64-enc').value);
    } catch {
      // Ignore malformed input while typing
    }
  }

  $('#jwt-in').addEventListener('input', renderJwt);
  $('#jwt-sample').addEventListener('click', () => {
    $('#jwt-in').value = makeSampleJwt();
    renderJwt();
  });
  $('#jwt-clear').addEventListener('click', () => {
    $('#jwt-in').value = '';
    renderJwt();
  });
  $('#jwt-copy-payload').addEventListener('click', (e) =>
    copyText($('#jwt-pay').textContent, e.currentTarget)
  );

  $('#b64-plain').addEventListener('input', syncEncode);
  $('#b64-urlsafe').addEventListener('change', syncEncode);
  $('#b64-enc').addEventListener('input', syncDecode);
  $('#b64-copy').addEventListener('click', (e) => copyText($('#b64-enc').value, e.currentTarget));

  renderJwt();
  syncEncode();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
