/**
 * Google Analytics / GA4 UTM Campaign Link Builder & Validator
 */

function cleanParam(val, lowercase = true) {
  const s = String(val ?? '').trim().replace(/\s+/g, '-');
  return lowercase ? s.toLowerCase() : s;
}

export function buildUtmUrl({
  baseUrl = '',
  source = '',
  medium = '',
  campaign = '',
  term = '',
  content = '',
  lowercase = true
} = {}) {
  const raw = String(baseUrl ?? '').trim();
  if (!raw) {
    return { ok: false, error: 'Destination URL is required', url: '', params: {} };
  }

  const normalizedBase = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  let parsed;
  try {
    parsed = new URL(normalizedBase);
  } catch {
    return { ok: false, error: 'Invalid destination URL format', url: '', params: {} };
  }

  const fields = {
    utm_source: cleanParam(source, lowercase),
    utm_medium: cleanParam(medium, lowercase),
    utm_campaign: cleanParam(campaign, lowercase),
    utm_term: cleanParam(term, lowercase),
    utm_content: cleanParam(content, lowercase)
  };

  const applied = {};
  for (const [k, v] of Object.entries(fields)) {
    if (v) {
      parsed.searchParams.set(k, v);
      applied[k] = v;
    } else {
      parsed.searchParams.delete(k);
    }
  }

  return {
    ok: true,
    url: parsed.toString(),
    params: applied
  };
}

export const UTM_PRESETS = [
  {
    id: 'facebook-ads',
    label: 'Facebook Ads',
    source: 'facebook',
    medium: 'cpc',
    campaign: 'spring_launch',
    content: 'carousel_v1'
  },
  {
    id: 'newsletter',
    label: 'Email Newsletter',
    source: 'newsletter',
    medium: 'email',
    campaign: 'weekly_digest',
    content: 'cta_button'
  },
  {
    id: 'qr-print',
    label: 'QR Print Flyer',
    source: 'qr_flyer',
    medium: 'offline',
    campaign: 'store_promo',
    content: 'poster_a4'
  },
  {
    id: 'youtube-bio',
    label: 'YouTube Description',
    source: 'youtube',
    medium: 'video',
    campaign: 'product_review',
    content: 'pinned_link'
  },
  {
    id: 'line-oa',
    label: 'LINE OA Broadcast',
    source: 'line_oa',
    medium: 'social',
    campaign: 'flash_sale',
    content: 'rich_menu'
  }
];
