import { copyText, downloadBlob, escapeHtml } from '../app.js';
import { buildRobotsTxt, buildSchemaJsonLd } from '../core/robots-schema.mjs';

export function mountTool(root) {
  let mode = 'robots';
  let faqItems = [
    { q: 'Are these SEO tools completely free?', a: 'Yes, all utilities run 100% client-side in your browser with no fees or rate limits.' },
    { q: 'Do you store submitted URLs or schemas?', a: 'No. Everything is generated in browser memory.' }
  ];

  root.innerHTML = `
    <div class="tabs-row">
      <button type="button" class="tab-btn active" data-rs-mode="robots">Robots.txt Generator</button>
      <button type="button" class="tab-btn" data-rs-mode="schema">Schema.org JSON-LD Builder</button>
    </div>

    <div class="workspace-grid">
      <div class="panel" id="rs-left"></div>
      <div class="panel">
        <div class="panel-title">
          <h2 id="rs-out-title">Generated robots.txt</h2>
          <div class="chip-bar">
            <button type="button" class="btn btn-primary btn-sm" id="rs-copy">Copy Output</button>
            <button type="button" class="btn btn-secondary btn-sm" id="rs-download">Download</button>
          </div>
        </div>
        <pre id="rs-output" class="code-output" style="min-height:320px;"></pre>
      </div>
    </div>
  `;

  const $ = (s) => root.querySelector(s);

  function renderRobots() {
    $('#rs-out-title').textContent = 'Generated robots.txt';
    const left = $('#rs-left');
    left.innerHTML = `
      <div class="panel-title"><h2>Crawler &amp; AI Bot Rules</h2></div>
      <div class="form-grid">
        <div class="form-row-2">
          <div class="field">
            <label for="rb-access">Default Crawl Access</label>
            <select id="rb-access" class="select">
              <option value="allow">Allow All Crawlers</option>
              <option value="disallow">Disallow Entire Site (Staging)</option>
            </select>
          </div>
          <div class="field">
            <label for="rb-ai">AI Bot Policy</label>
            <select id="rb-ai" class="select">
              <option value="allow">Allow AI Search &amp; Training</option>
              <option value="block-training">Block AI Training (GPTBot, ClaudeBot, CCBot)</option>
              <option value="block-all-ai">Block All AI Crawlers</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label for="rb-sitemap">Sitemap XML URL</label>
          <input id="rb-sitemap" class="input" type="url" value="https://tools.clickmedesign.com/sitemap.xml" />
        </div>
        <div class="form-row-2">
          <div class="field">
            <label for="rb-disallow">Disallowed Paths (one per line)</label>
            <textarea id="rb-disallow" class="textarea" style="min-height:110px;">/admin/\n/private/\n/api/internal/</textarea>
          </div>
          <div class="field">
            <label for="rb-delay">Crawl-Delay (seconds, optional)</label>
            <input id="rb-delay" class="input" type="number" min="0" max="60" placeholder="Leave blank for default" />
          </div>
        </div>
      </div>`;

    const update = () => {
      const txt = buildRobotsTxt({
        allowAll: left.querySelector('#rb-access').value === 'allow',
        aiPolicy: left.querySelector('#rb-ai').value,
        sitemapUrl: left.querySelector('#rb-sitemap').value,
        disallowPaths: left.querySelector('#rb-disallow').value.split('\n'),
        crawlDelay: left.querySelector('#rb-delay').value
      });
      $('#rs-output').textContent = txt;
    };

    left.querySelectorAll('input,select,textarea').forEach((el) => el.addEventListener('input', update));
    update();
  }

  function renderSchema() {
    $('#rs-out-title').textContent = 'Generated JSON-LD <script>';
    const left = $('#rs-left');
    left.innerHTML = `
      <div class="panel-title"><h2>Schema.org Type &amp; Fields</h2></div>
      <div class="form-grid">
        <div class="field">
          <label for="sc-type">Schema Type</label>
          <select id="sc-type" class="select">
            <option value="WebApplication">WebApplication (SaaS / Tool)</option>
            <option value="FAQPage">FAQPage (Rich Snippets)</option>
            <option value="Article">Article / Blog Post</option>
            <option value="Product">Product + Offer</option>
            <option value="Organization">Organization</option>
          </select>
        </div>
        <div id="sc-fields" class="form-grid"></div>
      </div>`;

    const typeSel = left.querySelector('#sc-type');
    const fieldsEl = left.querySelector('#sc-fields');

    const renderFields = () => {
      const type = typeSel.value;
      if (type === 'FAQPage') {
        fieldsEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:0.86rem;">Questions &amp; Answers</strong>
            <button type="button" class="btn btn-secondary btn-sm" id="sc-add-faq">+ Add Q&amp;A</button>
          </div>
          ${faqItems
            .map(
              (f, i) => `
            <div style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--bg-elevated);display:grid;gap:6px;">
              <input class="input" type="text" data-faq-q="${i}" value="${escapeHtml(f.q)}" placeholder="Question" />
              <textarea class="textarea" style="min-height:60px;font-family:var(--sans);" data-faq-a="${i}" placeholder="Answer">${escapeHtml(f.a)}</textarea>
            </div>`
            )
            .join('')}
        `;
        fieldsEl.querySelector('#sc-add-faq').addEventListener('click', () => {
          faqItems.push({ q: 'New question?', a: 'Concise factual answer.' });
          renderFields();
        });
        fieldsEl.querySelectorAll('[data-faq-q]').forEach((el) =>
          el.addEventListener('input', (e) => {
            faqItems[Number(e.target.getAttribute('data-faq-q'))].q = e.target.value;
            updateOutput();
          })
        );
        fieldsEl.querySelectorAll('[data-faq-a]').forEach((el) =>
          el.addEventListener('input', (e) => {
            faqItems[Number(e.target.getAttribute('data-faq-a'))].a = e.target.value;
            updateOutput();
          })
        );
      } else {
        fieldsEl.innerHTML = `
          <div class="field">
            <label for="sc-name">Name / Headline</label>
            <input id="sc-name" class="input" type="text" value="ClickMeDesign SEO Tools" />
          </div>
          <div class="field">
            <label for="sc-url">Canonical URL</label>
            <input id="sc-url" class="input" type="url" value="https://tools.clickmedesign.com/" />
          </div>
          <div class="field">
            <label for="sc-desc">Description</label>
            <textarea id="sc-desc" class="textarea" style="min-height:76px;font-family:var(--sans);">Free client-side design, SEO, and developer tools built for speed.</textarea>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label for="sc-extra">Price / Author / Brand</label>
              <input id="sc-extra" class="input" type="text" value="0" />
            </div>
            <div class="field">
              <label for="sc-cat">Category / Currency</label>
              <input id="sc-cat" class="input" type="text" value="DeveloperApplication" />
            </div>
          </div>
        `;
        fieldsEl.querySelectorAll('input,textarea').forEach((el) => el.addEventListener('input', updateOutput));
      }
      updateOutput();
    };

    const updateOutput = () => {
      const type = typeSel.value;
      const data =
        type === 'FAQPage'
          ? { faqs: faqItems }
          : {
              name: fieldsEl.querySelector('#sc-name')?.value,
              headline: fieldsEl.querySelector('#sc-name')?.value,
              url: fieldsEl.querySelector('#sc-url')?.value,
              description: fieldsEl.querySelector('#sc-desc')?.value,
              price: fieldsEl.querySelector('#sc-extra')?.value,
              author: fieldsEl.querySelector('#sc-extra')?.value,
              brand: fieldsEl.querySelector('#sc-extra')?.value,
              applicationCategory: fieldsEl.querySelector('#sc-cat')?.value
            };
      $('#rs-output').textContent = buildSchemaJsonLd(type, data).scriptTag;
    };

    typeSel.addEventListener('change', renderFields);
    renderFields();
  }

  root.querySelectorAll('[data-rs-mode]').forEach((btn) =>
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-rs-mode]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      mode = btn.getAttribute('data-rs-mode');
      if (mode === 'robots') renderRobots();
      else renderSchema();
    })
  );

  $('#rs-copy').addEventListener('click', (e) => copyText($('#rs-output').textContent, e.currentTarget));
  $('#rs-download').addEventListener('click', () =>
    downloadBlob(
      mode === 'robots' ? 'robots.txt' : 'schema-jsonld.html',
      $('#rs-output').textContent,
      'text/plain'
    )
  );

  renderRobots();
}

const el = document.getElementById('tool-mount');
if (el) mountTool(el);
