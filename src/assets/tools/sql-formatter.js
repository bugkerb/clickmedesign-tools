import { copyText } from '../app.js';
import { formatSql, minifySql } from '../core/sql.mjs';

const SAMPLE_SQL = `select u.id, u.email, count(o.id) as total_orders, sum(o.amount) as revenue from users u inner join orders o on o.user_id = u.id where u.status = 'active' and o.created_at >= '2026-01-01' group by u.id, u.email order by revenue desc limit 50;`;

export function mountTool(root) {
  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title">
          <h2>SQL Query Input</h2>
          <div class="chip-bar">
            <label style="font-size:0.82rem;display:flex;align-items:center;gap:5px;">
              <input type="checkbox" id="sql-upper" checked /> UPPERCASE Keywords
            </label>
            <button type="button" class="btn btn-secondary btn-sm" id="sql-sample">Sample</button>
          </div>
        </div>
        <textarea id="sql-in" class="textarea" style="min-height:280px;">${SAMPLE_SQL}</textarea>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>Formatted SQL</h2>
          <div class="chip-bar">
            <button type="button" class="btn btn-secondary btn-sm" id="sql-fmt-btn">Beautify</button>
            <button type="button" class="btn btn-secondary btn-sm" id="sql-min-btn">Minify</button>
            <button type="button" class="btn btn-primary btn-sm" id="sql-copy">Copy SQL</button>
          </div>
        </div>
        <pre id="sql-out" class="code-output" style="min-height:280px;"></pre>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);
  let minified = false;

  function render() {
    const raw = $('#sql-in').value;
    $('#sql-out').textContent = minified
      ? minifySql(raw)
      : formatSql(raw, { uppercase: $('#sql-upper').checked });
  }

  $('#sql-in').addEventListener('input', render);
  $('#sql-upper').addEventListener('change', () => {
    minified = false;
    render();
  });
  $('#sql-fmt-btn').addEventListener('click', () => {
    minified = false;
    render();
  });
  $('#sql-min-btn').addEventListener('click', () => {
    minified = true;
    render();
  });
  $('#sql-sample').addEventListener('click', () => {
    $('#sql-in').value = SAMPLE_SQL;
    minified = false;
    render();
  });
  $('#sql-copy').addEventListener('click', (e) => copyText($('#sql-out').textContent, e.currentTarget));

  render();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
