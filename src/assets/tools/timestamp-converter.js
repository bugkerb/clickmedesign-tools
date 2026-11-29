import { copyText, escapeHtml } from '../app.js';
import { convertTimestamp } from '../core/timestamp.mjs';

export function mountTool(root) {
  const initialSec = Math.floor(Date.now() / 1000);

  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title">
          <h2>Unix Timestamp or ISO-8601 Date</h2>
          <button type="button" class="btn btn-secondary btn-sm" id="ts-now">Use Current Time</button>
        </div>

        <div style="padding:12px 14px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:0.82rem;color:var(--muted);">Current Unix Epoch (seconds)</span>
          <strong id="ts-live-clock" style="font-family:var(--mono);color:var(--accent-bright);">${initialSec}</strong>
        </div>

        <div class="field" style="margin-bottom:14px;">
          <label for="ts-in">Input (Epoch seconds, milliseconds, or ISO date)</label>
          <input id="ts-in" class="input" type="text" value="${initialSec}" style="font-family:var(--mono);font-size:1rem;" />
        </div>

        <div id="ts-meta" style="display:grid;gap:8px;font-size:0.84rem;"></div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>World Timezones &amp; ISO Output</h2>
          <button type="button" class="btn btn-primary btn-sm" id="ts-copy-iso">Copy ISO-8601</button>
        </div>
        <div id="ts-zones" style="display:grid;gap:8px;margin-bottom:14px;"></div>
        <pre id="ts-snippets" class="code-output"></pre>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);
  let lastIso = '';

  const timer = setInterval(() => {
    const elClock = root.querySelector('#ts-live-clock');
    if (!elClock) {
      clearInterval(timer);
      return;
    }
    elClock.textContent = String(Math.floor(Date.now() / 1000));
  }, 1000);

  function render() {
    const res = convertTimestamp($('#ts-in').value);
    if (!res.ok) {
      $('#ts-meta').innerHTML = `<span class="status-pill status-err">${escapeHtml(res.error)}</span>`;
      $('#ts-zones').innerHTML = '';
      $('#ts-snippets').textContent = '';
      return;
    }

    lastIso = res.iso;
    $('#ts-meta').innerHTML = `
      <div style="display:flex;justify-content:space-between;padding:6px 10px;border-bottom:1px solid var(--border);"><strong>Unix Seconds</strong><code>${res.seconds}</code></div>
      <div style="display:flex;justify-content:space-between;padding:6px 10px;border-bottom:1px solid var(--border);"><strong>Unix Milliseconds</strong><code>${res.milliseconds}</code></div>
      <div style="display:flex;justify-content:space-between;padding:6px 10px;border-bottom:1px solid var(--border);"><strong>Relative</strong><span>${escapeHtml(res.relative)}</span></div>
      <div style="display:flex;justify-content:space-between;padding:6px 10px;"><strong>ISO-8601</strong><code>${escapeHtml(res.iso)}</code></div>
    `;

    $('#ts-zones').innerHTML = res.zones
      .map(
        (z) => `
        <div style="display:flex;justify-content:space-between;padding:8px 12px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);font-size:0.84rem;">
          <strong>${escapeHtml(z.label)}</strong>
          <code style="font-family:var(--mono);">${escapeHtml(z.formatted)}</code>
        </div>`
      )
      .join('');

    $('#ts-snippets').textContent = [
      `// JavaScript: new Date(${res.milliseconds}).toISOString()`,
      `# Python: datetime.fromtimestamp(${res.seconds}, timezone.utc)`,
      `-- PostgreSQL: TO_TIMESTAMP(${res.seconds})`
    ].join('\n');
  }

  $('#ts-in').addEventListener('input', render);
  $('#ts-now').addEventListener('click', () => {
    $('#ts-in').value = String(Math.floor(Date.now() / 1000));
    render();
  });
  $('#ts-copy-iso').addEventListener('click', (e) => copyText(lastIso, e.currentTarget));

  render();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
