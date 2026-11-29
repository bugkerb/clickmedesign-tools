import { copyText, downloadBlob, escapeHtml } from '../app.js';
import { formatJson, jsonToTypeScript, jsonToZod, parseJsonDetailed } from '../core/json-ts.mjs';

const SAMPLE_JSON = `{
  "service": "clickmedesign-tools",
  "version": 2,
  "freeTier": true,
  "endpoints": [
    { "path": "/tools/og-meta-generator/", "latencyMs": 12, "cache": "public" },
    { "path": "/tools/json-typescript/", "latencyMs": 9, "cache": "public", "beta": false }
  ],
  "owner": {
    "name": "Nina",
    "role": "Project CEO"
  }
}`;

export function mountTool(root) {
  let activeTab = 'formatted';
  let indentMode = 2;
  let sortKeys = false;

  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title">
          <h2>JSON Input</h2>
          <div class="chip-bar">
            <button type="button" class="btn btn-secondary btn-sm" id="jts-sample">Sample</button>
            <button type="button" class="btn btn-secondary btn-sm" id="jts-format">Format</button>
            <button type="button" class="btn btn-secondary btn-sm" id="jts-minify">Minify</button>
            <button type="button" class="btn btn-secondary btn-sm" id="jts-sort">Sort Keys</button>
          </div>
        </div>
        <textarea id="jts-input" class="textarea" style="min-height:340px;">${SAMPLE_JSON}</textarea>
        <div id="jts-status" style="margin-top:10px;font-size:0.82rem;"></div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>Output &amp; Schema Generator</h2>
          <div class="chip-bar">
            <input id="jts-root-name" class="input" type="text" value="ApiPayload" placeholder="Root Interface Name" style="width:140px;padding:5px 9px;font-size:0.8rem;" />
            <button type="button" class="btn btn-primary btn-sm" id="jts-copy">Copy</button>
            <button type="button" class="btn btn-secondary btn-sm" id="jts-download">Download</button>
          </div>
        </div>

        <div class="tabs-row">
          <button type="button" class="tab-btn active" data-jts-tab="formatted">Formatted JSON</button>
          <button type="button" class="tab-btn" data-jts-tab="ts">TypeScript Interfaces</button>
          <button type="button" class="tab-btn" data-jts-tab="zod">Zod Schema</button>
        </div>
        <pre id="jts-output" class="code-output" style="min-height:310px;"></pre>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);

  function render() {
    const raw = $('#jts-input').value;
    const parsed = parseJsonDetailed(raw);
    const statusEl = $('#jts-status');
    const outEl = $('#jts-output');

    if (!parsed.ok) {
      const loc = parsed.line ? `Line ${parsed.line}, Col ${parsed.column}: ` : '';
      statusEl.innerHTML = `<span class="status-pill status-err">Invalid JSON</span> <span style="color:var(--danger);font-family:var(--mono);">${escapeHtml(loc + parsed.error)}</span>`;
      outEl.textContent = `// Fix JSON syntax error to generate output\n// ${loc}${parsed.error}`;
      return;
    }

    const { stats } = parsed;
    statusEl.innerHTML = `<span class="status-pill status-ok">Valid JSON</span> <span style="color:var(--muted);margin-left:6px;">Type: ${stats.rootType} • Keys: ${stats.keys} • Depth: ${stats.maxDepth} • ${stats.bytes} B</span>`;

    const rootName = $('#jts-root-name').value || 'ApiPayload';
    if (activeTab === 'formatted') {
      const fmt = formatJson(raw, { indent: indentMode, sortKeys });
      outEl.textContent = fmt.output;
    } else if (activeTab === 'ts') {
      outEl.textContent = jsonToTypeScript(parsed.value, rootName);
    } else {
      outEl.textContent = jsonToZod(parsed.value, `${rootName}Schema`);
    }
  }

  $('#jts-input').addEventListener('input', render);
  $('#jts-root-name').addEventListener('input', render);

  $('#jts-format').addEventListener('click', () => {
    indentMode = 2;
    const fmt = formatJson($('#jts-input').value, { indent: 2, sortKeys });
    if (fmt.ok) $('#jts-input').value = fmt.output;
    render();
  });

  $('#jts-minify').addEventListener('click', () => {
    indentMode = 0;
    const fmt = formatJson($('#jts-input').value, { indent: 0, sortKeys });
    if (fmt.ok) $('#jts-input').value = fmt.output;
    render();
  });

  $('#jts-sort').addEventListener('click', () => {
    sortKeys = !sortKeys;
    const fmt = formatJson($('#jts-input').value, { indent: indentMode || 2, sortKeys });
    if (fmt.ok) $('#jts-input').value = fmt.output;
    render();
  });

  $('#jts-sample').addEventListener('click', () => {
    $('#jts-input').value = SAMPLE_JSON;
    indentMode = 2;
    sortKeys = false;
    render();
  });

  root.querySelectorAll('[data-jts-tab]').forEach((btn) =>
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-jts-tab]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeTab = btn.getAttribute('data-jts-tab');
      render();
    })
  );

  $('#jts-copy').addEventListener('click', (e) =>
    copyText($('#jts-output').textContent, e.currentTarget)
  );
  $('#jts-download').addEventListener('click', () => {
    const ext = activeTab === 'formatted' ? 'json' : 'ts';
    downloadBlob(`generated.${ext}`, $('#jts-output').textContent, 'text/plain');
  });

  render();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
