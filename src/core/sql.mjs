/**
 * Pure-JS SQL Formatter & Minifier (String-Literal Safe)
 */

const MAJOR_CLAUSES = [
  'SELECT',
  'FROM',
  'LEFT OUTER JOIN',
  'RIGHT OUTER JOIN',
  'INNER JOIN',
  'LEFT JOIN',
  'RIGHT JOIN',
  'FULL JOIN',
  'CROSS JOIN',
  'JOIN',
  'WHERE',
  'GROUP BY',
  'HAVING',
  'ORDER BY',
  'LIMIT',
  'OFFSET',
  'UNION ALL',
  'UNION',
  'INSERT INTO',
  'VALUES',
  'UPDATE',
  'SET',
  'DELETE FROM',
  'WITH',
  'RETURNING'
];

const INLINE_KEYWORDS = [
  'AND',
  'OR',
  'ON',
  'AS',
  'IN',
  'NOT',
  'NULL',
  'IS',
  'CASE',
  'WHEN',
  'THEN',
  'ELSE',
  'END',
  'DISTINCT',
  'ASC',
  'DESC',
  'EXISTS',
  'BETWEEN',
  'LIKE',
  'ILIKE'
];

export function formatSql(rawSql, { uppercase = true } = {}) {
  const input = String(rawSql ?? '').trim();
  if (!input) return '';

  // Mask single/double quoted strings so formatting never alters literal content
  const strings = [];
  let masked = input.replace(/'(?:''|[^'])*'|"(?:""|[^"])*"/g, (m) => {
    strings.push(m);
    return `__SQL_STR_${strings.length - 1}__`;
  });

  masked = masked.replace(/\s+/g, ' ').trim();

  // Case keywords
  const applyCase = (kw) => (uppercase ? kw.toUpperCase() : kw.toLowerCase());
  const allKeywords = [...MAJOR_CLAUSES, ...INLINE_KEYWORDS].sort((a, b) => b.length - a.length);
  for (const kw of allKeywords) {
    const re = new RegExp(`\\b${kw.replace(/\s+/g, '\\s+')}\\b`, 'gi');
    masked = masked.replace(re, applyCase(kw));
  }

  // Insert newlines before major clauses
  for (const clause of MAJOR_CLAUSES) {
    const target = applyCase(clause);
    const re = new RegExp(`\\s+(${target.replace(/\s+/g, '\\s+')})\\b`, 'gi');
    masked = masked.replace(re, `\n${target}`);
  }

  // Indent AND / OR inside WHERE/ON and split comma-separated SELECT columns cleanly
  masked = masked
    .replace(/\s+(AND|OR)\b/gi, (_, kw) => `\n  ${applyCase(kw)}`)
    .replace(/,\s*/g, ',\n  ');

  // Restore string literals
  return masked.replace(/__SQL_STR_(\d+)__/g, (_, i) => strings[Number(i)]).trim();
}

export function minifySql(rawSql) {
  const input = String(rawSql ?? '').trim();
  if (!input) return '';
  const strings = [];
  const masked = input
    .replace(/--[^\n]*/g, ' ')
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/'(?:''|[^'])*'|"(?:""|[^"])*"/g, (m) => {
      strings.push(m);
      return `__SQL_STR_${strings.length - 1}__`;
    })
    .replace(/\s+/g, ' ')
    .trim();
  return masked.replace(/__SQL_STR_(\d+)__/g, (_, i) => strings[Number(i)]);
}
