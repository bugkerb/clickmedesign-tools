import { copyText, downloadBlob } from '../app.js';
import { csvToJsonArray, jsonArrayToCsv, jsonToYaml } from '../core/json-csv-yaml.mjs';

const SAMPLE_JSON = `[
  { "tool": "OG Meta Preview", "category": "SEO & Meta", "free": true, "latencyMs": 12 },
  { "tool": "Favicon ICO Maker", "category": "Images & Media", "free": true, "latencyMs": 18 },
  { "tool": "CleanPage Edge API", "category": "Developer & Data", "free": true, "latencyMs": 75 }
]`;

export function mountTool(root) {
  let outMode = 'csv';

  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title">
          <h2 id="jcy-in-label">Input (JSON Array or CSV)</h2>
          <button type="button" class="btn btn-secondary btn-sm" id="jcy-sample">Reset Sample</button>
        </div>
        <textarea id="jcy-in" class="textarea" style="min-height:290px;">${SAMPLE_JSON}</textarea>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>Converted Output</h2>
          <div class="chip-bar">
            <button type="button" class="btn btn-primary btn-sm" id="jcy-copy">Copy Output</button>
            <button type="button" class="btn btn-secondary btn-sm" id="jcy-dl">Download File</button>
          </div>
        </div>
        <div class="tabs-row">
          <button type="button" class="tab-btn active" data-jcy-mode="csv">JSON → CSV</button>
          <button type="button" class="tab-btn" data-jcy-mode="yaml">JSON → YAML</button>
          <button type="button" class="tab-btn" data-jcy-mode="json">CSV → JSON</button>
        </div>
        <pre id="jcy-out" class="code-output" style="min-height:260px;"></pre>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);

  function render() {
    const raw = $('#jcy-in').value;
    if (outMode === 'csv') {
      const res = jsonArrayToCsv(raw);
      $('#jcy-out').textContent = res.ok ? res.csv : res.error;
    } else if (outMode === 'yaml') {
      try {
        $('#jcy-out').textContent = jsonToYaml(JSON.parse(raw));
      } catch (err) {
        $('#jcy-out').textContent = `Invalid JSON: ${err.message}`;
      }
    } else {
      $('#jcy-out').textContent = csvToJsonArray(raw).json;
    }
  }

  root.querySelectorAll('[data-jcy-mode]').forEach((btn) =>
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-jcy-mode]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      outMode = btn.getAttribute('data-jcy-mode');
      if (outMode === 'json' && $('#jcy-in').value.trim().startsWith('[')) {
        const csv = jsonArrayToCsv($('#jcy-in').value);
        if (csv.ok) $('#jcy-in').value = csv.csv;
      } else if (outMode !== 'json' && !$('#jcy-in').value.trim().startsWith('[') && !$('#jcy-in').value.trim().startsWith('{')) {
        $('#jcy-in').value = csvToJsonArray($('#jcy-in').value).json;
      }
      render();
    })
  );

  $('#jcy-in').addEventListener('input', render);
  $('#jcy-sample').addEventListener('click', () => {
    $('#jcy-in').value = SAMPLE_JSON;
    render();
  });
  $('#jcy-copy').addEventListener('click', (e) => copyText($('#jcy-out').textContent, e.currentTarget));
  $('#jcy-dl').addEventListener('click', () => {
    const ext = outMode === 'csv' ? 'csv' : outMode === 'yaml' ? 'yaml' : 'json';
    const content = outMode === 'csv' ? `\uFEFF${$('#jcy-out').textContent}` : $('#jcy-out').textContent;
    downloadBlob(`converted.${ext}`, content, 'text/plain;charset=utf-8');
  });

  render();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
