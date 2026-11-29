import { downloadBlob, escapeHtml, showToast } from '../app.js';
import { buildZipArchive } from '../core/zip.mjs';

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function mountTool(root) {
  let items = []; // { fileName, originalBytes, compressedBytes, dataUrl, outName, width, height, origWidth, origHeight }

  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title">
          <h2>Compression Settings &amp; Upload</h2>
          <button type="button" class="btn btn-secondary btn-sm" id="img-demo">Generate Demo Image</button>
        </div>

        <div class="dropzone" id="img-drop" style="margin-bottom:16px;">
          <input type="file" id="img-files" accept="image/png,image/jpeg,image/webp,image/gif,image/bmp" multiple hidden />
          <strong>Drop PNG, JPEG, WebP or GIF images here</strong>
          <div style="font-size:0.82rem;color:var(--muted);margin-top:6px;">
            Batch process locally via HTML5 Canvas • Zero files leave your browser
          </div>
        </div>

        <div class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label for="img-format">Target Format</label>
              <select id="img-format" class="select">
                <option value="image/webp">WebP (Smallest for Web)</option>
                <option value="image/jpeg">JPEG (Universal Photo)</option>
                <option value="image/png">PNG (Lossless / Alpha)</option>
              </select>
            </div>
            <div class="field">
              <label for="img-maxw">Max Width (px, 0 = original)</label>
              <input id="img-maxw" class="input" type="number" min="0" max="8000" value="1600" />
            </div>
          </div>
          <div class="field">
            <label for="img-quality">Compression Quality <span id="img-qual-val">82%</span></label>
            <input id="img-quality" type="range" min="10" max="100" value="82" />
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>Compressed Output Queue</h2>
          <div class="chip-bar">
            <button type="button" class="btn btn-primary btn-sm" id="img-dl-zip" disabled>Download All (.zip)</button>
            <button type="button" class="btn btn-secondary btn-sm" id="img-clear">Clear</button>
          </div>
        </div>
        <div id="img-summary" style="font-size:0.84rem;color:var(--muted);margin-bottom:12px;">
          Upload images or click "Generate Demo Image" to test compression immediately.
        </div>
        <div id="img-queue" style="display:grid;gap:10px;max-height:420px;overflow-y:auto;"></div>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);
  let sourceBlobs = []; // { name, file }
  let processSeq = 0;

  async function compressOne(entry) {
    const mime = $('#img-format').value;
    const quality = Number($('#img-quality').value) / 100;
    const maxW = Number($('#img-maxw').value || 0);
    const ext = mime === 'image/webp' ? 'webp' : mime === 'image/jpeg' ? 'jpg' : 'png';

    const url = URL.createObjectURL(entry.file);
    const img = await new Promise((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = url;
    });
    URL.revokeObjectURL(url);

    let targetW = img.naturalWidth;
    let targetH = img.naturalHeight;
    if (maxW > 0 && targetW > maxW) {
      targetH = Math.round((targetH * maxW) / targetW);
      targetW = maxW;
    }

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (mime === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, targetW, targetH);
    }
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const outBlob = await new Promise((resolve) => canvas.toBlob(resolve, mime, quality));
    const compressedBytes = new Uint8Array(await outBlob.arrayBuffer());
    const baseName = entry.name.replace(/\.[^.]+$/, '');

    return {
      fileName: entry.name,
      outName: `${baseName}.${ext}`,
      originalSize: entry.file.size,
      compressedSize: compressedBytes.length,
      compressedBytes,
      mime,
      dataUrl: canvas.toDataURL(mime, quality),
      width: targetW,
      height: targetH,
      origWidth: img.naturalWidth,
      origHeight: img.naturalHeight
    };
  }

  async function reprocessAll() {
    const seq = ++processSeq;
    $('#img-qual-val').textContent = `${$('#img-quality').value}%`;
    if (sourceBlobs.length === 0) {
      items = [];
      renderQueue();
      return;
    }
    const nextItems = [];
    for (const s of sourceBlobs) {
      const processed = await compressOne(s);
      if (seq !== processSeq) return;
      nextItems.push(processed);
    }
    if (seq !== processSeq) return;
    items = nextItems;
    renderQueue();
  }

  function renderQueue() {
    const queue = $('#img-queue');
    const zipBtn = $('#img-dl-zip');
    zipBtn.disabled = items.length === 0;

    if (items.length === 0) {
      $('#img-summary').textContent = 'Upload images or click "Generate Demo Image" to test compression immediately.';
      queue.innerHTML = '';
      return;
    }

    const totalOrig = items.reduce((s, x) => s + x.originalSize, 0);
    const totalNew = items.reduce((s, x) => s + x.compressedSize, 0);
    const savedPct = totalOrig > 0 ? Math.round(((totalOrig - totalNew) / totalOrig) * 100) : 0;

    $('#img-summary').innerHTML = `Processed <strong>${items.length}</strong> image(s): <strong>${formatBytes(totalOrig)} → ${formatBytes(totalNew)}</strong> <span class="status-pill status-ok">${savedPct >= 0 ? `-${savedPct}%` : `+${Math.abs(savedPct)}%`}</span>`;

    queue.innerHTML = items
      .map((item, idx) => {
        const diff = item.originalSize > 0 ? Math.round(((item.originalSize - item.compressedSize) / item.originalSize) * 100) : 0;
        const badgeClass = diff >= 0 ? 'status-ok' : 'status-warn';
        return `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--bg-elevated);">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${item.dataUrl}" alt="${escapeHtml(item.outName)}" style="width:48px;height:48px;object-fit:cover;border-radius:6px;flex-shrink:0;border:1px solid var(--border);" />
              <div style="min-width:0;">
                <div style="font-size:0.86rem;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(item.outName)}</div>
                <div style="font-size:0.76rem;color:var(--muted);">
                  ${item.width}x${item.height} • ${formatBytes(item.originalSize)} → ${formatBytes(item.compressedSize)}
                  <span class="status-pill ${badgeClass}" style="margin-left:4px;">${diff >= 0 ? `-${diff}%` : `+${Math.abs(diff)}%`}</span>
                </div>
              </div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-dl-img="${idx}">Save</button>
          </div>`;
      })
      .join('');

    queue.querySelectorAll('[data-dl-img]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const item = items[Number(btn.getAttribute('data-dl-img'))];
        downloadBlob(item.outName, item.compressedBytes, item.mime);
      })
    );
  }

  async function addFiles(fileList) {
    const valid = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (!valid.length) return;
    for (const f of valid) {
      sourceBlobs.push({ name: f.name, file: f });
    }
    await reprocessAll();
  }

  const drop = $('#img-drop');
  const input = $('#img-files');
  drop.addEventListener('click', () => input.click());
  input.addEventListener('change', (e) => addFiles(e.target.files));
  drop.addEventListener('dragover', (e) => {
    e.preventDefault();
    drop.classList.add('dragover');
  });
  drop.addEventListener('dragleave', () => drop.classList.remove('dragover'));
  drop.addEventListener('drop', (e) => {
    e.preventDefault();
    drop.classList.remove('dragover');
    addFiles(e.dataTransfer.files);
  });

  ['#img-format', '#img-quality', '#img-maxw'].forEach((id) =>
    $(id).addEventListener('input', reprocessAll)
  );

  $('#img-clear').addEventListener('click', () => {
    sourceBlobs = [];
    input.value = '';
    reprocessAll();
  });

  $('#img-dl-zip').addEventListener('click', () => {
    if (!items.length) return;
    const archive = buildZipArchive(
      items.map((item) => ({ name: item.outName, bytes: item.compressedBytes }))
    );
    downloadBlob('compressed-images.zip', archive, 'application/zip');
  });

  $('#img-demo').addEventListener('click', async () => {
    const c = document.createElement('canvas');
    c.width = 1200;
    c.height = 800;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 1200, 800);
    g.addColorStop(0, '#0f172a');
    g.addColorStop(0.5, '#10b981');
    g.addColorStop(1, '#3b82f6');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1200, 800);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    for (let i = 0; i < 18; i += 1) {
      ctx.beginPath();
      ctx.arc(80 + i * 65, 220 + Math.sin(i) * 140, 50 + (i % 4) * 20, 0, Math.PI * 2);
      ctx.fill();
    }
    const pngBlob = await new Promise((resolve) => c.toBlob(resolve, 'image/png'));
    const demoFile = new File([pngBlob], 'hero-banner-sample.png', { type: 'image/png' });
    await addFiles([demoFile]);
    showToast('Demo PNG generated & compressed');
  });
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
