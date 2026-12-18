import { getAffiliatesForCategory, getContextualPortfolioPromo } from '../config/monetization.mjs';
import { GUIDES } from '../config/guides.mjs';
import { SITE } from '../config/site.mjs';
import { getToolBySlug, getToolsByCategory, TOOL_CATEGORIES } from '../config/tools.mjs';
import { renderToolCards } from './home.mjs';
import { escapeHtml, renderLayout } from './layout.mjs';

export function renderCategoryPage(catMeta) {
  const tools = getToolsByCategory(catMeta.id);
  const canonicalPath = `/category/${catMeta.slug}/`;
  const canonicalUrl = `${SITE.baseUrl}${canonicalPath}`;
  const matchingGuides = GUIDES.filter((g) => g.category === catMeta.id);

  const jsonLdBlocks = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${catMeta.label} Tools — ${SITE.name}`,
      url: canonicalUrl,
      description: catMeta.seoDescription,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: tools.map((t, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: t.name,
          url: `${SITE.baseUrl}/tools/${t.slug}/`
        }))
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: `${SITE.baseUrl}/tools/` },
        { '@type': 'ListItem', position: 3, name: catMeta.label, item: canonicalUrl }
      ]
    }
  ];

  const otherCats = TOOL_CATEGORIES.filter((c) => c.id !== 'all' && c.id !== catMeta.id);

  const bodyHtml = `
    <div class="tool-page-head">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/tools/">All Tools</a>
          <span aria-hidden="true">/</span>
          <span style="color:var(--text);font-weight:600;">${escapeHtml(catMeta.label)}</span>
        </nav>
        <h1>${escapeHtml(catMeta.label)} Utilities (${tools.length} Free Tools)</h1>
        <p class="tool-subtitle">${escapeHtml(catMeta.seoDescription)}</p>
      </div>
    </div>

    <section class="wrap">
      <div class="tools-grid">
        ${renderToolCards(tools)}
      </div>

      ${
        matchingGuides.length
          ? `<div class="seo-box" style="margin-bottom:22px;">
              <h2>${escapeHtml(catMeta.label)} Cheat Sheets &amp; Guides</h2>
              <div class="related-grid">
                ${matchingGuides
                  .map(
                    (g) => `
                  <a class="related-card" href="/guides/${g.slug}/">
                    <strong>${escapeHtml(g.shortTitle)}</strong>
                    <span>${escapeHtml(g.summary)}</span>
                  </a>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      <div class="seo-box">
        <h2>Explore Other Tool Categories</h2>
        <div class="related-grid">
          ${otherCats
            .map(
              (c) => `
            <a class="related-card" href="/category/${c.slug}/">
              <strong>${escapeHtml(c.label)}</strong>
              <span>${escapeHtml(c.seoDescription)}</span>
            </a>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: catMeta.seoTitle,
    description: catMeta.seoDescription,
    canonicalPath,
    jsonLdBlocks,
    activeNav: 'tools',
    bodyHtml
  });
}

export function renderGuidesIndexPage() {
  const jsonLdBlocks = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `Technical SEO, Design & Developer Cheat Sheets — ${SITE.name}`,
      url: `${SITE.baseUrl}/guides/`,
      description:
        'Practical engineering cheat sheets and comparisons for OpenGraph sizes, WCAG contrast, WebP Core Web Vitals, AI bot robots.txt, and edge API scraping.'
    }
  ];

  const bodyHtml = `
    <div class="tool-page-head">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span style="color:var(--text);font-weight:600;">Guides &amp; Cheat Sheets</span>
        </nav>
        <h1>Technical SEO, Design &amp; Developer Cheat Sheets (${GUIDES.length} Guides)</h1>
        <p class="tool-subtitle">Actionable engineering playbooks paired directly with free browser utilities &amp; edge APIs.</p>

        <div class="hub-search-wrap" style="margin-top:16px;">
          <span class="hub-search-icon" aria-hidden="true">⌕</span>
          <input id="hub-search" class="hub-search" type="search" placeholder="Filter ${GUIDES.length} guides (e.g. WHOIS, WCAG, WebP, Thai, JWT, MCP)..." aria-label="Search guides" />
        </div>

        <div class="filter-tabs" role="tablist" aria-label="Guide categories" style="margin-top:12px;">
          ${TOOL_CATEGORIES.map(
            (cat, idx) =>
              `<button type="button" class="filter-tab ${idx === 0 ? 'active' : ''}" data-cat-filter="${escapeHtml(cat.id)}">${escapeHtml(cat.label)}</button>`
          ).join('\n          ')}
        </div>
      </div>
    </div>
    <section class="wrap">
      <div class="tools-grid">
        ${GUIDES.map(
          (g) => `
          <a class="tool-card" href="/guides/${g.slug}/" data-tool-card data-cat="${escapeHtml(g.category)}" data-search="${escapeHtml(`${g.title} ${g.shortTitle} ${g.category} ${g.summary} ${g.slug}`)}">
            <div>
              <div class="tool-card-top">
                <span class="cat-pill">${escapeHtml(g.category)}</span>
                <span class="badge-mono">Guide</span>
              </div>
              <h2>${escapeHtml(g.shortTitle)}</h2>
              <p>${escapeHtml(g.summary)}</p>
            </div>
            <span class="tool-card-cta">Read Guide →</span>
          </a>`
        ).join('\n')}
      </div>
      <div id="hub-empty" style="display:none;text-align:center;padding:36px;border:1px dashed var(--border);border-radius:12px;color:var(--muted);">
        No matching guide found. Try clearing your search filter.
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;margin-top:26px;">
        <div class="synergy-banner" style="margin-top:0;">
          <div>
            <span class="badge-mono">${escapeHtml(SITE.portfolio.cleanpage.badge)}</span>
            <h3>${escapeHtml(SITE.portfolio.cleanpage.name)}</h3>
            <p>${escapeHtml(SITE.portfolio.cleanpage.description)}</p>
          </div>
          <a class="btn btn-primary" href="${escapeHtml(SITE.portfolio.cleanpage.utmBase)}&utm_campaign=guides_index" target="_blank" rel="noopener noreferrer">${escapeHtml(SITE.portfolio.cleanpage.ctaLabel)}</a>
        </div>

        <div class="synergy-banner" style="margin-top:0;">
          <div>
            <span class="badge-mono">${escapeHtml(SITE.portfolio.mailcheck.badge)}</span>
            <h3>${escapeHtml(SITE.portfolio.mailcheck.name)}</h3>
            <p>${escapeHtml(SITE.portfolio.mailcheck.description)}</p>
          </div>
          <a class="btn btn-primary" href="${escapeHtml(SITE.portfolio.mailcheck.utmBase)}&utm_campaign=guides_index" target="_blank" rel="noopener noreferrer">${escapeHtml(SITE.portfolio.mailcheck.ctaLabel)}</a>
        </div>

        <div class="synergy-banner" style="margin-top:0;">
          <div>
            <span class="badge-mono">${escapeHtml(SITE.portfolio.netintel.badge)}</span>
            <h3>${escapeHtml(SITE.portfolio.netintel.name)}</h3>
            <p>${escapeHtml(SITE.portfolio.netintel.description)}</p>
          </div>
          <a class="btn btn-primary" href="${escapeHtml(SITE.portfolio.netintel.utmBase)}&utm_campaign=guides_index" target="_blank" rel="noopener noreferrer">${escapeHtml(SITE.portfolio.netintel.ctaLabel)}</a>
        </div>

        <div class="synergy-banner" style="margin-top:0;">
          <div>
            <span class="badge-mono">${escapeHtml(SITE.portfolio.apify.badge)}</span>
            <h3>${escapeHtml(SITE.portfolio.apify.name)}</h3>
            <p>${escapeHtml(SITE.portfolio.apify.description)}</p>
          </div>
          <a class="btn btn-blue" href="${escapeHtml(SITE.portfolio.apify.utmBase)}&utm_campaign=guides_index" target="_blank" rel="noopener noreferrer">${escapeHtml(SITE.portfolio.apify.ctaLabel)}</a>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: `Technical SEO & Web Dev Guides | ${SITE.name}`,
    description:
      'Practical engineering cheat sheets covering OpenGraph sizes, WCAG 2.1 contrast, WebP Core Web Vitals, robots.txt AI crawler rules, and edge scraping.',
    canonicalPath: '/guides/',
    jsonLdBlocks,
    activeNav: 'guides',
    bodyHtml
  });
}

export function renderGuidePage(guide) {
  const canonicalPath = `/guides/${guide.slug}/`;
  const canonicalUrl = `${SITE.baseUrl}${canonicalPath}`;
  const relatedTools = guide.relatedToolSlugs.map((s) => getToolBySlug(s)).filter(Boolean);
  const promo = getContextualPortfolioPromo(guide.promoTarget, `guide_${guide.slug}`);
  const affiliates = getAffiliatesForCategory(guide.category);
  const relatedGuides = [
    ...GUIDES.filter((g) => g.slug !== guide.slug && g.category === guide.category),
    ...GUIDES.filter((g) => g.slug !== guide.slug && g.category !== guide.category)
  ].slice(0, 4);

  const jsonLdBlocks = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.seoDescription,
      url: canonicalUrl,
      datePublished: SITE.buildDate,
      dateModified: SITE.buildDate,
      author: { '@type': 'Organization', name: SITE.name },
      publisher: { '@type': 'Organization', name: SITE.name }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE.baseUrl}/guides/` },
        { '@type': 'ListItem', position: 3, name: guide.shortTitle, item: canonicalUrl }
      ]
    }
  ];

  const bodyHtml = `
    <div class="tool-page-head">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/guides/">Guides</a>
          <span aria-hidden="true">/</span>
          <span style="color:var(--text);font-weight:600;">${escapeHtml(guide.shortTitle)}</span>
        </nav>
        <h1>${escapeHtml(guide.title)}</h1>
        <p class="tool-subtitle">${escapeHtml(guide.summary)}</p>
      </div>
    </div>

    <div class="wrap seo-sections" style="margin-top:0;">
      ${guide.sections
        .map(
          (sec) => `
        <article class="seo-box">
          <h2>${escapeHtml(sec.heading)}</h2>
          <ul class="clean-list">
            ${sec.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
          </ul>
        </article>`
        )
        .join('')}

      <div class="seo-box">
        <h2>Interactive Tools Referenced in This Guide</h2>
        <div class="related-grid">
          ${relatedTools
            .map(
              (t) => `
            <a class="related-card" href="/tools/${t.slug}/">
              <strong>${escapeHtml(t.shortName)}</strong>
              <span>${escapeHtml(t.tagline)}</span>
            </a>`
            )
            .join('')}
        </div>
      </div>

      <section class="synergy-banner" style="margin-top:0;">
        <div>
          <span class="badge-mono">${escapeHtml(promo.badge)}</span>
          <h3>${escapeHtml(promo.headline)}</h3>
          <p>${escapeHtml(promo.description)}</p>
        </div>
        <a class="btn btn-primary" href="${escapeHtml(promo.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(promo.ctaLabel)} →</a>
      </section>

      <div class="affiliate-panel" data-affiliate-module="true">
        <div class="affiliate-head">
          <h3>Recommended Hosting &amp; SaaS Stack</h3>
          <span class="ad-slot-label">Affiliate Partners</span>
        </div>
        <div class="affiliate-cards">
          ${affiliates
            .map(
              (aff) => `
            <div class="aff-card">
              <div>
                <span class="badge-mono">${escapeHtml(aff.badge)}</span>
                <strong style="margin-top:6px;">${escapeHtml(aff.name)}</strong>
                <p>${escapeHtml(aff.pitch)}</p>
              </div>
              <a class="btn btn-secondary btn-sm" href="${escapeHtml(aff.url)}" target="_blank" rel="sponsored noopener noreferrer">${escapeHtml(aff.cta)} →</a>
            </div>`
            )
            .join('')}
        </div>
      </div>

      <div class="seo-box">
        <h2>Frequently Asked Questions</h2>
        <div class="faq-list">
          ${guide.faqs
            .map(
              (f, idx) => `
            <details class="faq-item" ${idx === 0 ? 'open' : ''}>
              <summary>${escapeHtml(f.q)}</summary>
              <p>${escapeHtml(f.a)}</p>
            </details>`
            )
            .join('')}
        </div>
      </div>

      <div class="seo-box">
        <h2>Related SEO &amp; Engineering Guides</h2>
        <div class="related-grid">
          ${relatedGuides
            .map(
              (rg) => `
            <a class="related-card" href="/guides/${rg.slug}/">
              <strong>${escapeHtml(rg.shortTitle)}</strong>
              <span>${escapeHtml(rg.summary)}</span>
            </a>`
            )
            .join('')}
        </div>
      </div>
    </div>
  `;

  return renderLayout({
    title: guide.seoTitle,
    description: guide.seoDescription,
    canonicalPath,
    ogType: 'article',
    jsonLdBlocks,
    activeNav: 'guides',
    bodyHtml
  });
}
