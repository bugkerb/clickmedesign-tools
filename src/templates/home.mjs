import { GUIDES } from '../config/guides.mjs';
import { MONETIZATION } from '../config/monetization.mjs';
import { SITE } from '../config/site.mjs';
import { TOOL_CATEGORIES, TOOLS } from '../config/tools.mjs';
import { escapeHtml, renderLayout } from './layout.mjs';

export function renderToolCards(tools = TOOLS) {
  return tools
    .map(
      (t) => `
      <a class="tool-card" href="/tools/${t.slug}/" data-tool-card data-cat="${escapeHtml(t.category)}" data-search="${escapeHtml(`${t.name} ${t.shortName} ${t.category} ${t.keywords} ${t.tagline}`)}">
        <div>
          <div class="tool-card-top">
            <span class="cat-pill">${escapeHtml(t.category)}</span>
            <span class="badge-mono">${escapeHtml(t.badge)}</span>
          </div>
          <h2>${escapeHtml(t.shortName)}</h2>
          <p>${escapeHtml(t.tagline)}</p>
        </div>
        <span class="tool-card-cta">Open Tool →</span>
      </a>`
    )
    .join('\n');
}

export function renderHomePage() {
  const jsonLdBlocks = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE.name,
      url: `${SITE.baseUrl}/`,
      description: SITE.description,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE.baseUrl}/tools/?q={search_term_string}`,
        'query-input': 'required name=search_term_string'
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: SITE.name,
      url: `${SITE.baseUrl}/`,
      description: SITE.description,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: TOOLS.map((t, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: t.name,
          url: `${SITE.baseUrl}/tools/${t.slug}/`
        }))
      }
    }
  ];

  const bodyHtml = `
    <section class="hero">
      <div class="wrap">
        <div class="pill">⚡ ${TOOLS.length} Free Browser Tools • Zero Server Uploads</div>
        <h1>Fast Web, Design &amp; Technical SEO Tools That Run 100% Locally</h1>
        <p class="lead">
          OpenGraph cards, real multi-size .ico favicons, WCAG contrast auto-fixers, WebP compression, JSON-to-TypeScript, QR/UTM builders, and JSON-LD generators — instant execution in your browser.
        </p>

        <div class="hub-search-wrap">
          <span class="hub-search-icon" aria-hidden="true">⌕</span>
          <input id="hub-search" class="hub-search" type="search" placeholder="Search ${TOOLS.length} tools (e.g. favicon, contrast, webp, markdown, regex, json)..." aria-label="Search tools" />
        </div>

        <div class="filter-tabs" role="tablist" aria-label="Tool categories">
          ${TOOL_CATEGORIES.map(
            (cat, idx) =>
              `<button type="button" class="filter-tab ${idx === 0 ? 'active' : ''}" data-cat-filter="${escapeHtml(cat.id)}">${escapeHtml(cat.label)}</button>`
          ).join('\n          ')}
        </div>

        <div class="trust-strip">
          <div class="trust-item">
            <strong>100% Client-Side</strong>
            <span>Images, tokens &amp; JSON never leave your device.</span>
          </div>
          <div class="trust-item">
            <strong>Zero Logins or Limits</strong>
            <span>No paywalls, watermarks, or daily quota caps.</span>
          </div>
          <div class="trust-item">
            <strong>Edge-Fast Delivery</strong>
            <span>Static assets served globally via Cloudflare Pages.</span>
          </div>
          <div class="trust-item">
            <strong>Production Exports</strong>
            <span>Real binary .ico, ZIP, TypeScript, SVG &amp; JSON-LD.</span>
          </div>
        </div>
      </div>
    </section>

    <section class="wrap">
      <div class="tools-grid" id="hub-tools-grid">
        ${renderToolCards(TOOLS)}
      </div>
      <div id="hub-empty" style="display:none;text-align:center;padding:36px;border:1px dashed var(--border);border-radius:12px;color:var(--muted);">
        No matching tool found. Try clearing your search filter.
      </div>
    </section>

    <section class="wrap" style="margin-top:24px;">
      <div class="seo-box" style="margin-bottom:24px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <h2 style="margin:0;">Technical SEO &amp; Engineering Cheat Sheets</h2>
          <a href="/guides/" class="btn btn-secondary btn-sm">View All Guides →</a>
        </div>
        <div class="related-grid">
          ${GUIDES.map(
            (g) => `
            <a class="related-card" href="/guides/${g.slug}/">
              <strong>${escapeHtml(g.shortTitle)}</strong>
              <span>${escapeHtml(g.summary)}</span>
            </a>`
          ).join('')}
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;">
        <div class="synergy-banner" style="margin-top:0;">
          <div>
            <span class="badge-mono">${escapeHtml(SITE.portfolio.cleanpage.badge)}</span>
            <h3>${escapeHtml(SITE.portfolio.cleanpage.name)}</h3>
            <p>${escapeHtml(SITE.portfolio.cleanpage.description)}</p>
          </div>
          <a class="btn btn-primary" href="${escapeHtml(SITE.portfolio.cleanpage.utmBase)}&utm_campaign=home_synergy" target="_blank" rel="noopener noreferrer">${escapeHtml(SITE.portfolio.cleanpage.ctaLabel)}</a>
        </div>

        <div class="synergy-banner" style="margin-top:0;">
          <div>
            <span class="badge-mono">${escapeHtml(SITE.portfolio.mailcheck.badge)}</span>
            <h3>${escapeHtml(SITE.portfolio.mailcheck.name)}</h3>
            <p>${escapeHtml(SITE.portfolio.mailcheck.description)}</p>
          </div>
          <a class="btn btn-primary" href="${escapeHtml(SITE.portfolio.mailcheck.utmBase)}&utm_campaign=home_synergy" target="_blank" rel="noopener noreferrer">${escapeHtml(SITE.portfolio.mailcheck.ctaLabel)}</a>
        </div>

        <div class="synergy-banner" style="margin-top:0;">
          <div>
            <span class="badge-mono">${escapeHtml(SITE.portfolio.netintel.badge)}</span>
            <h3>${escapeHtml(SITE.portfolio.netintel.name)}</h3>
            <p>${escapeHtml(SITE.portfolio.netintel.description)}</p>
          </div>
          <a class="btn btn-primary" href="${escapeHtml(SITE.portfolio.netintel.utmBase)}&utm_campaign=home_synergy" target="_blank" rel="noopener noreferrer">${escapeHtml(SITE.portfolio.netintel.ctaLabel)}</a>
        </div>

        <div class="synergy-banner" style="margin-top:0;">
          <div>
            <span class="badge-mono">${escapeHtml(SITE.portfolio.apify.badge)}</span>
            <h3>${escapeHtml(SITE.portfolio.apify.name)}</h3>
            <p>${escapeHtml(SITE.portfolio.apify.description)}</p>
          </div>
          <a class="btn btn-blue" href="${escapeHtml(SITE.portfolio.apify.utmBase)}&utm_campaign=home_synergy" target="_blank" rel="noopener noreferrer">${escapeHtml(SITE.portfolio.apify.ctaLabel)}</a>
        </div>
      </div>
      <div class="seo-box" style="margin-top:22px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <h2 style="margin:0;">Offline Privacy Finance &amp; Seller Tools (0 Bytes Uploaded)</h2>
          <span class="badge-mono">100% Client-Side</span>
        </div>
        <div class="related-grid">
          ${SITE.privacyFinanceTools
            .map(
              (item) => `
            <a class="related-card" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
              <strong>${escapeHtml(item.name)} ↗</strong>
              <span>${escapeHtml(item.description)}</span>
            </a>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="wrap" style="margin-top:26px;">
      <div class="affiliate-panel" data-affiliate-module="true">
        <div class="affiliate-head">
          <h3>Recommended Hosting, Domains &amp; Design Stack</h3>
          <span class="ad-slot-label">Partner Links</span>
        </div>
        <div class="affiliate-cards">
          ${MONETIZATION.affiliates.map(
            (aff) => `
            <div class="aff-card">
              <div>
                <span class="badge-mono">${escapeHtml(aff.badge)}</span>
                <strong style="margin-top:6px;">${escapeHtml(aff.name)}</strong>
                <p>${escapeHtml(aff.pitch)}</p>
              </div>
              <a class="btn btn-secondary btn-sm" href="${escapeHtml(aff.url)}" target="_blank" rel="sponsored noopener noreferrer">${escapeHtml(aff.cta)} →</a>
            </div>`
          ).join('')}
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: `${SITE.name} — ${TOOLS.length} Free Client-Side Web, Design & Technical SEO Utilities`,
    description:
      `Free browser-based web developer, UI designer, and SEO utilities (${TOOLS.length} tools): OG Meta preview, binary .ico favicon, WCAG contrast, WebP compressor, JSON-to-TypeScript, Cron, CSP, SQL, Diff & JSON-LD.`,
    keywords:
      'free web tools, seo tools, open graph generator, favicon ico generator, wcag contrast checker, webp image compressor, json to typescript, cron generator, sql formatter',
    canonicalPath: '/',
    jsonLdBlocks,
    activeNav: 'home',
    bodyHtml
  });
}
