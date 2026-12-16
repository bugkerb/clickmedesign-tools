import { GUIDES } from '../config/guides.mjs';
import {
  getAffiliatesForCategory,
  getContextualPortfolioPromo,
  getSecondaryPortfolioPromo,
  MONETIZATION
} from '../config/monetization.mjs';
import { SITE } from '../config/site.mjs';
import { getCategoryMeta, getRelatedTools } from '../config/tools.mjs';
import { escapeHtml, renderLayout } from './layout.mjs';

function renderAdSlot(tool) {
  const { ads } = MONETIZATION;
  if (ads.provider === 'ethicalads' && ads.ethicalAds.publisherId) {
    return `
      <div class="ad-slot" data-ad-slot="tool-native-sponsor" data-ad-provider="ethicalads">
        <span class="ad-slot-label">Developer Sponsor</span>
        <div data-ea-publisher="${escapeHtml(ads.ethicalAds.publisherId)}" data-ea-type="text" data-ea-keywords="${escapeHtml(ads.ethicalAds.keywords)}"></div>
      </div>`;
  }
  if (ads.provider === 'adsense' && ads.adsense.clientId && ads.adsense.slotBannerId) {
    return `
      <div class="ad-slot" data-ad-slot="tool-native-sponsor" data-ad-provider="adsense">
        <span class="ad-slot-label">Sponsored</span>
        <ins class="adsbygoogle" style="display:block" data-ad-client="${escapeHtml(ads.adsense.clientId)}" data-ad-slot="${escapeHtml(ads.adsense.slotBannerId)}" data-ad-format="auto" data-full-width-responsive="true"></ins>
      </div>`;
  }

  const secondary = getSecondaryPortfolioPromo(tool.promoTarget, tool.slug);
  return `
    <div class="ad-slot" data-ad-slot="tool-native-sponsor" data-ad-provider="house-api">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="ad-slot-label">Featured Developer Tooling</span>
        <span class="badge-mono">${escapeHtml(secondary.badge)}</span>
      </div>
      <div style="margin:10px 0;">
        <strong style="font-size:0.9rem;display:block;">${escapeHtml(secondary.name)}</strong>
        <p style="margin:4px 0 0;font-size:0.8rem;color:var(--muted);">
          ${escapeHtml(secondary.description)}
        </p>
      </div>
      <a class="btn btn-secondary btn-sm" href="${escapeHtml(secondary.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(secondary.ctaLabel)} →</a>
    </div>`;
}

export function renderToolPage(tool) {
  const canonicalPath = `/tools/${tool.slug}/`;
  const canonicalUrl = `${SITE.baseUrl}${canonicalPath}`;
  const catMeta = getCategoryMeta(tool.category);
  const promo = getContextualPortfolioPromo(tool.promoTarget, tool.slug);
  const affiliates = getAffiliatesForCategory(tool.category);
  const related = getRelatedTools(tool);
  const matchingGuides = GUIDES.filter(
    (g) => Array.isArray(g.relatedToolSlugs) && g.relatedToolSlugs.includes(tool.slug)
  ).slice(0, 4);

  const jsonLdBlocks = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: tool.name,
      url: canonicalUrl,
      description: tool.seoDescription,
      applicationCategory: tool.applicationCategory,
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript. Runs 100% client-side.',
      featureList: tool.features,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      },
      publisher: {
        '@type': 'Organization',
        name: SITE.name,
        url: `${SITE.baseUrl}/`
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: tool.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a
        }
      }))
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: tool.category, item: `${SITE.baseUrl}/category/${catMeta.slug}/` },
        { '@type': 'ListItem', position: 3, name: tool.shortName, item: canonicalUrl }
      ]
    }
  ];

  const bodyHtml = `
    <div class="tool-page-head">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/tools/">Tools</a>
          <span aria-hidden="true">/</span>
          <a href="/category/${escapeHtml(catMeta.slug)}/">${escapeHtml(tool.category)}</a>
          <span aria-hidden="true">/</span>
          <span style="color:var(--text);font-weight:600;">${escapeHtml(tool.shortName)}</span>
        </nav>
        <div class="tool-head-row">
          <div>
            <h1>${escapeHtml(tool.name)}</h1>
            <p class="tool-subtitle">${escapeHtml(tool.tagline)}</p>
          </div>
          <span class="privacy-badge">🔒 100% Client-Side • Zero Uploads</span>
        </div>
      </div>
    </div>

    <div class="wrap">
      <div id="tool-mount" data-tool-slug="${escapeHtml(tool.slug)}">
        <noscript>
          <div class="panel">Enable JavaScript to run the interactive ${escapeHtml(tool.name)} workspace.</div>
        </noscript>
      </div>

      <section class="synergy-banner" aria-label="API & Automation Upgrade">
        <div>
          <span class="badge-mono">${escapeHtml(promo.badge)}</span>
          <h3>${escapeHtml(promo.headline)}</h3>
          <p>${escapeHtml(promo.description)}</p>
        </div>
        <a class="btn btn-primary" href="${escapeHtml(promo.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(promo.ctaLabel)} →</a>
      </section>

      <section class="monetization-grid" aria-label="Sponsors and Recommended Stack">
        ${renderAdSlot(tool)}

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
      </section>

      <section class="seo-sections">
        <div class="seo-box">
          <h2>How to Use ${escapeHtml(tool.shortName)} &amp; Key Capabilities</h2>
          <div class="two-col-lists">
            <div>
              <h3 style="font-size:0.96rem;margin:0 0 8px;color:var(--accent-bright);">Quick Workflow</h3>
              <ol class="clean-list">
                ${tool.howTo.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
              </ol>
            </div>
            <div>
              <h3 style="font-size:0.96rem;margin:0 0 8px;color:var(--blue-bright);">Built-In Capabilities</h3>
              <ul class="clean-list">
                ${tool.features.map((feat) => `<li>${escapeHtml(feat)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>

        <div class="seo-box">
          <h2>Frequently Asked Questions</h2>
          <div class="faq-list">
            ${tool.faqs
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
          <h2>Related Free Tools</h2>
          <div class="related-grid">
            ${related
              .map(
                (rel) => `
              <a class="related-card" href="/tools/${rel.slug}/">
                <strong>${escapeHtml(rel.shortName)}</strong>
                <span>${escapeHtml(rel.tagline)}</span>
              </a>`
              )
              .join('')}
          </div>
        </div>

        ${
          matchingGuides.length
            ? `<div class="seo-box">
                <h2>Helpful Guides &amp; Playbooks</h2>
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
      </section>
    </div>
  `;

  return renderLayout({
    title: tool.seoTitle,
    description: tool.seoDescription,
    keywords: tool.keywords,
    canonicalPath,
    ogType: 'website',
    jsonLdBlocks,
    activeNav: 'tools',
    bodyHtml,
    extraScripts: `<script type="module" src="/assets/tools/${escapeHtml(tool.slug)}.js"></script>`
  });
}
