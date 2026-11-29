/**
 * Unix Epoch Timestamp & Multi-Timezone Converter
 */

export const TIMEZONE_LIST = [
  { label: 'UTC', zone: 'UTC' },
  { label: 'Bangkok (ICT)', zone: 'Asia/Bangkok' },
  { label: 'New York (ET)', zone: 'America/New_York' },
  { label: 'London (UK)', zone: 'Europe/London' },
  { label: 'Tokyo (JST)', zone: 'Asia/Tokyo' }
];

export function convertTimestamp(input, nowMs = Date.now()) {
  const raw = String(input ?? '').trim();
  if (!raw) return { ok: false, error: 'Enter a Unix timestamp (s/ms) or ISO date string.' };

  let ms;
  let unit = 'iso';
  if (/^-?\d+$/.test(raw)) {
    const n = Number(raw);
    if (!Number.isFinite(n)) return { ok: false, error: 'Timestamp out of range.' };
    if (Math.abs(n) >= 1e12) {
      ms = n;
      unit = 'milliseconds';
    } else {
      ms = n * 1000;
      unit = 'seconds';
    }
  } else {
    const parsed = Date.parse(raw);
    if (Number.isNaN(parsed)) {
      return { ok: false, error: 'Could not parse timestamp or ISO-8601 date string.' };
    }
    ms = parsed;
  }

  const date = new Date(ms);
  const seconds = Math.floor(ms / 1000);
  const diffSec = Math.round((ms - nowMs) / 1000);
  const absSec = Math.abs(diffSec);
  const relUnit =
    absSec < 60
      ? `${absSec}s`
      : absSec < 3600
        ? `${Math.floor(absSec / 60)}m`
        : absSec < 86400
          ? `${Math.floor(absSec / 3600)}h`
          : `${Math.floor(absSec / 86400)}d`;
  const relative = diffSec === 0 ? 'just now' : diffSec > 0 ? `in ${relUnit}` : `${relUnit} ago`;

  const zones = TIMEZONE_LIST.map((tz) => ({
    label: tz.label,
    zone: tz.zone,
    formatted: new Intl.DateTimeFormat('en-CA', {
      timeZone: tz.zone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(date)
  }));

  return {
    ok: true,
    detectedUnit: unit,
    seconds,
    milliseconds: ms,
    iso: date.toISOString(),
    rfc2822: date.toUTCString(),
    relative,
    zones
  };
}
