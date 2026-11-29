/**
 * CSPRNG UUID v4, Timestamp-Ordered UUID v7, API Keys & High-Entropy Password Generator
 */

function randomBytes(len) {
  const buf = new Uint8Array(len);
  globalThis.crypto.getRandomValues(buf);
  return buf;
}

function bytesToUuid(b) {
  const hex = Array.from(b, (v) => v.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

export function generateUuidV4() {
  const b = randomBytes(16);
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  return bytesToUuid(b);
}

export function generateUuidV7(nowMs = Date.now()) {
  const b = randomBytes(16);
  const ts = BigInt(nowMs);
  b[0] = Number((ts >> 40n) & 0xffn);
  b[1] = Number((ts >> 32n) & 0xffn);
  b[2] = Number((ts >> 24n) & 0xffn);
  b[3] = Number((ts >> 16n) & 0xffn);
  b[4] = Number((ts >> 8n) & 0xffn);
  b[5] = Number(ts & 0xffn);
  b[6] = (b[6] & 0x0f) | 0x70;
  b[8] = (b[8] & 0x3f) | 0x80;
  return bytesToUuid(b);
}

export function generateApiToken(prefix = 'cmd_live_', byteLength = 24) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const bytes = randomBytes(byteLength);
  let body = '';
  for (const b of bytes) body += chars[b % chars.length];
  return `${prefix}${body}`;
}

export function generatePassword({
  length = 20,
  upper = true,
  lower = true,
  digits = true,
  symbols = true
} = {}) {
  let pool = '';
  if (upper) pool += 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  if (lower) pool += 'abcdefghijkmnopqrstuvwxyz';
  if (digits) pool += '23456789';
  if (symbols) pool += '!@#$%^&*()-_=+[]{}';
  if (!pool) pool = 'abcdefghijkmnopqrstuvwxyz23456789';

  const safeLen = Math.max(8, Math.min(128, Number(length) || 20));
  const bytes = randomBytes(safeLen);
  let out = '';
  for (let i = 0; i < safeLen; i += 1) {
    out += pool[bytes[i] % pool.length];
  }
  const entropyBits = Math.round(safeLen * Math.log2(pool.length));
  const strength = entropyBits >= 96 ? 'Very Strong' : entropyBits >= 64 ? 'Strong' : 'Moderate';
  return { password: out, entropyBits, strength };
}
