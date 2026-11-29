import { copyText, escapeHtml } from '../app.js';
import { REGEX_PRESETS, runRegexTest } from '../core/regex.mjs';

export function mountTool(root) {
  const initial = REGEX_PRESETS[0];

  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title">
          <h2>Pattern &amp; Test String</h2>
          <button type="button" class="btn btn-primary btn-sm" id="rx-copy-lit">Copy JS Literal</button>
        </div>

        <div class="chip-bar" style="margin-bottom:12px;">
          ${REGEX_PRESETS.map((p) => `<button type="button" class="btn btn-secondary btn-sm" data-rx-preset="${p.id}">${escapeHtml(p.label)}</button>`).join('')}
        </div>

        <div class="form-grid">
          <div style="display:grid;grid-template-columns:1fr 110px;gap:8px;">
            <div class="field">
              <label for="rx-pattern">Regular Expression</label>
              <input id="rx-pattern" class="input" type="text" value="${escapeHtml(initial.pattern)}" style="font-family:var(--mono);" />
            </div>
            <div class="field">
              <label for="rx-flags">Flags</label>
              <input id="rx-flags" class="input" type="text" value="${escapeHtml(initial.flags)}" style="font-family:var(--mono);" placeholder="gimsu" />
            </div>
          </div>

          <div class="field">
            <label for="rx-text">Test String</label>
            <textarea id="rx-text" class="textarea" style="min-height:150px;">${escapeHtml(initial.sample)}</textarea>
          </div>

          <div class="field">
            <label for="rx-replace">Replace Template (optional, supports $1, $2)</label>
            <input id="rx-replace" class="input" type="text" value="$1 [at] $2" style="font-family:var(--mono);" />
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>Live Match Highlights &amp; Capture Groups</h2>
          <span id="rx-count" class="status-pill status-ok">0 matches</span>
        </div>

        <div class="field" style="margin-bottom:14px;">
          <label>Highlighted Matches</label>
          <div id="rx-highlight" class="code-output" style="min-height:110px;"></div>
        </div>

        <div class="field" style="margin-bottom:14px;">
          <label>Extracted Matches &amp; Groups</label>
          <div id="rx-groups" style="max-height:160px;overflow-y:auto;border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--code-bg);font-family:var(--mono);font-size:0.8rem;"></div>
        </div>

        <div class="field">
          <label>Replace Preview <button type="button" class="btn btn-secondary btn-sm" id="rx-copy-rep">Copy Replaced</button></label>
          <pre id="rx-rep-out" class="code-output" style="min-height:80px;"></pre>
        </div>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);
  let lastLiteral = '';

  function render() {
    const text = $('#rx-text').value;
    const res = runRegexTest({
      pattern: $('#rx-pattern').value,
      flags: $('#rx-flags').value,
      text,
      replaceWith: $('#rx-replace').value
    });

    lastLiteral = res.literal;

    if (!res.ok) {
      $('#rx-count').className = 'status-pill status-err';
      $('#rx-count').textContent = 'Syntax Error';
      $('#rx-highlight').innerHTML = `<span style="color:var(--danger);">${escapeHtml(res.error)}</span>`;
      $('#rx-groups').textContent = '';
      $('#rx-rep-out').textContent = '';
      return;
    }

    $('#rx-count').className = `status-pill ${res.matches.length > 0 ? 'status-ok' : 'status-warn'}`;
    $('#rx-count').textContent = `${res.matches.length} match${res.matches.length === 1 ? '' : 'es'}`;

    // Build highlighted spans safely
    let html = '';
    let cursor = 0;
    for (const m of res.matches) {
      if (m.index >= cursor) {
        html += escapeHtml(text.slice(cursor, m.index));
        const body = m.match === '' ? '·' : escapeHtml(m.match);
        html += `<mark style="background:var(--accent-soft);color:var(--accent-bright);border:1px solid var(--accent);border-radius:4px;padding:0 2px;">${body}</mark>`;
        cursor = m.end;
      }
    }
    html += escapeHtml(text.slice(cursor));
    $('#rx-highlight').innerHTML = html || '<span style="color:var(--muted);">No text</span>';

    if (res.matches.length === 0) {
      $('#rx-groups').innerHTML = '<span style="color:var(--muted);">No matches found</span>';
    } else {
      $('#rx-groups').innerHTML = res.matches
        .slice(0, 40)
        .map((m, idx) => {
          const grpStr = m.groups.length
            ? ` | Groups: ${m.groups.map((g, gi) => `$${gi + 1}=${JSON.stringify(g ?? '')}`).join(', ')}`
            : '';
          const namedStr = m.namedGroups ? ` | Named: ${JSON.stringify(m.namedGroups)}` : '';
          return `<div style="padding:3px 0;border-bottom:1px solid var(--border);"><strong>#${idx + 1}</strong> [${m.index}:${m.end}] <code>${escapeHtml(m.match)}</code>${escapeHtml(grpStr + namedStr)}</div>`;
        })
        .join('');
    }

    $('#rx-rep-out').textContent = res.replaced;
  }

  root.querySelectorAll('[data-rx-preset]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const p = REGEX_PRESETS.find((x) => x.id === btn.getAttribute('data-rx-preset'));
      if (!p) return;
      $('#rx-pattern').value = p.pattern;
      $('#rx-flags').value = p.flags;
      $('#rx-text').value = p.sample;
      render();
    })
  );

  ['#rx-pattern', '#rx-flags', '#rx-text', '#rx-replace'].forEach((id) =>
    $(id).addEventListener('input', render)
  );

  $('#rx-copy-lit').addEventListener('click', (e) => copyText(lastLiteral, e.currentTarget));
  $('#rx-copy-rep').addEventListener('click', (e) => copyText($('#rx-rep-out').textContent, e.currentTarget));

  render();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
