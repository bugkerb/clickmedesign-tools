/**
 * URL Inspector, Tracking Parameter Stripper & Batch SEO Slug Generator
 */

const TRACKING_PARAMS = new Set([
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'fbclid',
  'gclid',
  'mc_cid',
  'mc_eid',
  'ref',
  'igshid'
]);

const STOP_WORDS = new Set(['a', 'an', 'the', 'and', 'or', 'of', 'for', 'to', 'in', 'on', 'with', 'at', 'by']);

export function parseAndCleanUrl(rawUrl, { stripTracking = false } = {}) {
  const input = String(rawUrl ?? '').trim();
  if (!input) return { ok: false, error: 'Enter a URL to inspect.' };
  const normalized = /^[a-z]+:\/\//i.test(input) ? input : `https://${input}`;

  let url;
  try {
    url = new URL(normalized);
  } catch {
    return { ok: false, error: 'Invalid URL syntax.' };
  }

  const params = [];
  const cleaned = new URL(url.toString());
  for (const [k, v] of url.searchParams.entries()) {
    const isTracker = TRACKING_PARAMS.has(k.toLowerCase()) || k.toLowerCase().startsWith('utm_');
    params.push({ key: k, value: v, isTracker });
    if (stripTracking && isTracker) {
      cleaned.searchParams.delete(k);
    }
  }

  return {
    ok: true,
    protocol: url.protocol,
    host: url.host,
    hostname: url.hostname,
    port: url.port || '(default)',
    pathname: url.pathname,
    hash: url.hash,
    params,
    cleanedUrl: cleaned.toString()
  };
}

export function slugifyText(text, { separator = '-', removeStopWords = false, maxLength = 0 } = {}) {
  const words = String(text ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s_-]+/g, ' ')
    .trim()
    .split(/[\s_-]+/)
    .filter(Boolean);

  const filtered = removeStopWords ? words.filter((w) => !STOP_WORDS.has(w)) : words;
  let slug = filtered.join(separator);
  if (maxLength > 0 && slug.length > maxLength) {
    slug = slug.slice(0, maxLength).replace(new RegExp(`${separator}+$`), '');
  }
  return slug;
}

export function batchSlugify(multilineText, options = {}) {
  return String(multilineText ?? '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => ({ source: line, slug: slugifyText(line, options) }));
}
