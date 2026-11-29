/**
 * HTML Entity Encoder & Decoder (Named + Numeric Hex/Decimal)
 */

const ENCODE_NAMED = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

const DECODE_NAMED = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\u00a0',
  copy: '©',
  reg: '®',
  trade: '™',
  mdash: '—',
  ndash: '–',
  hellip: '…',
  laquo: '«',
  raquo: '»',
  euro: '€',
  pound: '£',
  yen: '¥'
};

export function encodeHtmlEntities(text, { encodeAllNonAscii = false } = {}) {
  const input = String(text ?? '');
  let out = '';
  for (const ch of input) {
    if (ENCODE_NAMED[ch]) {
      out += ENCODE_NAMED[ch];
    } else if (encodeAllNonAscii && ch.codePointAt(0) > 127) {
      out += `&#x${ch.codePointAt(0).toString(16).toUpperCase()};`;
    } else {
      out += ch;
    }
  }
  return out;
}

export function decodeHtmlEntities(html) {
  return String(html ?? '').replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (full, body) => {
    const lower = body.toLowerCase();
    if (lower.startsWith('#x')) {
      const cp = parseInt(lower.slice(2), 16);
      return Number.isFinite(cp) && cp <= 0x10ffff ? String.fromCodePoint(cp) : full;
    }
    if (lower.startsWith('#')) {
      const cp = parseInt(lower.slice(1), 10);
      return Number.isFinite(cp) && cp <= 0x10ffff ? String.fromCodePoint(cp) : full;
    }
    return DECODE_NAMED[lower] ?? full;
  });
}
