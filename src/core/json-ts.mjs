/**
 * JSON Formatter, Validator (Line/Column Error Pointer), Stats, TypeScript & Zod Generator
 */

function computeLineColumn(text, pos) {
  const safePos = Math.max(0, Math.min(text.length, pos));
  const slice = text.slice(0, safePos);
  const lines = slice.split('\n');
  return {
    line: lines.length,
    column: lines[lines.length - 1].length + 1
  };
}

export function parseJsonDetailed(raw) {
  const text = String(raw ?? '');
  try {
    const value = JSON.parse(text);
    const stats = inspectJsonStats(value, text);
    return { ok: true, value, stats };
  } catch (err) {
    const msg = err?.message || 'Invalid JSON';
    let line = null;
    let column = null;
    const lineColMatch = msg.match(/line\s+(\d+)\s+column\s+(\d+)/i);
    const posMatch = msg.match(/position\s+(\d+)/i);
    if (lineColMatch) {
      line = Number(lineColMatch[1]);
      column = Number(lineColMatch[2]);
    } else if (posMatch) {
      const lc = computeLineColumn(text, Number(posMatch[1]));
      line = lc.line;
      column = lc.column;
    }
    return {
      ok: false,
      error: msg,
      line,
      column
    };
  }
}

export function inspectJsonStats(value, rawText = '') {
  let keys = 0;
  let maxDepth = 0;
  function walk(node, depth) {
    if (depth > maxDepth) maxDepth = depth;
    if (Array.isArray(node)) {
      for (const item of node) walk(item, depth + 1);
    } else if (node && typeof node === 'object') {
      const entries = Object.entries(node);
      keys += entries.length;
      for (const [, v] of entries) walk(v, depth + 1);
    }
  }
  walk(value, 1);
  return {
    bytes: new TextEncoder().encode(rawText || JSON.stringify(value)).length,
    keys,
    maxDepth,
    rootType: Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value
  };
}

export function sortObjectKeysDeep(value) {
  if (Array.isArray(value)) return value.map(sortObjectKeysDeep);
  if (value && typeof value === 'object') {
    const sorted = {};
    for (const key of Object.keys(value).sort((a, b) => a.localeCompare(b))) {
      sorted[key] = sortObjectKeysDeep(value[key]);
    }
    return sorted;
  }
  return value;
}

export function formatJson(raw, { indent = 2, sortKeys = false } = {}) {
  const parsed = parseJsonDetailed(raw);
  if (!parsed.ok) return parsed;
  const data = sortKeys ? sortObjectKeysDeep(parsed.value) : parsed.value;
  const formatted = indent === 0 ? JSON.stringify(data) : JSON.stringify(data, null, indent === 'tab' ? '\t' : indent);
  return {
    ok: true,
    output: formatted,
    stats: inspectJsonStats(data, formatted)
  };
}

function toPascalCase(str) {
  const cleaned = String(str ?? 'Item')
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase())
    .replace(/[^a-zA-Z0-9]/g, '');
  if (!cleaned) return 'RootItem';
  const first = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  return /^\d/.test(first) ? `T${first}` : first;
}

function formatPropKey(key) {
  return /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key) ? key : JSON.stringify(key);
}

