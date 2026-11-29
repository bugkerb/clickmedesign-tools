import { copyText, downloadBlob, escapeHtml, showToast } from '../app.js';
import { encodeIcoFromPngs, generateFaviconHtml, generateWebManifest } from '../core/favicon.mjs';

const SIZES = [16, 32, 48, 180, 192, 512];

export function mountTool(root) {
  let uploadedImage = null;
  let pngCache = {}; // size -> { bytes: Uint8Array, dataUrl: string }
  let renderSeq = 0;

  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title">
          <h2>Icon Source &amp; Studio</h2>
          <button type="button" class="btn btn-secondary btn-sm" id="fav-clear-img">Use Monogram Mode</button>
        </div>

        <div class="dropzone" id="fav-drop" style="margin-bottom:14px;padding:18px;">
          <input type="file" id="fav-file" accept="image/png,image/jpeg,image/svg+xml,image/webp" hidden />
          <strong>Drop logo image (SVG, PNG, JPG) or click to upload</strong>
          <div style="font-size:0.8rem;color:var(--muted);margin-top:4px;" id="fav-upload-status">Currently using built-in monogram studio</div>
        </div>

        <div class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label for="fav-text">Monogram / Emoji</label>
              <input id="fav-text" class="input" type="text" maxlength="4" value="CM" />
            </div>
            <div class="field">
              <label for="fav-radius">Corner Radius <span id="fav-rad-val">24%</span></label>
              <input id="fav-radius" type="range" min="0" max="50" value="24" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="fav-bg1">Gradient Start</label>
              <input id="fav-bg1" class="input" type="color" value="#10b981" style="height:40px;padding:4px;" />
            </div>
            <div class="field">
              <label for="fav-bg2">Gradient End</label>
              <input id="fav-bg2" class="input" type="color" value="#2563eb" style="height:40px;padding:4px;" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="fav-fg">Text Color</label>
              <input id="fav-fg" class="input" type="color" value="#ffffff" style="height:40px;padding:4px;" />
            </div>
            <div class="field">
              <label for="fav-pad">Padding <span id="fav-pad-val">10%</span></label>
              <input id="fav-pad" type="range" min="0" max="30" value="10" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="fav-app-name">App Name (Manifest)</label>
              <input id="fav-app-name" class="input" type="text" value="ClickMeDesign Tools" />
            </div>
            <div class="field">
              <label for="fav-short-name">Short Name</label>
              <input id="fav-short-name" class="input" type="text" value="CMD Tools" />
            </div>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>Preview &amp; Multi-Size Export</h2>
          <div class="chip-bar">
            <button type="button" class="btn btn-primary btn-sm" id="fav-dl-ico">Download favicon.ico</button>
            <button type="button" class="btn btn-secondary btn-sm" id="fav-dl-manifest">Manifest JSON</button>
          </div>
        </div>

        <div style="background:var(--bg-elevated);border:1px solid var(--border);border-radius:10px;padding:12px 14px;margin-bottom:14px;">
          <div style="font-size:0.75rem;color:var(--muted);margin-bottom:8px;">Browser Tab Preview</div>
          <div style="display:inline-flex;align-items:center;gap:8px;background:var(--surface);border:1px solid var(--border);padding:7px 14px;border-radius:8px 8px 0 0;">
            <img id="fav-tab-img" alt="Favicon 16px" width="16" height="16" style="display:block;" />
            <span id="fav-tab-title" style="font-size:0.82rem;font-weight:600;">ClickMeDesign Tools</span>
          </div>
        </div>

        <div id="fav-sizes-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-bottom:16px;"></div>

        <div class="field">
          <label>HTML &lt;head&gt; Snippet <button type="button" class="btn btn-secondary btn-sm" id="fav-copy-html">Copy HTML</button></label>
          <pre id="fav-html-code" class="code-output"></pre>
        </div>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);

  async function renderAllSizes() {
    const seq = ++renderSeq;
    const text = $('#fav-text').value || 'CM';
    const radiusPct = Number($('#fav-radius').value);
    const padPct = Number($('#fav-pad').value);
    const bg1 = $('#fav-bg1').value;
    const bg2 = $('#fav-bg2').value;
    const fg = $('#fav-fg').value;

    $('#fav-rad-val').textContent = `${radiusPct}%`;
    $('#fav-pad-val').textContent = `${padPct}%`;
    $('#fav-tab-title').textContent = $('#fav-app-name').value || 'My Web App';

    const grid = $('#fav-sizes-grid');
    const nextCache = {};
    const cards = [];

    for (const size of SIZES) {
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      const r = (size * radiusPct) / 100;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(r, 0);
      ctx.arcTo(size, 0, size, size, r);
      ctx.arcTo(size, size, 0, size, r);
      ctx.arcTo(0, size, 0, 0, r);
      ctx.arcTo(0, 0, size, 0, r);
      ctx.closePath();
      ctx.clip();

      if (uploadedImage) {
        ctx.fillStyle = bg1;
        ctx.fillRect(0, 0, size, size);
        const inset = (size * padPct) / 100;
        const drawSize = size - inset * 2;
        ctx.drawImage(uploadedImage, inset, inset, drawSize, drawSize);
      } else {
        const grad = ctx.createLinearGradient(0, 0, size, size);
        grad.addColorStop(0, bg1);
        grad.addColorStop(1, bg2);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);

        ctx.fillStyle = fg;
        const scale = text.length >= 3 ? 0.38 : text.length === 2 ? 0.46 : 0.56;
        ctx.font = `800 ${Math.max(9, Math.round(size * scale))}px Inter, -apple-system, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, size / 2, size / 2 + size * 0.03);
      }
      ctx.restore();

      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (seq !== renderSeq) return;

      const buf = new Uint8Array(await blob.arrayBuffer());
      if (seq !== renderSeq) return;

      const dataUrl = canvas.toDataURL('image/png');
      nextCache[size] = { bytes: buf, dataUrl };

      if (size === 32) {
        $('#fav-tab-img').src = dataUrl;
      }

      const card = document.createElement('div');
      card.style.cssText =
        'border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--bg-elevated);display:flex;flex-direction:column;align-items:center;gap:8px;';
      const dispSize = Math.min(size, 56);
      card.innerHTML = `
        <div class="checkerboard" style="width:64px;height:64px;border-radius:8px;display:grid;place-items:center;">
          <img src="${dataUrl}" alt="${size}x${size}" width="${dispSize}" height="${dispSize}" />
        </div>
        <div style="font-size:0.78rem;font-weight:700;">${size}x${size} PNG</div>
        <button type="button" class="btn btn-secondary btn-sm" data-dl-size="${size}">Download</button>
      `;
      card.querySelector('button').addEventListener('click', () => {
        const fname =
          size === 180
            ? 'apple-touch-icon.png'
            : size >= 192
              ? `android-chrome-${size}x${size}.png`
              : `favicon-${size}x${size}.png`;
        downloadBlob(fname, pngCache[size].bytes, 'image/png');
      });
      cards.push(card);
    }

    if (seq !== renderSeq) return;
    pngCache = nextCache;
    grid.replaceChildren(...cards);
    $('#fav-html-code').textContent = generateFaviconHtml({ themeColor: bg1 });
  }

  function handleFile(file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      uploadedImage = img;
      $('#fav-upload-status').textContent = `Loaded: ${file.name} (${img.naturalWidth}x${img.naturalHeight})`;
      renderAllSizes();
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      showToast('Could not read image file');
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }

  const drop = $('#fav-drop');
  const fileInput = $('#fav-file');
  drop.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => handleFile(e.target.files?.[0]));
  drop.addEventListener('dragover', (e) => {
    e.preventDefault();
    drop.classList.add('dragover');
  });
  drop.addEventListener('dragleave', () => drop.classList.remove('dragover'));
  drop.addEventListener('drop', (e) => {
    e.preventDefault();
    drop.classList.remove('dragover');
    handleFile(e.dataTransfer.files?.[0]);
  });

  $('#fav-clear-img').addEventListener('click', () => {
    uploadedImage = null;
    fileInput.value = '';
    $('#fav-upload-status').textContent = 'Currently using built-in monogram studio';
    renderAllSizes();
  });

  ['#fav-text', '#fav-radius', '#fav-bg1', '#fav-bg2', '#fav-fg', '#fav-pad', '#fav-app-name', '#fav-short-name'].forEach((id) =>
    $(id).addEventListener('input', renderAllSizes)
  );

  $('#fav-dl-ico').addEventListener('click', () => {
    const entries = [16, 32, 48]
      .filter((s) => pngCache[s])
      .map((s) => ({ width: s, height: s, pngBytes: pngCache[s].bytes }));
    if (entries.length === 0) return;
    const icoBytes = encodeIcoFromPngs(entries);
    downloadBlob('favicon.ico', icoBytes, 'image/x-icon');
  });

  $('#fav-dl-manifest').addEventListener('click', () => {
    const json = generateWebManifest({
      name: $('#fav-app-name').value || 'My Web App',
      shortName: $('#fav-short-name').value || 'WebApp',
      themeColor: $('#fav-bg1').value,
      backgroundColor: '#090c12'
    });
    downloadBlob('site.webmanifest', json, 'application/manifest+json');
  });

  $('#fav-copy-html').addEventListener('click', (e) =>
    copyText($('#fav-html-code').textContent, e.currentTarget)
  );

  renderAllSizes();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
