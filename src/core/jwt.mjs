/**
 * Offline JWT Decoder & UTF-8 Safe Base64 / Base64url Codec
 */

export function utf8ToBase64(text, urlSafe = false) {
  const bytes = new TextEncoder().encode(String(text ?? ''));
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) {
    bin += String.fromCharCode(bytes[i]);
  }
  const b64 = btoa(bin);
  if (!urlSafe) return b64;
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function base64ToUtf8(input) {
  const cleaned = String(input ?? '').trim().replace(/-/g, '+').replace(/_/g, '/');
  if (!cleaned) return '';
  const pad = cleaned.length % 4 === 0 ? '' : '='.repeat(4 - (cleaned.length % 4));
  const bin = atob(cleaned + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function formatEpoch(sec) {
  if (typeof sec !== 'number' || !Number.isFinite(sec)) return null;
  const date = new Date(sec * 1000);
  return {
    epoch: sec,
    iso: date.toISOString(),
    local: date.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'medium', timeZone: 'UTC' }) + ' UTC'
  };
}

export function decodeJwt(token, nowSec = Math.floor(Date.now() / 1000)) {
  const raw = String(token ?? '').trim().replace(/^Bearer\s+/i, '');
  if (!raw) {
    return { ok: false, error: 'Paste a JWT token to decode.' };
  }
  const parts = raw.split('.');
  if (parts.length !== 3) {
    return {
      ok: false,
      error: `Expected 3 dot-separated JWT segments (header.payload.signature), got ${parts.length}.`
    };
  }

  let header;
  let payload;
  try {
    header = JSON.parse(base64ToUtf8(parts[0]));
  } catch (err) {
    return { ok: false, error: `Failed to decode JWT header: ${err.message}` };
  }

  try {
    payload = JSON.parse(base64ToUtf8(parts[1]));
  } catch (err) {
    return { ok: false, error: `Failed to decode JWT payload: ${err.message}` };
  }

  const warnings = [];
  if (!header.alg || String(header.alg).toLowerCase() === 'none') {
    warnings.push('Insecure algorithm "none" detected — never accept unsigned tokens in production.');
  }

  let status = 'valid-window';
  let statusLabel = 'No exp claim';
  if (typeof payload.exp === 'number') {
    const diff = payload.exp - nowSec;
    if (diff <= 0) {
      status = 'expired';
      statusLabel = `Expired ${Math.abs(diff)}s ago`;
    } else {
      status = 'active';
      const hrs = Math.floor(diff / 3600);
      const mins = Math.floor((diff % 3600) / 60);
      statusLabel = hrs > 0 ? `Valid for ${hrs}h ${mins}m` : `Valid for ${diff}s`;
    }
  }

  if (typeof payload.nbf === 'number' && payload.nbf > nowSec) {
    warnings.push(`Token not valid before (nbf): ${new Date(payload.nbf * 1000).toISOString()}`);
  }

  return {
    ok: true,
    header,
    payload,
    signature: parts[2],
    timestamps: {
      iat: formatEpoch(payload.iat),
      nbf: formatEpoch(payload.nbf),
      exp: formatEpoch(payload.exp)
    },
    status,
    statusLabel,
    warnings
  };
}
