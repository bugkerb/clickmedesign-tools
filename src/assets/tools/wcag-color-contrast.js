import { copyText, escapeHtml, showToast } from '../app.js';
import {
  autoFixContrast,
  generateColorScale,
  getContrastRatio,
  normalizeHex,
  simulateColorBlindness
} from '../core/color.mjs';

export function mountTool(root) {
  let fg = '#34d399';
  let bg = '#0b1120';
  let simMode = 'normal';

  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title">
          <h2>Foreground &amp; Background Colors</h2>
          <div class="chip-bar">
            <button type="button" class="btn btn-secondary btn-sm" id="wcag-swap">⇄ Swap</button>
            <button type="button" class="btn btn-primary btn-sm" id="wcag-fix-aa">Auto-Fix AA</button>
            <button type="button" class="btn btn-secondary btn-sm" id="wcag-fix-aaa">Auto-Fix AAA</button>
          </div>
        </div>

        <div class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label for="wcag-fg-hex">Text / Foreground</label>
              <div style="display:flex;gap:8px;">
                <input id="wcag-fg-pick" type="color" value="${fg}" style="width:48px;height:40px;border:1px solid var(--border);border-radius:8px;padding:2px;background:var(--code-bg);" />
                <input id="wcag-fg-hex" class="input" type="text" value="${fg}" style="font-family:var(--mono);" />
              </div>
            </div>
            <div class="field">
              <label for="wcag-bg-hex">Background Surface</label>
              <div style="display:flex;gap:8px;">
                <input id="wcag-bg-pick" type="color" value="${bg}" style="width:48px;height:40px;border:1px solid var(--border);border-radius:8px;padding:2px;background:var(--code-bg);" />
                <input id="wcag-bg-hex" class="input" type="text" value="${bg}" style="font-family:var(--mono);" />
              </div>
            </div>
          </div>

          <div class="field">
            <label for="wcag-sim">Color Vision Simulation</label>
            <select id="wcag-sim" class="select">
              <option value="normal">Normal Trichromacy</option>
              <option value="protanopia">Protanopia (Red-blind)</option>
              <option value="deuteranopia">Deuteranopia (Green-blind)</option>
              <option value="tritanopia">Tritanopia (Blue-blind)</option>
              <option value="achromatopsia">Achromatopsia (Monochrome)</option>
            </select>
          </div>

          <div id="wcag-preview-card" style="border-radius:12px;padding:22px;border:1px solid var(--border-strong);transition:all 0.15s;">
            <div style="font-size:1.35rem;font-weight:800;margin-bottom:6px;">Accessible Typography Headline</div>
            <p style="margin:0 0 12px;font-size:0.95rem;line-height:1.55;">
              WCAG 2.1 checks relative luminance so body copy, micro-labels, and buttons stay legible on every screen.
            </p>
            <span id="wcag-preview-pill" style="display:inline-block;padding:6px 12px;border-radius:8px;font-size:0.84rem;font-weight:700;">Primary CTA Button</span>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;padding:14px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
            <div>
              <div style="font-size:0.78rem;color:var(--muted);">Contrast Ratio</div>
              <div id="wcag-ratio" style="font-size:2rem;font-weight:800;font-family:var(--mono);">—</div>
            </div>
            <div id="wcag-badges" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"></div>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>50–950 Tailwind &amp; CSS Scale</h2>
          <div class="chip-bar">
            <button type="button" class="btn btn-primary btn-sm" id="wcag-copy-css">Copy CSS Vars</button>
            <button type="button" class="btn btn-secondary btn-sm" id="wcag-copy-tw">Copy Tailwind</button>
          </div>
        </div>
        <p style="margin:0 0 12px;font-size:0.84rem;color:var(--muted);">
          Generated from your Foreground color (<code id="wcag-scale-base"></code>). Click any swatch to set it as foreground.
        </p>
        <div id="wcag-scale-list" style="display:grid;gap:6px;margin-bottom:14px;"></div>
        <pre id="wcag-scale-code" class="code-output" style="max-height:220px;"></pre>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);

  function render() {
    const validFg = normalizeHex(fg) || '#34d399';
    const validBg = normalizeHex(bg) || '#0b1120';

    const simFg = simulateColorBlindness(validFg, simMode);
    const simBg = simulateColorBlindness(validBg, simMode);

    const card = $('#wcag-preview-card');
    card.style.background = simBg;
    card.style.color = simFg;
    const pill = $('#wcag-preview-pill');
    pill.style.background = simFg;
    pill.style.color = simBg;

    const res = getContrastRatio(validFg, validBg);
    $('#wcag-ratio').textContent = `${res.ratio}:1`;

    const badge = (label, pass) =>
      `<span class="status-pill ${pass ? 'status-ok' : 'status-err'}">${pass ? 'PASS' : 'FAIL'} ${label}</span>`;
    $('#wcag-badges').innerHTML = [
      badge('AA Normal (4.5)', res.aaNormal),
      badge('AA Large (3.0)', res.aaLarge),
      badge('AAA Normal (7.0)', res.aaaNormal),
      badge('AAA Large (4.5)', res.aaaLarge)
    ].join('');

    const scale = generateColorScale(validFg);
    $('#wcag-scale-base').textContent = validFg;
    const scaleList = $('#wcag-scale-list');
    scaleList.innerHTML = Object.entries(scale)
      .map(([step, hex]) => {
        const whiteRatio = getContrastRatio('#ffffff', hex).ratio;
        const textCol = whiteRatio >= 4.5 ? '#ffffff' : '#090c12';
        return `
          <button type="button" data-swatch="${hex}" style="display:flex;justify-content:space-between;align-items:center;padding:7px 12px;border-radius:7px;border:1px solid var(--border);background:${hex};color:${textCol};cursor:pointer;font-family:var(--mono);font-size:0.8rem;font-weight:600;">
            <span>${step}</span>
            <span>${hex}</span>
          </button>`;
      })
      .join('');

    scaleList.querySelectorAll('[data-swatch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        fg = btn.getAttribute('data-swatch');
        $('#wcag-fg-hex').value = fg;
        $('#wcag-fg-pick').value = fg;
        render();
      });
    });

    const cssVars = `:root {\n${Object.entries(scale)
      .map(([k, v]) => `  --brand-${k}: ${v};`)
      .join('\n')}\n}`;
    $('#wcag-scale-code').textContent = cssVars;
  }

  $('#wcag-fg-pick').addEventListener('input', (e) => {
    fg = e.target.value;
    $('#wcag-fg-hex').value = fg;
    render();
  });
  $('#wcag-fg-hex').addEventListener('input', (e) => {
    const n = normalizeHex(e.target.value);
    if (n) {
      fg = n;
      $('#wcag-fg-pick').value = n;
      render();
    }
  });
  $('#wcag-bg-pick').addEventListener('input', (e) => {
    bg = e.target.value;
    $('#wcag-bg-hex').value = bg;
    render();
  });
  $('#wcag-bg-hex').addEventListener('input', (e) => {
    const n = normalizeHex(e.target.value);
    if (n) {
      bg = n;
      $('#wcag-bg-pick').value = n;
      render();
    }
  });
  $('#wcag-sim').addEventListener('change', (e) => {
    simMode = e.target.value;
    render();
  });

  $('#wcag-swap').addEventListener('click', () => {
    [fg, bg] = [bg, fg];
    $('#wcag-fg-hex').value = fg;
    $('#wcag-fg-pick').value = fg;
    $('#wcag-bg-hex').value = bg;
    $('#wcag-bg-pick').value = bg;
    render();
  });

  const applyFix = (target) => {
    const fixed = autoFixContrast(fg, bg, target);
    if (!fixed) return;
    fg = fixed.fixedHex;
    $('#wcag-fg-hex').value = fg;
    $('#wcag-fg-pick').value = fg;
    render();
    showToast(fixed.changed ? `Adjusted foreground to ${fg} (${fixed.ratio}:1)` : 'Already passes!');
  };

  $('#wcag-fix-aa').addEventListener('click', () => applyFix(4.5));
  $('#wcag-fix-aaa').addEventListener('click', () => applyFix(7.0));

  $('#wcag-copy-css').addEventListener('click', (e) =>
    copyText($('#wcag-scale-code').textContent, e.currentTarget)
  );
  $('#wcag-copy-tw').addEventListener('click', (e) => {
    const scale = generateColorScale(normalizeHex(fg) || '#34d399');
    const tw = `colors: {\n  brand: ${JSON.stringify(scale, null, 4)}\n}`;
    copyText(tw, e.currentTarget);
  });

  render();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
