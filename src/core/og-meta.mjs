/**
 * OpenGraph, Twitter Card & SEO Meta Tag Generator
 */

export function escapeHtmlAttr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function normalizeUrl(raw) {
  const trimmed = String(raw ?? '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function evaluateMetaLengths({ title = '', description = '' }) {
  const titleLen = title.trim().length;
  const descLen = description.trim().length;

  const titleStatus =
    titleLen === 0 ? 'empty' : titleLen <= 60 ? 'optimal' : titleLen <= 70 ? 'warn' : 'long';
  const descStatus =
    descLen === 0 ? 'empty' : descLen >= 110 && descLen <= 160 ? 'optimal' : descLen < 110 ? 'short' : 'long';

  return {
    titleLen,
    descLen,
    titleStatus,
    descStatus
  };
}

export function buildOgMetaTags(input = {}) {
  const title = String(input.title ?? '').trim();
  const description = String(input.description ?? '').trim();
  const url = normalizeUrl(input.url);
  const image = normalizeUrl(input.image);
  const siteName = String(input.siteName ?? '').trim();
  const ogType = String(input.ogType || 'website').trim();
  const twitterCard = String(input.twitterCard || 'summary_large_image').trim();
  const twitterSite = String(input.twitterSite ?? '').trim();
  const locale = String(input.locale || 'en_US').trim();
  const robots = String(input.robots || 'index, follow').trim();
  const themeColor = String(input.themeColor ?? '').trim();

  const lines = [];
  if (title) lines.push(`<title>${escapeHtmlAttr(title)}</title>`);
  if (description) lines.push(`<meta name="description" content="${escapeHtmlAttr(description)}" />`);
  if (robots) lines.push(`<meta name="robots" content="${escapeHtmlAttr(robots)}" />`);
  if (url) lines.push(`<link rel="canonical" href="${escapeHtmlAttr(url)}" />`);
  if (themeColor) lines.push(`<meta name="theme-color" content="${escapeHtmlAttr(themeColor)}" />`);

  lines.push('');
  lines.push('<!-- Open Graph / Facebook / LinkedIn -->');
  lines.push(`<meta property="og:type" content="${escapeHtmlAttr(ogType)}" />`);
  if (title) lines.push(`<meta property="og:title" content="${escapeHtmlAttr(title)}" />`);
  if (description) lines.push(`<meta property="og:description" content="${escapeHtmlAttr(description)}" />`);
  if (url) lines.push(`<meta property="og:url" content="${escapeHtmlAttr(url)}" />`);
  if (siteName) lines.push(`<meta property="og:site_name" content="${escapeHtmlAttr(siteName)}" />`);
  if (locale) lines.push(`<meta property="og:locale" content="${escapeHtmlAttr(locale)}" />`);
  if (image) {
    lines.push(`<meta property="og:image" content="${escapeHtmlAttr(image)}" />`);
    lines.push(`<meta property="og:image:width" content="1200" />`);
    lines.push(`<meta property="og:image:height" content="630" />`);
  }

  lines.push('');
  lines.push('<!-- X (Twitter) Card -->');
  lines.push(`<meta name="twitter:card" content="${escapeHtmlAttr(twitterCard)}" />`);
  if (twitterSite) {
    const handle = twitterSite.startsWith('@') ? twitterSite : `@${twitterSite}`;
    lines.push(`<meta name="twitter:site" content="${escapeHtmlAttr(handle)}" />`);
  }
  if (title) lines.push(`<meta name="twitter:title" content="${escapeHtmlAttr(title)}" />`);
  if (description) lines.push(`<meta name="twitter:description" content="${escapeHtmlAttr(description)}" />`);
  if (image) lines.push(`<meta name="twitter:image" content="${escapeHtmlAttr(image)}" />`);

  return lines.join('\n').trim();
}
