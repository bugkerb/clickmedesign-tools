import { copyText, downloadBlob, escapeHtml, showToast } from '../app.js';
import { buildMarkdownTable, htmlToMarkdown, parseDelimitedText } from '../core/markdown.mjs';

const SAMPLE_HTML = `<nav><a href="/">Home</a> | <a href="/pricing">Pricing</a></nav>
<article>
  <h1>Why Edge Markdown Extraction Matters</h1>
  <p>LLM pipelines waste up to <strong>75% of tokens</strong> on boilerplate HTML tags and tracking scripts.</p>
  <ul>
    <li>Strips <code>&lt;script&gt;</code>, <code>&lt;style&gt;</code>, and navigation noise</li>
    <li>Preserves <a href="https://tools.clickmedesign.com">semantic links</a> and code fences</li>
  </ul>
  <pre><code class="language-js">const res = await fetch("https://cleanpage-edge-api.workers.dev");</code></pre>
  <table>
    <tr><th>Mode</th><th>Latency</th><th>Cost</th></tr>
    <tr><td>Browser Paste</td><td>0 ms</td><td>Free</td></tr>
    <tr><td>CleanPage Edge API</td><td>~80 ms</td><td>Free Tier</td></tr>
  </table>
</article>`;

const SAMPLE_CSV = `Tool Name,Category,Runs Offline,Cost
OG Meta Generator,SEO & Meta,Yes,Free
Favicon .ICO Maker,Images & Media,Yes,Free
HTML to Markdown,Developer & Data,Yes,Free`;

