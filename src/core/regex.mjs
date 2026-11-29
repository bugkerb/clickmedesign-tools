/**
 * JavaScript Regex Tester, Capture Group Inspector & Replacement Preview
 */

export const REGEX_PRESETS = [
  {
    id: 'email',
    label: 'Email Address',
    pattern: '([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})',
    flags: 'g',
    sample: 'Contact support@clickmedesign.com or sales@example.co.th for details.'
  },
  {
    id: 'url',
    label: 'HTTPS URL + Host',
    pattern: 'https?:\\/\\/([a-zA-Z0-9.-]+)(:[0-9]+)?(\\/[^\\s"\'<>]*)?',
    flags: 'g',
    sample: 'Docs at https://tools.clickmedesign.com/tools/regex-tester/ and https://tools.clickmedesign.com/guides/.'
  },
  {
    id: 'hex',
    label: 'CSS Hex Color',
    pattern: '#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\\b',
    flags: 'g',
    sample: 'Primary #10b981, Surface #111622, Shorthand #fff, Alpha #3b82f6cc.'
  },
  {
    id: 'semver',
    label: 'SemVer Version',
    pattern: '\\bv?(?<major>0|[1-9]\\d*)\\.(?<minor>0|[1-9]\\d*)\\.(?<patch>0|[1-9]\\d*)(?:-(?<prerelease>[0-9A-Za-z.-]+))?\\b',
    flags: 'g',
    sample: 'Released v1.4.2, canary 2.0.0-rc.1, legacy 0.9.12.'
  },
  {
    id: 'thai-phone',
    label: 'Thai Mobile Phone',
    pattern: '\\b0[689]\\d[-\\s]?\\d{3}[-\\s]?\\d{4}\\b',
    flags: 'g',
    sample: 'Call 081-234-5678 or 092 888 9900 (not 02-123-4567).'
  },
  {
    id: 'slug',
    label: 'URL SEO Slug',
    pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$',
    flags: 'gm',
    sample: 'og-meta-generator\nvalid-slug-2026\nInvalid_Slug!\nqr-utm-builder'
  }
];

export function runRegexTest({
  pattern = '',
  flags = 'g',
  text = '',
  replaceWith = '',
  maxMatches = 500
} = {}) {
  if (!pattern) {
    return { ok: true, matches: [], replaced: text, literal: '//' };
  }

  const sanitizedFlags = Array.from(new Set(String(flags).replace(/[^gimsuyd]/g, '').split(''))).join('');
  let regex;
  try {
    regex = new RegExp(pattern, sanitizedFlags);
  } catch (err) {
    return { ok: false, error: err.message, matches: [], replaced: text, literal: `/${pattern}/${sanitizedFlags}` };
  }

  const matches = [];
  const src = String(text ?? '');
  if (sanitizedFlags.includes('g')) {
    let m;
    while ((m = regex.exec(src)) !== null && matches.length < maxMatches) {
      matches.push({
        match: m[0],
        index: m.index,
        end: m.index + m[0].length,
        groups: m.slice(1),
        namedGroups: m.groups ? { ...m.groups } : null
      });
      if (m[0].length === 0) {
        regex.lastIndex += 1;
      }
    }
  } else {
    const m = regex.exec(src);
    if (m) {
      matches.push({
        match: m[0],
        index: m.index,
        end: m.index + m[0].length,
        groups: m.slice(1),
        namedGroups: m.groups ? { ...m.groups } : null
      });
    }
  }

  let replaced = src;
  try {
    const repRegex = new RegExp(pattern, sanitizedFlags);
    replaced = src.replace(repRegex, String(replaceWith ?? ''));
  } catch {
    replaced = src;
  }

  return {
    ok: true,
    matches,
    replaced,
    literal: `/${pattern}/${sanitizedFlags}`,
    flags: sanitizedFlags
  };
}
