/**
 * Bidirectional JSON <-> RFC-4180 CSV & JSON -> Clean YAML Converter
 */

import { parseDelimitedText } from './markdown.mjs';

function csvEscape(val) {
  if (val === null || val === undefined) return '';
  const str = typeof val === 'object' ? JSON.stringify(val) : String(val);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function jsonArrayToCsv(rawJson) {
  let data;
  try {
    data = typeof rawJson === 'string' ? JSON.parse(rawJson) : rawJson;
  } catch (err) {
    return { ok: false, error: `Invalid JSON: ${err.message}`, csv: '' };
  }

  const rows = Array.isArray(data) ? data : [data];
  if (rows.length === 0) return { ok: true, csv: '' };

  const headers = [];
  for (const item of rows) {
    if (item && typeof item === 'object' && !Array.isArray(item)) {
      for (const k of Object.keys(item)) {
        if (!headers.includes(k)) headers.push(k);
      }
    }
  }

  if (headers.length === 0) {
    return {
      ok: true,
      csv: ['value', ...rows.map((r) => csvEscape(r))].join('\n')
    };
  }

  const lines = [headers.map(csvEscape).join(',')];
  for (const row of rows) {
    lines.push(headers.map((h) => csvEscape(row?.[h])).join(','));
  }
  return { ok: true, csv: lines.join('\n') };
}

export function csvToJsonArray(rawCsv) {
  const grid = parseDelimitedText(rawCsv, ',');
  if (grid.length === 0) return { ok: true, json: '[]', rows: [] };
  const headers = grid[0];
  const objects = grid.slice(1).map((row) => {
    const obj = {};
    headers.forEach((h, i) => {
      const val = row[i] ?? '';
      if (val === 'true') obj[h] = true;
      else if (val === 'false') obj[h] = false;
      else if (val === 'null') obj[h] = null;
      else if (val !== '' && !Number.isNaN(Number(val)) && /^-?\d+(\.\d+)?$/.test(val)) {
        obj[h] = Number(val);
      } else {
        obj[h] = val;
      }
    });
    return obj;
  });
  return { ok: true, json: JSON.stringify(objects, null, 2), rows: objects };
}

function yamlScalar(v) {
  if (v === null) return 'null';
  if (typeof v === 'boolean' || typeof v === 'number') return String(v);
  const s = String(v);
  if (s === '' || /[:#\-\[\]{},&*!|>'"%@`]/.test(s) || /^\s|\s$/.test(s)) {
    return JSON.stringify(s);
  }
  return s;
}

export function jsonToYaml(value, indent = 0) {
  const pad = '  '.repeat(indent);
  if (value === null || typeof value !== 'object') {
    return yamlScalar(value);
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return '[]';
    return value
      .map((item) => {
        if (item && typeof item === 'object' && !Array.isArray(item) && Object.keys(item).length > 0) {
          const entries = Object.entries(item);
          const first = `${pad}- ${entries[0][0]}: ${
            entries[0][1] && typeof entries[0][1] === 'object'
              ? '\n' + jsonToYaml(entries[0][1], indent + 2)
              : yamlScalar(entries[0][1])
          }`;
          const rest = entries
            .slice(1)
            .map(([k, v]) => {
              if (v && typeof v === 'object') return `${pad}  ${k}:\n${jsonToYaml(v, indent + 2)}`;
              return `${pad}  ${k}: ${yamlScalar(v)}`;
            })
            .join('\n');
          return rest ? `${first}\n${rest}` : first;
        }
        if (item && typeof item === 'object') {
          return `${pad}-\n${jsonToYaml(item, indent + 1)}`;
        }
        return `${pad}- ${yamlScalar(item)}`;
      })
      .join('\n');
  }
  const entries = Object.entries(value);
  if (entries.length === 0) return '{}';
  return entries
    .map(([k, v]) => {
      if (v && typeof v === 'object' && ((Array.isArray(v) && v.length > 0) || (!Array.isArray(v) && Object.keys(v).length > 0))) {
        return `${pad}${k}:\n${jsonToYaml(v, indent + 1)}`;
      }
      return `${pad}${k}: ${v && typeof v === 'object' ? (Array.isArray(v) ? '[]' : '{}') : yamlScalar(v)}`;
    })
    .join('\n');
}
