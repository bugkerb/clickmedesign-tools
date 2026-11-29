import { escapeHtml } from '../app.js';
import { analyzeTextStats } from '../core/text-stats.mjs';

const SAMPLE_COPY = `Technical SEO tools help frontend engineers ship faster websites. By optimizing OpenGraph metadata, compressing WebP images locally, and validating Schema JSON-LD before deployment, teams improve Core Web Vitals and organic Google click-through rates.

Every utility on ClickMeDesign Tools runs 100% inside the browser with zero server uploads.`;

export function mountTool(root) {
  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title">
          <h2>Content / Article Text</h2>
          <div class="chip-bar">
            <label style="font-size:0.8rem;display:flex;align-items:center;gap:5px;">
              <input type="checkbox" id="wc-stop" checked /> Ignore Stop Words
            </label>
            <button type="button" class="btn btn-secondary btn-sm" id="wc-clear">Clear</button>
          </div>
        </div>
        <textarea id="wc-in" class="textarea" style="min-height:300px;font-family:var(--sans);">${escapeHtml(SAMPLE_COPY)}</textarea>
      </div>

      <div class="panel">
        <div class="panel-title"><h2>Reading Metrics &amp; Keyword Density</h2></div>
        <div id="wc-metrics" style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px;"></div>
        <div class="field">
          <label>Top Terms &amp; Density (%)</label>
          <div id="wc-keywords" style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--bg-elevated);display:grid;gap:6px;max-height:240px;overflow-y:auto;"></div>
        </div>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);

  function render() {
    const res = analyzeTextStats($('#wc-in').value, { ignoreStopWords: $('#wc-stop').checked });
    const cards = [
      ['Words', res.words],
      ['Characters', res.chars],
      ['No Spaces', res.charsNoSpaces],
      ['Sentences', res.sentences],
      ['Read Time', res.readingLabel],
      ['Speak Time', res.speakingLabel]
    ];
    $('#wc-metrics').innerHTML = cards
      .map(
        ([k, v]) => `
        <div style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--bg-elevated);">
          <div style="font-size:0.74rem;color:var(--muted);">${k}</div>
          <strong style="font-size:1.15rem;font-family:var(--mono);">${v}</strong>
        </div>`
      )
      .join('');

    $('#wc-keywords').innerHTML = res.topKeywords.length
      ? res.topKeywords
          .map(
            (kw) => `
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.84rem;">
            <code>${escapeHtml(kw.term)}</code>
            <span style="color:var(--muted);font-family:var(--mono);">${kw.count}x (${kw.density}%)</span>
          </div>`
          )
          .join('')
      : '<span style="color:var(--muted);font-size:0.84rem;">Type text to compute keyword density</span>';
  }

  $('#wc-in').addEventListener('input', render);
  $('#wc-stop').addEventListener('change', render);
  $('#wc-clear').addEventListener('click', () => {
    $('#wc-in').value = '';
    render();
  });

  render();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
