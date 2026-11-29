import { copyText, escapeHtml } from '../app.js';
import { batchSlugify, parseAndCleanUrl } from '../core/url-slug.mjs';

export function mountTool(root) {
  let mode = 'url';

  root.innerHTML = `
    <div class="tabs-row">
      <button type="button" class="tab-btn active" data-us-mode="url">URL Inspector &amp; Tracking Stripper</button>
      <button type="button" class="tab-btn" data-us-mode="slug">Batch SEO Slug Generator</button>
    </div>

    <div id="us-panel"></div>
  `;

  const panel = root.querySelector('#us-panel');

  function renderUrlMode() {
    panel.innerHTML = `
      <div class="workspace-grid">
        <div class="panel">
          <div class="panel-title">
            <h2>Input URL</h2>
            <label style="font-size:0.82rem;display:flex;align-items:center;gap:6px;">
              <input type="checkbox" id="url-strip" checked /> Strip utm_*, fbclid, gclid
            </label>
          </div>
          <textarea id="url-in" class="textarea" style="min-height:110px;">https://tools.clickmedesign.com/tools/og-meta-generator/?utm_source=twitter&utm_medium=social&fbclid=IwAR12345&ref=home#preview</textarea>
          <div class="field" style="margin-top:14px;">
            <label>Cleaned Canonical URL <button type="button" class="btn btn-primary btn-sm" id="url-copy-clean">Copy Clean URL</button></label>
            <pre id="url-clean-out" class="code-output"></pre>
          </div>
        </div>
        <div class="panel">
          <div class="panel-title"><h2>Parsed Components &amp; Query Params</h2></div>
          <div id="url-parts" style="display:grid;gap:8px;font-size:0.84rem;"></div>
        </div>
      </div>
    `;

    const update = () => {
      const res = parseAndCleanUrl(panel.querySelector('#url-in').value, {
        stripTracking: panel.querySelector('#url-strip').checked
      });
      if (!res.ok) {
        panel.querySelector('#url-clean-out').textContent = res.error;
        panel.querySelector('#url-parts').innerHTML = '';
        return;
      }
      panel.querySelector('#url-clean-out').textContent = res.cleanedUrl;
      const rows = [
        ['Protocol', res.protocol],
        ['Host', res.host],
        ['Path', res.pathname],
        ['Hash', res.hash || '(none)']
      ];
      const paramRows = res.params.map(
        (p) =>
          `<div style="display:flex;justify-content:space-between;gap:8px;padding:6px 10px;border-radius:6px;background:var(--bg-elevated);border:1px solid var(--border);font-family:var(--mono);font-size:0.78rem;">
            <span><strong>${escapeHtml(p.key)}</strong> = ${escapeHtml(p.value)}</span>
            ${p.isTracker ? '<span class="status-pill status-warn">Tracker</span>' : '<span class="status-pill status-ok">Keep</span>'}
          </div>`
      );
      panel.querySelector('#url-parts').innerHTML =
        rows
          .map(
            ([k, v]) =>
              `<div style="display:flex;justify-content:space-between;padding:6px 10px;border-bottom:1px solid var(--border);"><strong>${k}</strong><code>${escapeHtml(v)}</code></div>`
          )
          .join('') +
        `<strong style="margin-top:8px;">Query Parameters (${res.params.length})</strong>` +
        (paramRows.length ? paramRows.join('') : '<span style="color:var(--muted);">No query parameters</span>');
    };

    panel.querySelector('#url-in').addEventListener('input', update);
    panel.querySelector('#url-strip').addEventListener('change', update);
    panel.querySelector('#url-copy-clean').addEventListener('click', (e) =>
      copyText(panel.querySelector('#url-clean-out').textContent, e.currentTarget)
    );
    update();
  }

  function renderSlugMode() {
    panel.innerHTML = `
      <div class="workspace-grid">
        <div class="panel">
          <div class="panel-title">
            <h2>Headlines / Titles (One per Line)</h2>
            <label style="font-size:0.82rem;display:flex;align-items:center;gap:6px;">
              <input type="checkbox" id="slug-stop" checked /> Remove English Stop Words
            </label>
          </div>
          <textarea id="slug-in" class="textarea" style="min-height:220px;font-family:var(--sans);">How to Optimize OpenGraph Images for Google &amp; X!
The Complete Guide to WebP vs PNG in 2026
10 Free Client-Side SEO Tools for Developers</textarea>
        </div>
        <div class="panel">
          <div class="panel-title">
            <h2>Generated SEO Slugs</h2>
            <button type="button" class="btn btn-primary btn-sm" id="slug-copy">Copy All Slugs</button>
          </div>
          <pre id="slug-out" class="code-output" style="min-height:220px;"></pre>
        </div>
      </div>
    `;

    const update = () => {
      const items = batchSlugify(panel.querySelector('#slug-in').value, {
        removeStopWords: panel.querySelector('#slug-stop').checked
      });
      panel.querySelector('#slug-out').textContent = items.map((x) => x.slug).join('\n');
    };
    panel.querySelector('#slug-in').addEventListener('input', update);
    panel.querySelector('#slug-stop').addEventListener('change', update);
    panel.querySelector('#slug-copy').addEventListener('click', (e) =>
      copyText(panel.querySelector('#slug-out').textContent, e.currentTarget)
    );
    update();
  }

  root.querySelectorAll('[data-us-mode]').forEach((btn) =>
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-us-mode]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      mode = btn.getAttribute('data-us-mode');
      if (mode === 'url') renderUrlMode();
      else renderSlugMode();
    })
  );

  renderUrlMode();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
