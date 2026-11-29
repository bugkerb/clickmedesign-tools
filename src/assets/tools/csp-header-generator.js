import { copyText, downloadBlob } from '../app.js';
import { buildSecurityHeadersBundle } from '../core/csp.mjs';

export function mountTool(root) {
  let format = 'cloudflare';

  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title"><h2>CSP Directives &amp; Security Policy</h2></div>
        <div class="form-grid">
          <div class="form-row-2">
            <div class="field"><label for="csp-def">default-src</label><input id="csp-def" class="input" value="'self'" /></div>
            <div class="field"><label for="csp-scr">script-src</label><input id="csp-scr" class="input" value="'self'" /></div>
          </div>
          <div class="form-row-2">
            <div class="field"><label for="csp-sty">style-src</label><input id="csp-sty" class="input" value="'self' 'unsafe-inline'" /></div>
            <div class="field"><label for="csp-img">img-src</label><input id="csp-img" class="input" value="'self' data: https:" /></div>
          </div>
          <div class="form-row-2">
            <div class="field"><label for="csp-con">connect-src</label><input id="csp-con" class="input" value="'self'" /></div>
            <div class="field"><label for="csp-frm">frame-ancestors</label><input id="csp-frm" class="input" value="'none'" /></div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="csp-xfo">X-Frame-Options</label>
              <select id="csp-xfo" class="select">
                <option value="DENY">DENY</option>
                <option value="SAMEORIGIN">SAMEORIGIN</option>
              </select>
            </div>
            <div class="field" style="align-content:end;">
              <label style="display:flex;align-items:center;gap:6px;">
                <input type="checkbox" id="csp-hsts" checked /> Enable HSTS Preload (1 Year)
              </label>
            </div>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>Server / Edge Config Export</h2>
          <div class="chip-bar">
            <button type="button" class="btn btn-primary btn-sm" id="csp-copy">Copy Config</button>
            <button type="button" class="btn btn-secondary btn-sm" id="csp-dl">Download</button>
          </div>
        </div>
        <div class="tabs-row">
          <button type="button" class="tab-btn active" data-csp-fmt="cloudflare">Cloudflare _headers</button>
          <button type="button" class="tab-btn" data-csp-fmt="nginx">Nginx</button>
          <button type="button" class="tab-btn" data-csp-fmt="vercel">vercel.json</button>
          <button type="button" class="tab-btn" data-csp-fmt="raw">CSP Header Only</button>
        </div>
        <pre id="csp-out" class="code-output" style="min-height:280px;"></pre>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);

  function render() {
    const bundle = buildSecurityHeadersBundle({
      defaultSrc: $('#csp-def').value,
      scriptSrc: $('#csp-scr').value,
      styleSrc: $('#csp-sty').value,
      imgSrc: $('#csp-img').value,
      connectSrc: $('#csp-con').value,
      frameAncestors: $('#csp-frm').value,
      xFrameOptions: $('#csp-xfo').value,
      hsts: $('#csp-hsts').checked
    });

    $('#csp-out').textContent =
      format === 'cloudflare'
        ? bundle.cloudflare
        : format === 'nginx'
          ? bundle.nginx
          : format === 'vercel'
            ? bundle.vercel
            : bundle.csp;
  }

  ['#csp-def', '#csp-scr', '#csp-sty', '#csp-img', '#csp-con', '#csp-frm', '#csp-xfo', '#csp-hsts'].forEach((id) =>
    $(id).addEventListener('input', render)
  );
  root.querySelectorAll('[data-csp-fmt]').forEach((btn) =>
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-csp-fmt]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      format = btn.getAttribute('data-csp-fmt');
      render();
    })
  );
  $('#csp-copy').addEventListener('click', (e) => copyText($('#csp-out').textContent, e.currentTarget));
  $('#csp-dl').addEventListener('click', () =>
    downloadBlob(format === 'vercel' ? 'vercel.json' : '_headers', $('#csp-out').textContent, 'text/plain')
  );

  render();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
