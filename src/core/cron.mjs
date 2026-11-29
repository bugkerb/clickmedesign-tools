/**
 * 5-Field Cron Expression Parser, Human Explainer & Next Execution Calculator
 */

export const CRON_PRESETS = [
  { id: 'every-5m', label: 'Every 5 minutes', expr: '*/5 * * * *' },
  { id: 'hourly', label: 'Every hour', expr: '0 * * * *' },
  { id: 'daily-midnight', label: 'Daily at midnight UTC', expr: '0 0 * * *' },
  { id: 'weekday-9am', label: 'Weekdays at 09:00', expr: '0 9 * * 1-5' },
  { id: 'weekly-sun', label: 'Sundays at 03:00', expr: '0 3 * * 0' },
  { id: 'monthly-1st', label: '1st of every month', expr: '0 0 1 * *' }
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function parseCronField(field, min, max) {
  const values = new Set();
  const parts = String(field).trim().split(',');
  for (const rawPart of parts) {
    const part = rawPart.trim();
    if (!part) return null;
    const [rangeStr, stepStr] = part.split('/');
    const step = stepStr !== undefined ? Number(stepStr) : 1;
    if (!Number.isInteger(step) || step < 1) return null;

    let start;
    let end;
    if (rangeStr === '*') {
      start = min;
      end = max;
    } else if (rangeStr.includes('-')) {
      const [a, b] = rangeStr.split('-').map(Number);
      if (!Number.isInteger(a) || !Number.isInteger(b) || a < min || b > max || a > b) return null;
      start = a;
      end = b;
    } else {
      const v = Number(rangeStr);
      if (!Number.isInteger(v) || v < min || v > max) return null;
      start = v;
      end = stepStr !== undefined ? max : v;
    }

    for (let v = start; v <= end; v += step) {
      values.add(v);
    }
  }
  return values.size > 0 ? values : null;
}

export function parseCronExpression(expr) {
  const parts = String(expr ?? '').trim().split(/\s+/);
  if (parts.length !== 5) {
    return { ok: false, error: `Expected 5 space-separated fields (min hour dom mon dow), got ${parts.length}.` };
  }

  const [fMin, fHour, fDom, fMon, fDow] = parts;
  const mins = parseCronField(fMin, 0, 59);
  const hours = parseCronField(fHour, 0, 23);
  const doms = parseCronField(fDom, 1, 31);
  const months = parseCronField(fMon, 1, 12);
  const dows = parseCronField(fDow, 0, 7);

  if (!mins) return { ok: false, error: `Invalid minute field "${fMin}" (0-59)` };
  if (!hours) return { ok: false, error: `Invalid hour field "${fHour}" (0-23)` };
  if (!doms) return { ok: false, error: `Invalid day-of-month field "${fDom}" (1-31)` };
  if (!months) return { ok: false, error: `Invalid month field "${fMon}" (1-12)` };
  if (!dows) return { ok: false, error: `Invalid day-of-week field "${fDow}" (0-7)` };

  // Normalize Sunday 7 -> 0
  const normDows = new Set(Array.from(dows).map((d) => (d === 7 ? 0 : d)));

  return {
    ok: true,
    fields: { fMin, fHour, fDom, fMon, fDow },
    sets: { mins, hours, doms, months, dows: normDows },
    summary: describeCron({ fMin, fHour, fDom, fMon, fDow })
  };
}

export function describeCron({ fMin, fHour, fDom, fMon, fDow }) {
  const minTxt =
    fMin === '*'
      ? 'Every minute'
      : fMin.startsWith('*/')
        ? `Every ${fMin.slice(2)} minutes`
        : `At minute ${fMin}`;
  const hourTxt =
    fHour === '*'
      ? 'of every hour'
      : fHour.startsWith('*/')
        ? `every ${fHour.slice(2)} hours`
        : `past hour ${fHour.padStart(2, '0')}`;
  const domTxt = fDom === '*' ? '' : `, on day ${fDom} of the month`;
  const monTxt =
    fMon === '*'
      ? ''
      : `, in ${fMon
          .split(',')
          .map((m) => MONTHS[Number(m)] || m)
          .join(', ')}`;
  const dowTxt =
    fDow === '*'
      ? ''
      : `, on ${fDow === '1-5' ? 'Mon–Fri' : fDow.split(',').map((d) => WEEKDAYS[Number(d) % 7] || d).join(', ')}`;

  if (fMin !== '*' && !fMin.includes('/') && !fMin.includes(',') && fHour !== '*' && !fHour.includes('/') && !fHour.includes(',')) {
    const timeStr = `${String(fHour).padStart(2, '0')}:${String(fMin).padStart(2, '0')} UTC`;
    return `At ${timeStr}${domTxt}${monTxt}${dowTxt}`.replace(/^, /, '');
  }
  return `${minTxt} ${hourTxt}${domTxt}${monTxt}${dowTxt}`;
}

export function getNextCronRuns(expr, count = 5, fromDate = new Date()) {
  const parsed = parseCronExpression(expr);
  if (!parsed.ok) return { ok: false, error: parsed.error, runs: [] };

  const { mins, hours, doms, months, dows } = parsed.sets;
  const domRestricted = parsed.fields.fDom !== '*';
  const dowRestricted = parsed.fields.fDow !== '*';

  const runs = [];
  const cursor = new Date(fromDate.getTime());
  cursor.setUTCSeconds(0, 0);
  cursor.setUTCMinutes(cursor.getUTCMinutes() + 1);

  const maxSteps = 525960; // ~1 year of minutes
  for (let i = 0; i < maxSteps && runs.length < count; i += 1) {
    const mon = cursor.getUTCMonth() + 1;
    const dom = cursor.getUTCDate();
    const dow = cursor.getUTCDay();
    const hr = cursor.getUTCHours();
    const min = cursor.getUTCMinutes();

    const domMatch = doms.has(dom);
    const dowMatch = dows.has(dow);
    const dayMatch =
      domRestricted && dowRestricted ? domMatch || dowMatch : domMatch && dowMatch;

    if (months.has(mon) && dayMatch && hours.has(hr) && mins.has(min)) {
      runs.push(cursor.toISOString());
    }
    cursor.setUTCMinutes(cursor.getUTCMinutes() + 1);
  }

  return { ok: true, summary: parsed.summary, runs };
}
