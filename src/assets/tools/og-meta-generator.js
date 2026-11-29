import { copyText, downloadBlob, escapeHtml } from '../app.js';
import { buildOgMetaTags, evaluateMetaLengths } from '../core/og-meta.mjs';

const DEFAULTS = {
  title: 'ClickMeDesign SEO Tools — Free Browser Utilities',
  description:
    'Generate OpenGraph cards, multi-size favicons, WCAG color palettes, WebP images, and Schema JSON-LD 100% locally without uploading files.',
  url: 'https://tools.clickmedesign.com',
  image: 'https://tools.clickmedesign.com/assets/og-default.png',
  siteName: 'ClickMeDesign Tools',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterSite: '@clickmedesign',
  themeColor: '#10b981'
};

export function mountTool(root) {
  let state = { ...DEFAULTS };
  let activePreview = 'google';

  root.innerHTML = `
    <div class="workspace-grid">
      <div class="panel">
        <div class="panel-title">
          <h2>Page &amp; Social Metadata</h2>
          <div class="chip-bar">
            <button type="button" class="btn btn-secondary btn-sm" id="og-reset">Reset Sample</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="field">
            <label for="og-title">Page Title <span id="og-title-count" class="status-pill status-ok">0 / 60</span></label>
            <input id="og-title" class="input" type="text" value="${escapeHtml(state.title)}" />
          </div>
          <div class="field">
            <label for="og-desc">Meta Description <span id="og-desc-count" class="status-pill status-ok">0 / 155</span></label>
            <textarea id="og-desc" class="textarea" style="min-height:84px;font-family:var(--sans);">${escapeHtml(state.description)}</textarea>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="og-url">Canonical URL</label>
              <input id="og-url" class="input" type="url" value="${escapeHtml(state.url)}" />
            </div>
            <div class="field">
              <label for="og-sitename">Site Name</label>
              <input id="og-sitename" class="input" type="text" value="${escapeHtml(state.siteName)}" />
            </div>
          </div>
          <div class="field">
            <label for="og-image">Social Image URL (1200x630 PNG/JPG)</label>
            <input id="og-image" class="input" type="url" value="${escapeHtml(state.image)}" />
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="og-type">og:type</label>
              <select id="og-type" class="select">
                <option value="website">website</option>
                <option value="article">article</option>
                <option value="product">product</option>
                <option value="profile">profile</option>
              </select>
            </div>
            <div class="field">
              <label for="og-tw-card">twitter:card</label>
              <select id="og-tw-card" class="select">
                <option value="summary_large_image">summary_large_image</option>
                <option value="summary">summary</option>
              </select>
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="og-tw-site">Twitter @handle</label>
              <input id="og-tw-site" class="input" type="text" value="${escapeHtml(state.twitterSite)}" />
            </div>
            <div class="field">
              <label for="og-theme">Theme Color</label>
              <input id="og-theme" class="input" type="text" value="${escapeHtml(state.themeColor)}" />
            </div>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <h2>Live Platform Previews</h2>
          <div class="chip-bar">
            <button type="button" class="btn btn-primary btn-sm" id="og-copy">Copy HTML</button>
            <button type="button" class="btn btn-secondary btn-sm" id="og-download">Download .html</button>
          </div>
        </div>
        <div class="tabs-row" role="tablist">
          <button type="button" class="tab-btn active" data-og-tab="google">Google SERP</button>
          <button type="button" class="tab-btn" data-og-tab="twitter">X / Twitter</button>
          <button type="button" class="tab-btn" data-og-tab="facebook">Facebook / LinkedIn</button>
          <button type="button" class="tab-btn" data-og-tab="discord">Discord Embed</button>
        </div>
        <div id="og-preview-stage" style="margin-bottom:16px;"></div>
        <div class="field">
          <label>Generated &lt;head&gt; Meta Tags</label>
          <pre id="og-code" class="code-output"></pre>
        </div>
      </div>
    </div>
  `;

  const $ = (id) => root.querySelector(id);
  const fields = {
    title: $('#og-title'),
    description: $('#og-desc'),
    url: $('#og-url'),
    siteName: $('#og-sitename'),
    image: $('#og-image'),
    ogType: $('#og-type'),
    twitterCard: $('#og-tw-card'),
    twitterSite: $('#og-tw-site'),
    themeColor: $('#og-theme')
  };

  function readState() {
    for (const [k, el] of Object.entries(fields)) {
      state[k] = el.value;
    }
  }

  function renderPreview() {
    readState();
    const len = evaluateMetaLengths(state);
    const tc = $('#og-title-count');
    tc.textContent = `${len.titleLen} / 60`;
    tc.className = `status-pill ${len.titleStatus === 'optimal' ? 'status-ok' : len.titleStatus === 'warn' ? 'status-warn' : 'status-err'}`;

    const dc = $('#og-desc-count');
    dc.textContent = `${len.descLen} / 155`;
    dc.className = `status-pill ${len.descStatus === 'optimal' ? 'status-ok' : len.descStatus === 'short' ? 'status-warn' : 'status-err'}`;

    const host = (() => {
      try {
        return new URL(state.url.startsWith('http') ? state.url : `https://${state.url}`).hostname;
      } catch {
        return 'tools.clickmedesign.com';
      }
    })();

    const title = escapeHtml(state.title || 'Untitled Page');
    const desc = escapeHtml(state.description || 'Add a concise description...');
    const imgHtml = state.image
      ? `<img src="${escapeHtml(state.image)}" alt="OG Preview" style="width:100%;height:200px;object-fit:cover;display:block;background:var(--surface-2);" onerror="this.style.display='none'" />`
      : '';

    const stage = $('#og-preview-stage');
    if (activePreview === 'google') {
      stage.innerHTML = `
        <div style="background:#fff;color:#202124;padding:16px 18px;border-radius:10px;border:1px solid var(--border);font-family:Arial,sans-serif;">
          <div style="font-size:12px;color:#4d5156;margin-bottom:4px;">https://${escapeHtml(host)}</div>
          <div style="font-size:19px;line-height:1.3;color:#1a0dab;margin-bottom:5px;font-weight:500;">${title.slice(0, 65)}</div>
          <div style="font-size:13.5px;line-height:1.45;color:#4d5156;">${desc.slice(0, 160)}</div>
        </div>`;
    } else if (activePreview === 'twitter') {
      stage.innerHTML = `
        <div style="border:1px solid var(--border-strong);border-radius:14px;overflow:hidden;background:var(--bg-elevated);">
          ${state.twitterCard === 'summary_large_image' ? imgHtml : ''}
          <div style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--muted);">${escapeHtml(host)}</div>
            <div style="font-weight:700;font-size:14.5px;margin:2px 0;">${title}</div>
            <div style="font-size:13px;color:var(--muted);">${desc.slice(0, 120)}</div>
          </div>
        </div>`;
    } else if (activePreview === 'facebook') {
      stage.innerHTML = `
        <div style="border:1px solid var(--border-strong);border-radius:8px;overflow:hidden;background:var(--bg-elevated);">
          ${imgHtml}
          <div style="padding:11px 14px;background:var(--surface-2);">
            <div style="font-size:11px;text-transform:uppercase;color:var(--muted);letter-spacing:.03em;">${escapeHtml(host)}</div>
            <div style="font-weight:700;font-size:15px;margin:3px 0;">${title}</div>
            <div style="font-size:13px;color:var(--muted);">${desc.slice(0, 110)}</div>
          </div>
        </div>`;
    } else {
      stage.innerHTML = `
        <div style="border-left:4px solid ${escapeHtml(state.themeColor || '#10b981')};background:var(--surface-2);border-radius:6px;padding:12px 14px;">
          <div style="font-size:12px;color:var(--muted);margin-bottom:4px;">${escapeHtml(state.siteName || host)}</div>
          <div style="font-weight:700;color:var(--blue-bright);margin-bottom:5px;">${title}</div>
          <div style="font-size:13px;color:var(--text-soft);margin-bottom:10px;">${desc}</div>
          ${imgHtml ? `<div style="border-radius:6px;overflow:hidden;max-width:340px;">${imgHtml}</div>` : ''}
        </div>`;
    }

    const htmlCode = buildOgMetaTags(state);
    $('#og-code').textContent = htmlCode;
  }

  Object.values(fields).forEach((el) => el.addEventListener('input', renderPreview));
  root.querySelectorAll('[data-og-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-og-tab]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activePreview = btn.getAttribute('data-og-tab');
      renderPreview();
    });
  });

  $('#og-copy').addEventListener('click', (e) => copyText($('#og-code').textContent, e.currentTarget));
  $('#og-download').addEventListener('click', () =>
    downloadBlob('meta-tags.html', $('#og-code').textContent, 'text/html')
  );
  $('#og-reset').addEventListener('click', () => {
    state = { ...DEFAULTS };
    for (const [k, el] of Object.entries(fields)) el.value = state[k];
    renderPreview();
  });

  renderPreview();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