export function jsonToTypeScript(value, rootName = 'RootResponse') {
  const interfaces = new Map();
  const safeRoot = toPascalCase(rootName || 'RootResponse');

  function uniqueName(base) {
    let candidate = toPascalCase(base);
    if (!interfaces.has(candidate)) return candidate;
    let idx = 2;
    while (interfaces.has(`${candidate}${idx}`)) idx += 1;
    return `${candidate}${idx}`;
  }

  function inferType(node, hintName) {
    if (node === null) return 'null';
    if (typeof node === 'string') return 'string';
    if (typeof node === 'number') return 'number';
    if (typeof node === 'boolean') return 'boolean';
    if (Array.isArray(node)) {
      if (node.length === 0) return 'unknown[]';
      const itemTypes = [];
      const objectItems = node.filter((x) => x && typeof x === 'object' && !Array.isArray(x));
      const nonObjectItems = node.filter((x) => !x || typeof x !== 'object' || Array.isArray(x));

      if (objectItems.length > 0) {
        const merged = mergeObjects(objectItems);
        const objType = buildInterface(merged.shape, merged.optionalKeys, `${hintName}Item`);
        itemTypes.push(objType);
      }
      for (const item of nonObjectItems) {
        const t = inferType(item, `${hintName}Item`);
        if (!itemTypes.includes(t)) itemTypes.push(t);
      }
      if (itemTypes.length === 1) return `${itemTypes[0]}[]`;
      return `(${itemTypes.join(' | ')})[]`;
    }
    if (typeof node === 'object') {
      return buildInterface(node, new Set(), hintName);
    }
    return 'unknown';
  }

  function mergeObjects(objects) {
    const shape = {};
    const counts = {};
    for (const obj of objects) {
      for (const [k, v] of Object.entries(obj)) {
        counts[k] = (counts[k] || 0) + 1;
        if (!(k in shape)) {
          shape[k] = v;
        } else if (shape[k] === null && v !== null) {
          shape[k] = v;
        }
      }
    }
    const optionalKeys = new Set(
      Object.keys(shape).filter((k) => counts[k] < objects.length)
    );
    return { shape, optionalKeys };
  }

  function buildInterface(obj, optionalKeys, rawName) {
    const ifaceName = uniqueName(rawName);
    // Reserve slot so recursive naming won't collide
    interfaces.set(ifaceName, '');
    const lines = [`export interface ${ifaceName} {`];
    for (const [key, val] of Object.entries(obj)) {
      const opt = optionalKeys.has(key) ? '?' : '';
      const propType = inferType(val, key);
      lines.push(`  ${formatPropKey(key)}${opt}: ${propType};`);
    }
    lines.push('}');
    interfaces.set(ifaceName, lines.join('\n'));
    return ifaceName;
  }

  if (value && typeof value === 'object' && !Array.isArray(value)) {
    buildInterface(value, new Set(), safeRoot);
  } else {
    const rootType = inferType(value, safeRoot);
    return [
      ...Array.from(interfaces.values()).reverse(),
      `export type ${safeRoot} = ${rootType};`
    ]
      .filter(Boolean)
      .join('\n\n');
  }

  // Put Root first, nested interfaces below in clean top-down order
  return Array.from(interfaces.values()).join('\n\n');
}

export function jsonToZod(value, rootName = 'RootSchema') {
  const safeName = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(rootName) ? rootName : 'RootSchema';

  function inferZod(node, depth = 0) {
    const pad = '  '.repeat(depth);
    const innerPad = '  '.repeat(depth + 1);
    if (node === null) return 'z.null()';
    if (typeof node === 'string') return 'z.string()';
    if (typeof node === 'number') return 'z.number()';
    if (typeof node === 'boolean') return 'z.boolean()';
    if (Array.isArray(node)) {
      if (node.length === 0) return 'z.array(z.unknown())';
      const firstNonNull = node.find((x) => x !== null) ?? node[0];
      const base = inferZod(firstNonNull, depth);
      const hasNull = node.some((x) => x === null);
      return `z.array(${hasNull && firstNonNull !== null ? `${base}.nullable()` : base})`;
    }
    if (typeof node === 'object') {
      const entries = Object.entries(node);
      if (entries.length === 0) return 'z.record(z.unknown())';
      const lines = ['z.object({'];
      for (const [k, v] of entries) {
        lines.push(`${innerPad}${formatPropKey(k)}: ${inferZod(v, depth + 1)},`);
      }
      lines.push(`${pad}})`);
      return lines.join('\n');
    }
    return 'z.unknown()';
  }

  return `import { z } from "zod";\n\nexport const ${safeName} = ${inferZod(value, 0)};\nexport type ${toPascalCase(safeName.replace(/Schema$/i, '') || 'Root')} = z.infer<typeof ${safeName}>;`;
}