export function mountTool(root) {
  let mode = 'html';
  let tableRows = parseDelimitedText(SAMPLE_CSV, 'auto');
  let tableAligns = ['left', 'left', 'center', 'right'];

  root.innerHTML = `
    <div class="tabs-row">
      <button type="button" class="tab-btn active" data-md-mode="html">HTML → Clean Markdown</button>
      <button type="button" class="tab-btn" data-md-mode="table">Markdown Table &amp; CSV/TSV Studio</button>
    </div>

    <div class="workspace-grid">
      <div class="panel" id="md-left-panel"></div>

      <div class="panel">
        <div class="panel-title">
          <h2>Clean Markdown Output</h2>
          <div class="chip-bar">
            <button type="button" class="btn btn-primary btn-sm" id="md-copy">Copy Markdown</button>
            <button type="button" class="btn btn-secondary btn-sm" id="md-download">Download .md</button>
          </div>
        </div>
        <pre id="md-output" class="code-output" style="min-height:320px;"></pre>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);

  function renderHtmlMode() {
    const left = $('#md-left-panel');
    left.innerHTML = `
      <div class="panel-title">
        <h2>Paste Raw HTML</h2>
        <div class="chip-bar">
          <label style="font-size:0.82rem;display:flex;align-items:center;gap:5px;">
            <input type="checkbox" id="md-strip-chrome" checked /> Strip nav/header/footer
          </label>
          <button type="button" class="btn btn-secondary btn-sm" id="md-load-html">Sample</button>
        </div>
      </div>
      <textarea id="md-html-in" class="textarea" style="min-height:310px;">${escapeHtml(SAMPLE_HTML)}</textarea>
    `;

    const update = () => {
      const md = htmlToMarkdown(left.querySelector('#md-html-in').value, {
        stripChrome: left.querySelector('#md-strip-chrome').checked
      });
      $('#md-output').textContent = md;
    };

    left.querySelector('#md-html-in').addEventListener('input', update);
    left.querySelector('#md-strip-chrome').addEventListener('change', update);
    left.querySelector('#md-load-html').addEventListener('click', () => {
      left.querySelector('#md-html-in').value = SAMPLE_HTML;
      update();
    });
    update();
  }

  function renderTableMode() {
    const left = $('#md-left-panel');
    const colCount = Math.max(...tableRows.map((r) => r.length), 1);
    while (tableAligns.length < colCount) tableAligns.push('left');

    left.innerHTML = `
      <div class="panel-title">
        <h2>Visual Table &amp; Spreadsheet Paste</h2>
        <div class="chip-bar">
          <button type="button" class="btn btn-secondary btn-sm" id="tbl-add-row">+ Row</button>
          <button type="button" class="btn btn-secondary btn-sm" id="tbl-add-col">+ Col</button>
        </div>
      </div>

      <div class="field" style="margin-bottom:12px;">
        <label for="tbl-csv">Import CSV / TSV (Paste from Excel or Google Sheets)</label>
        <div style="display:flex;gap:8px;">
          <textarea id="tbl-csv" class="textarea" style="min-height:76px;" placeholder="Paste CSV or tab-separated rows...">${escapeHtml(SAMPLE_CSV)}</textarea>
          <button type="button" class="btn btn-secondary btn-sm" id="tbl-import-btn" style="align-self:stretch;">Import</button>
        </div>
      </div>

      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:0.84rem;" id="tbl-grid">
          <thead>
            <tr>
              ${Array.from({ length: colCount }, (_, c) => `
                <th style="padding:4px;">
                  <select class="select" data-col-align="${c}" style="padding:4px 6px;font-size:0.76rem;">
                    <option value="left" ${tableAligns[c] === 'left' ? 'selected' : ''}>Left</option>
                    <option value="center" ${tableAligns[c] === 'center' ? 'selected' : ''}>Center</option>
                    <option value="right" ${tableAligns[c] === 'right' ? 'selected' : ''}>Right</option>
                  </select>
                </th>
              `).join('')}
            </tr>
          </thead>
          <tbody>
            ${tableRows
              .map(
                (row, rIdx) => `
                <tr>
                  ${Array.from({ length: colCount }, (_, cIdx) => `
                    <td style="padding:3px;">
                      <input class="input" type="text" data-cell-r="${rIdx}" data-cell-c="${cIdx}" value="${escapeHtml(row[cIdx] ?? '')}" style="padding:6px 8px;font-size:0.82rem;${rIdx === 0 ? 'font-weight:700;' : ''}" />
                    </td>
                  `).join('')}
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;

    const refreshOut = () => {
      $('#md-output').textContent = buildMarkdownTable(tableRows, tableAligns);
    };

    left.querySelectorAll('[data-col-align]').forEach((sel) =>
      sel.addEventListener('change', (e) => {
        tableAligns[Number(e.target.getAttribute('data-col-align'))] = e.target.value;
        refreshOut();
      })
    );
    left.querySelectorAll('[data-cell-r]').forEach((inp) =>
      inp.addEventListener('input', (e) => {
        const r = Number(e.target.getAttribute('data-cell-r'));
        const c = Number(e.target.getAttribute('data-cell-c'));
        tableRows[r][c] = e.target.value;
        refreshOut();
      })
    );
    left.querySelector('#tbl-add-row').addEventListener('click', () => {
      tableRows.push(Array(colCount).fill(''));
      renderTableMode();
    });
    left.querySelector('#tbl-add-col').addEventListener('click', () => {
      tableRows.forEach((r, idx) => r.push(idx === 0 ? `Col ${colCount + 1}` : ''));
      tableAligns.push('left');
      renderTableMode();
    });
    left.querySelector('#tbl-import-btn').addEventListener('click', () => {
      const parsed = parseDelimitedText(left.querySelector('#tbl-csv').value, 'auto');
      if (parsed.length > 0) {
        tableRows = parsed;
        renderTableMode();
        showToast(`Imported ${parsed.length} rows`);
      }
    });

    refreshOut();
  }

  root.querySelectorAll('[data-md-mode]').forEach((btn) =>
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-md-mode]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      mode = btn.getAttribute('data-md-mode');
      if (mode === 'html') renderHtmlMode();
      else renderTableMode();
    })
  );

  $('#md-copy').addEventListener('click', (e) =>
    copyText($('#md-output').textContent, e.currentTarget)
  );
  $('#md-download').addEventListener('click', () =>
    downloadBlob('converted.md', $('#md-output').textContent, 'text/markdown')
  );

  renderHtmlMode();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
