import { copyText } from '../app.js';
import { decodeHtmlEntities, encodeHtmlEntities } from '../core/entities.mjs';

export function mountTool(root) {
  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title">
          <h2>Raw Text / HTML Snippet</h2>
          <label style="font-size:0.8rem;display:flex;align-items:center;gap:5px;">
            <input type="checkbox" id="ent-ascii" /> Encode Non-ASCII (Hex)
          </label>
        </div>
        <textarea id="ent-plain" class="textarea" style="min-height:220px;">&lt;meta title="ClickMeDesign &amp; SEO Tools — 2026™" /&gt; ©</textarea>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>HTML Entities Output (Bidirectional)</h2>
          <button type="button" class="btn btn-primary btn-sm" id="ent-copy">Copy Encoded</button>
        </div>
        <textarea id="ent-encoded" class="textarea" style="min-height:220px;"></textarea>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);

  function syncEncode() {
    $('#ent-encoded').value = encodeHtmlEntities($('#ent-plain').value, {
      encodeAllNonAscii: $('#ent-ascii').checked
    });
  }

  function syncDecode() {
    $('#ent-plain').value = decodeHtmlEntities($('#ent-encoded').value);
  }

  $('#ent-plain').value = '<meta title="ClickMeDesign & SEO Tools — 2026™" /> ©';
  $('#ent-plain').addEventListener('input', syncEncode);
  $('#ent-ascii').addEventListener('change', syncEncode);
  $('#ent-encoded').addEventListener('input', syncDecode);
  $('#ent-copy').addEventListener('click', (e) => copyText($('#ent-encoded').value, e.currentTarget));

  syncEncode();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
