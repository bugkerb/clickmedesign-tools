import { SITE } from '../config/site.mjs';
import { TOOLS } from '../config/tools.mjs';

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderLayout({
  title,
  description,
  keywords = '',
  canonicalPath = '/',
  ogType = 'website',
  robots = 'index, follow, max-image-preview:large',
  jsonLdBlocks = [],
  activeNav = 'home',
  bodyHtml = '',
  extraScripts = ''
}) {
  const canonicalUrl = `${SITE.baseUrl}${canonicalPath}`;
  const toolsIndexJson = JSON.stringify(
    TOOLS.map((t) => ({
      slug: t.slug,
      shortName: t.shortName,
      name: t.name,
      category: t.category,
      keywords: t.keywords
    }))
  );

  const jsonLdHtml = jsonLdBlocks
    .map(
      (obj) =>
        `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`
    )
    .join('\n  ');

  return `<!doctype html>
<html lang="${SITE.language}" data-theme="dark">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  ${keywords ? `<meta name="keywords" content="${escapeHtml(keywords)}" />` : ''}
  <meta name="robots" content="${escapeHtml(robots)}" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />

  <meta property="og:type" content="${escapeHtml(ogType)}" />
  <meta property="og:site_name" content="${escapeHtml(SITE.name)}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:image" content="${escapeHtml(SITE.defaultOgImage)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="${escapeHtml(SITE.twitterHandle)}" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${escapeHtml(SITE.defaultOgImage)}" />

  <meta name="theme-color" content="#10b981" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png" />
  <link rel="alternate" type="application/rss+xml" title="${escapeHtml(SITE.name)} Feed" href="/feed.xml" />

  <script>
    (function(){
      try {
        var saved = localStorage.getItem('cmd-tools-theme');
        var theme = saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
        document.documentElement.setAttribute('data-theme', theme);
      } catch (e) {}
    })();
  </script>
  <link rel="stylesheet" href="/assets/styles.css" />
  ${jsonLdHtml}
</head>
<body>
  <header class="site-header">
    <div class="wrap nav-bar">
      <a class="brand" href="/">
        <span class="brand-mark" aria-hidden="true">CM</span>
        <span>ClickMeDesign</span>
        <span class="brand-sub">Tools</span>
      </a>

      <nav class="nav-links" aria-label="Main Navigation">
        <a href="/" ${activeNav === 'home' ? 'aria-current="page"' : ''}>Hub</a>
        <a href="/tools/" ${activeNav === 'tools' ? 'aria-current="page"' : ''}>All ${TOOLS.length} Tools</a>
        <a href="/guides/" ${activeNav === 'guides' ? 'aria-current="page"' : ''}>Guides</a>
        <a href="${escapeHtml(SITE.portfolio.cleanpage.utmBase)}&utm_campaign=header_nav" target="_blank" rel="noopener noreferrer">CleanPage API</a>
        <a href="${escapeHtml(SITE.portfolio.apify.utmBase)}&utm_campaign=header_nav" target="_blank" rel="noopener noreferrer">Apify Scrapers</a>
        <a href="/about/" ${activeNav === 'about' ? 'aria-current="page"' : ''}>About</a>
      </nav>

      <div class="nav-actions">
        <button type="button" class="icon-btn" id="open-cmd-palette" aria-label="Quick search tools">
          <span>Search Tools</span>
          <span class="kbd">⌘K</span>
        </button>
        <button type="button" class="icon-btn" id="theme-toggle" aria-label="Toggle color theme">☀ Light</button>
      </div>
    </div>
  </header>

  <main>
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div>
        <strong style="color:var(--text);">${escapeHtml(SITE.name)}</strong>
        <div style="margin-top:4px;">100% client-side privacy-first utilities on Cloudflare Pages Edge.</div>
        <div style="margin-top:4px;font-size:0.78rem;">&copy; ${new Date().getFullYear()} ClickMeDesign Lab • Subdomain: tools.clickmedesign.com</div>
      </div>
      <div class="footer-links">
        <a href="/tools/">All Tools</a>
        <a href="/category/seo-meta/">SEO Tools</a>
        <a href="/category/design-css/">CSS Tools</a>
        <a href="/category/images-media/">Image Tools</a>
        <a href="/category/developer-data/">Dev Tools</a>
        <a href="/guides/">Guides</a>
        <a href="/about/">About</a>
        <a href="/privacy/">Privacy</a>
        <a href="/sitemap.xml">Sitemap</a>
        <a href="${escapeHtml(SITE.portfolio.cleanpage.utmBase)}&utm_campaign=footer" target="_blank" rel="noopener noreferrer">CleanPage API</a>
        <a href="${escapeHtml(SITE.portfolio.mailcheck.utmBase)}&utm_campaign=footer" target="_blank" rel="noopener noreferrer">MailCheck API</a>
        <a href="${escapeHtml(SITE.portfolio.netintel.utmBase)}&utm_campaign=footer" target="_blank" rel="noopener noreferrer">NetIntel API</a>
        <a href="${escapeHtml(SITE.portfolio.apify.utmBase)}&utm_campaign=footer" target="_blank" rel="noopener noreferrer">Apify Actors</a>
      </div>
    </div>
  </footer>

  <div class="cmd-backdrop" id="cmd-palette" role="dialog" aria-modal="true" aria-label="Quick tool switcher">
    <div class="cmd-dialog">
      <input id="cmd-search-input" class="cmd-input" type="text" placeholder="Type a tool name (e.g. favicon, contrast, markdown, qr, json)..." autocomplete="off" />
      <div class="cmd-results" id="cmd-results"></div>
    </div>
  </div>

  <script>window.__CMD_TOOLS__ = ${toolsIndexJson.replace(/</g, '\\u003c')};</script>
  <script type="module" src="/assets/app.js"></script>
  ${extraScripts}
</body>
</html>`;
}
