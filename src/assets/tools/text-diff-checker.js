import { copyText, escapeHtml } from '../app.js';
import { computeLineDiff } from '../core/diff.mjs';

const LEFT_SAMPLE = `server {
  listen 80;
  server_name tools.clickmedesign.com;
  gzip on;
  add_header X-Frame-Options "SAMEORIGIN";
}`;

const RIGHT_SAMPLE = `server {
  listen 443 ssl http2;
  server_name tools.clickmedesign.com;
  brotli on;
  add_header X-Frame-Options "DENY";
  add_header X-Content-Type-Options "nosniff";
}`;

export function mountTool(root) {
  root.innerHTML = `
    <div class="workspace-grid" style="margin-bottom:18px;">
      <div class="panel">
        <div class="panel-title"><h2>Original Text / Code</h2></div>
        <textarea id="diff-a" class="textarea" style="min-height:190px;">${escapeHtml(LEFT_SAMPLE)}</textarea>
      </div>
      <div class="panel">
        <div class="panel-title">
          <h2>Modified Text / Code</h2>
          <label style="font-size:0.8rem;display:flex;align-items:center;gap:5px;">
            <input type="checkbox" id="diff-ws" /> Ignore Whitespace
          </label>
        </div>
        <textarea id="diff-b" class="textarea" style="min-height:190px;">${escapeHtml(RIGHT_SAMPLE)}</textarea>
      </div>
    </div>

    <div class="panel">
      <div class="panel-title">
        <h2>Line-by-Line Diff Result</h2>
        <div class="chip-bar">
          <span id="diff-stats" class="status-pill status-ok">+0 / -0</span>
          <button type="button" class="btn btn-primary btn-sm" id="diff-copy-patch">Copy .patch</button>
        </div>
      </div>
      <div id="diff-view" style="font-family:var(--mono);font-size:0.82rem;border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--code-bg);"></div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);
  let lastPatch = '';

  function render() {
    const res = computeLineDiff($('#diff-a').value, $('#diff-b').value, {
      ignoreWhitespace: $('#diff-ws').checked
    });
    lastPatch = res.patch;
    $('#diff-stats').textContent = `+${res.added} added • -${res.removed} removed • ${res.unchanged} unchanged`;

    $('#diff-view').innerHTML = res.hunks
      .map((h) => {
        const bg =
          h.type === 'add'
            ? 'rgba(16, 185, 129, 0.14)'
            : h.type === 'del'
              ? 'rgba(239, 68, 68, 0.14)'
              : 'transparent';
        const mark = h.type === 'add' ? '+' : h.type === 'del' ? '-' : ' ';
        const col =
          h.type === 'add'
            ? 'var(--accent-bright)'
            : h.type === 'del'
              ? 'var(--danger)'
              : 'var(--text-soft)';
        return `<div style="display:grid;grid-template-columns:42px 42px 22px 1fr;gap:4px;padding:3px 10px;background:${bg};color:${col};border-bottom:1px solid color-mix(in srgb,var(--border) 40%,transparent);white-space:pre-wrap;word-break:break-word;">
          <span style="color:var(--muted);">${h.lineA ?? ''}</span>
          <span style="color:var(--muted);">${h.lineB ?? ''}</span>
          <strong>${mark}</strong>
          <span>${escapeHtml(h.text)}</span>
        </div>`;
      })
      .join('');
  }

  ['#diff-a', '#diff-b', '#diff-ws'].forEach((id) => $(id).addEventListener('input', render));
  $('#diff-copy-patch').addEventListener('click', (e) => copyText(lastPatch, e.currentTarget));

  render();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
