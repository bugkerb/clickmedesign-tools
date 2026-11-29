import { copyText, escapeHtml } from '../app.js';
import { CRON_PRESETS, getNextCronRuns, parseCronExpression } from '../core/cron.mjs';

export function mountTool(root) {
  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title">
          <h2>5-Field Cron Expression</h2>
          <button type="button" class="btn btn-primary btn-sm" id="cron-copy">Copy Expression</button>
        </div>

        <div class="chip-bar" style="margin-bottom:12px;">
          ${CRON_PRESETS.map((p) => `<button type="button" class="btn btn-secondary btn-sm" data-cron-preset="${escapeHtml(p.expr)}">${escapeHtml(p.label)}</button>`).join('')}
        </div>

        <div class="field" style="margin-bottom:12px;">
          <label for="cron-expr">Cron String (min hour dom month dow)</label>
          <input id="cron-expr" class="input" type="text" value="*/15 9-18 * * 1-5" style="font-family:var(--mono);font-size:1.05rem;font-weight:700;" />
        </div>

        <div class="form-row-2" style="gap:10px;">
          <div class="field"><label for="c-min">Minute (0–59)</label><input id="c-min" class="input" type="text" value="*/15" style="font-family:var(--mono);" /></div>
          <div class="field"><label for="c-hour">Hour (0–23)</label><input id="c-hour" class="input" type="text" value="9-18" style="font-family:var(--mono);" /></div>
          <div class="field"><label for="c-dom">Day of Month (1–31)</label><input id="c-dom" class="input" type="text" value="*" style="font-family:var(--mono);" /></div>
          <div class="field"><label for="c-mon">Month (1–12)</label><input id="c-mon" class="input" type="text" value="*" style="font-family:var(--mono);" /></div>
          <div class="field"><label for="c-dow">Day of Week (0–7)</label><input id="c-dow" class="input" type="text" value="1-5" style="font-family:var(--mono);" /></div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>Human Schedule &amp; Next 5 Runs (UTC)</h2>
          <span id="cron-status" class="status-pill status-ok">Valid Cron</span>
        </div>
        <div id="cron-summary" style="font-size:1.1rem;font-weight:700;padding:14px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);margin-bottom:14px;"></div>
        <div class="field">
          <label>Upcoming Executions (UTC ISO-8601)</label>
          <pre id="cron-runs" class="code-output"></pre>
        </div>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);
  const fieldIds = ['#c-min', '#c-hour', '#c-dom', '#c-mon', '#c-dow'];

  function syncFromFields() {
    $('#cron-expr').value = fieldIds.map((id) => $(id).value.trim() || '*').join(' ');
    render();
  }

  function syncToFields() {
    const parts = $('#cron-expr').value.trim().split(/\s+/);
    if (parts.length === 5) {
      fieldIds.forEach((id, i) => {
        $(id).value = parts[i];
      });
    }
    render();
  }

  function render() {
    const expr = $('#cron-expr').value;
    const parsed = parseCronExpression(expr);
    if (!parsed.ok) {
      $('#cron-status').className = 'status-pill status-err';
      $('#cron-status').textContent = 'Invalid Cron';
      $('#cron-summary').textContent = parsed.error;
      $('#cron-runs').textContent = '';
      return;
    }

    const next = getNextCronRuns(expr, 5);
    $('#cron-status').className = 'status-pill status-ok';
    $('#cron-status').textContent = 'Valid Cron';
    $('#cron-summary').textContent = parsed.summary;
    $('#cron-runs').textContent = next.runs.length
      ? next.runs.map((r, i) => `#${i + 1}  ${r}`).join('\n')
      : 'No matching run within the next 365 days.';
  }

  $('#cron-expr').addEventListener('input', syncToFields);
  fieldIds.forEach((id) => $(id).addEventListener('input', syncFromFields));
  root.querySelectorAll('[data-cron-preset]').forEach((btn) =>
    btn.addEventListener('click', () => {
      $('#cron-expr').value = btn.getAttribute('data-cron-preset');
      syncToFields();
    })
  );
  $('#cron-copy').addEventListener('click', (e) => copyText($('#cron-expr').value, e.currentTarget));

  render();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
