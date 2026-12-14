import { SITE } from '../config/site.mjs';
import { TOOL_CATEGORIES, TOOLS } from '../config/tools.mjs';
import { renderToolCards } from './home.mjs';
import { escapeHtml, renderLayout } from './layout.mjs';

export function renderToolsDirectoryPage() {
  const jsonLdBlocks = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `All Free Web & SEO Tools — ${SITE.name}`,
      url: `${SITE.baseUrl}/tools/`,
      description: `Complete directory of all ${TOOLS.length} browser-side SEO, design, image, and developer tools.`
    }
  ];

  const bodyHtml = `
    <div class="tool-page-head">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span style="color:var(--text);font-weight:600;">All Tools</span>
        </nav>
        <h1>All ${TOOLS.length} Free Client-Side Tools</h1>
        <p class="tool-subtitle">Every utility executes directly inside your browser with zero file uploads or tracking.</p>
        <div class="chip-bar" style="margin-top:14px;">
          ${TOOL_CATEGORIES.filter((c) => c.id !== 'all')
            .map((c) => `<a class="btn btn-secondary btn-sm" href="/category/${escapeHtml(c.slug)}/">${escapeHtml(c.label)}</a>`)
            .join('')}
          <a class="btn btn-secondary btn-sm" href="/guides/">SEO &amp; Dev Guides</a>
        </div>
      </div>
    </div>
    <section class="wrap">
      <div class="tools-grid">
        ${renderToolCards(TOOLS)}
      </div>
    </section>
  `;

  return renderLayout({
    title: `All ${TOOLS.length} Free Web, Design & SEO Tools | ${SITE.name}`,
    description: `Browse all ${TOOLS.length} privacy-first developer, designer, and technical SEO tools on tools.clickmedesign.com.`,
    canonicalPath: '/tools/',
    jsonLdBlocks,
    activeNav: 'tools',
    bodyHtml
  });
}

export function renderAboutPage() {
  const bodyHtml = `
    <div class="tool-page-head">
      <div class="wrap">
        <h1>About ${escapeHtml(SITE.name)}</h1>
        <p class="tool-subtitle">Built on edge static infrastructure for instant execution, zero server-side data retention, and clean developer workflows.</p>
      </div>
    </div>
    <section class="wrap seo-sections" style="margin-top:0;">
      <div class="seo-box">
        <h2>Why Client-Side First?</h2>
        <p style="color:var(--text-soft);">
          Traditional online utilities upload your images, JWT tokens, SVG logos, and JSON payloads to remote servers just to run a 20-line transformation.
          <strong>${escapeHtml(SITE.name)}</strong> moves every tool directly into your browser using modern Web APIs (Canvas, DOMParser, WebCrypto/UTF-8 encoders, and pure JavaScript).
        </p>
        <p style="color:var(--text-soft);">
          When you need server-side batch automation — such as extracting LLM-ready Markdown from live URLs, blocking disposable emails &amp; auditing MX/SPF/DMARC, querying official IANA RDAP WHOIS/DNS, or running scheduled cloud scrapers — explore our edge APIs and automation tools:
          <a href="${escapeHtml(SITE.portfolio.cleanpage.utmBase)}&utm_campaign=about_page" target="_blank" rel="noopener noreferrer">CleanPage Edge API</a>,
          <a href="${escapeHtml(SITE.portfolio.mailcheck.utmBase)}&utm_campaign=about_page" target="_blank" rel="noopener noreferrer">MailCheck Edge API</a>,
          <a href="${escapeHtml(SITE.portfolio.netintel.utmBase)}&utm_campaign=about_page" target="_blank" rel="noopener noreferrer">NetIntel Edge API</a>, and
          <a href="${escapeHtml(SITE.portfolio.apify.utmBase)}&utm_campaign=about_page" target="_blank" rel="noopener noreferrer">7 Apify Cloud Actors</a>.
        </p>
      </div>
    </section>
  `;

  return renderLayout({
    title: `About | ${SITE.name}`,
    description: 'Learn how ClickMeDesign Tools runs 100% locally in your browser on Cloudflare Pages Edge with zero data uploads.',
    canonicalPath: '/about/',
    activeNav: 'about',
    bodyHtml
  });
}

export function renderPrivacyPage() {
  const bodyHtml = `
    <div class="tool-page-head">
      <div class="wrap">
        <h1>Privacy Policy</h1>
        <p class="tool-subtitle">Zero uploaded user files. Local storage used solely for light/dark theme preference.</p>
      </div>
    </div>
    <section class="wrap seo-sections" style="margin-top:0;">
      <div class="seo-box">
        <h2>Data Handling &amp; Security</h2>
        <ul class="clean-list">
          <li><strong>No Payload Collection:</strong> Text, images, SVGs, JSON payloads, and JWT tokens entered into tools are processed strictly inside your browser RAM and never transmitted to our servers.</li>
          <li><strong>Local Preferences:</strong> We store only your light/dark theme preference under <code>cmd-tools-theme</code> in browser localStorage.</li>
          <li><strong>Partner &amp; Sponsor Links:</strong> Outbound links marked with <code>rel="sponsored"</code> or referral UTM tags may earn a commission at zero cost to you.</li>
        </ul>
      </div>
    </section>
  `;

  return renderLayout({
    title: `Privacy Policy | ${SITE.name}`,
    description: 'Privacy-first static architecture: all image compression, JWT inspection, and formatting happen inside your browser.',
    canonicalPath: '/privacy/',
    activeNav: 'privacy',
    bodyHtml
  });
}

export function render404Page() {
  const bodyHtml = `
    <section class="hero">
      <div class="wrap">
        <div class="pill">404 • Page Not Found</div>
        <h1>We could not find that tool page</h1>
        <p class="lead">Browse all ${TOOLS.length} free browser utilities below or press <span class="kbd">⌘K</span> to jump straight to any tool.</p>
        <a class="btn btn-primary" href="/">Back to Tool Hub</a>
      </div>
    </section>
    <section class="wrap">
      <div class="tools-grid">
        ${renderToolCards(TOOLS.slice(0, 6))}
      </div>
    </section>
  `;

  return renderLayout({
    title: `Page Not Found | ${SITE.name}`,
    description: 'Requested page could not be found on tools.clickmedesign.com.',
    canonicalPath: '/404.html',
    robots: 'noindex, follow',
    activeNav: 'home',
    bodyHtml
  });
}
