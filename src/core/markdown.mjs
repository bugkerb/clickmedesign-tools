/**
 * HTML-to-Markdown Converter + CSV/TSV & Visual Grid Markdown Table Generator
 */

const STRIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG', 'CANVAS', 'IFRAME', 'TEMPLATE']);
const CHROME_TAGS = new Set(['NAV', 'FOOTER', 'ASIDE', 'HEADER']);

function cleanText(text) {
  return String(text ?? '').replace(/\s+/g, ' ');
}

function serializeNode(node, ctx) {
  if (!node) return '';
  // Text node (nodeType 3)
  if (node.nodeType === 3) {
    if (ctx.inPre) return node.nodeValue || '';
    return cleanText(node.nodeValue || '');
  }
  // Element node (nodeType 1)
  if (node.nodeType !== 1) return '';

  const tag = node.tagName.toUpperCase();
  if (STRIP_TAGS.has(tag)) return '';
  if (ctx.stripChrome && CHROME_TAGS.has(tag)) return '';

  const childrenText = () =>
    Array.from(node.childNodes || [])
      .map((child) => serializeNode(child, ctx))
      .join('');

  switch (tag) {
    case 'H1':
    case 'H2':
    case 'H3':
    case 'H4':
    case 'H5':
    case 'H6': {
      const level = Number(tag.slice(1));
      const text = childrenText().trim();
      return text ? `\n\n${'#'.repeat(level)} ${text}\n\n` : '';
    }
    case 'P': {
      const text = childrenText().trim();
      return text ? `\n\n${text}\n\n` : '';
    }
    case 'BR':
      return '  \n';
    case 'HR':
      return '\n\n---\n\n';
    case 'STRONG':
    case 'B': {
      const text = childrenText().trim();
      return text ? `**${text}**` : '';
    }
    case 'EM':
    case 'I': {
      const text = childrenText().trim();
      return text ? `*${text}*` : '';
    }
    case 'DEL':
    case 'S': {
      const text = childrenText().trim();
      return text ? `~~${text}~~` : '';
    }
    case 'CODE': {
      if (ctx.inPre) return node.textContent || '';
      const text = (node.textContent || '').trim();
      if (!text) return '';
      return text.includes('`') ? `\`\` ${text} \`\`` : `\`${text}\``;
    }
    case 'PRE': {
      const codeEl = node.querySelector ? node.querySelector('code') : null;
      const cls = codeEl?.getAttribute?.('class') || node.getAttribute?.('class') || '';
      const langMatch = cls.match(/(?:language-|lang-)([a-z0-9_+-]+)/i);
      const lang = langMatch ? langMatch[1] : '';
      const rawCode = (codeEl ? codeEl.textContent : node.textContent) || '';
      const trimmed = rawCode.replace(/^\n+|\n+$/g, '');
      return `\n\n\`\`\`${lang}\n${trimmed}\n\`\`\`\n\n`;
    }
    case 'A': {
      const href = (node.getAttribute?.('href') || '').trim();
      const label = childrenText().trim();
      if (!href || href.startsWith('javascript:')) return label;
      if (!label) return href;
      return `[${label}](${href})`;
    }
    case 'IMG': {
      const src = (node.getAttribute?.('src') || '').trim();
      const alt = (node.getAttribute?.('alt') || '').trim();
      return src ? `![${alt}](${src})` : '';
    }
    case 'BLOCKQUOTE': {
      const inner = childrenText()
        .trim()
        .split('\n')
        .map((l) => `> ${l}`)
        .join('\n');
      return inner ? `\n\n${inner}\n\n` : '';
    }
    case 'UL':
    case 'OL': {
      const isOrdered = tag === 'OL';
      const items = Array.from(node.children || []).filter((el) => el.tagName?.toUpperCase() === 'LI');
      const lines = items.map((li, idx) => {
        const prefix = `${'  '.repeat(ctx.listDepth)}${isOrdered ? `${idx + 1}.` : '-'} `;
        const subCtx = { ...ctx, listDepth: ctx.listDepth + 1 };
        const liText = Array.from(li.childNodes || [])
          .map((c) => serializeNode(c, subCtx))
          .join('')
          .replace(/\n{2,}/g, '\n')
          .trim();
        return `${prefix}${liText}`;
      });
      return `\n${lines.join('\n')}\n`;
    }
    case 'TABLE': {
      const rows = Array.from(node.querySelectorAll ? node.querySelectorAll('tr') : []);
      if (rows.length === 0) return '';
      const grid = rows.map((tr) =>
        Array.from(tr.children || []).map((cell) =>
          Array.from(cell.childNodes || [])
            .map((c) => serializeNode(c, ctx))
            .join('')
            .replace(/\s+/g, ' ')
            .trim()
        )
      );
      return `\n\n${buildMarkdownTable(grid)}\n\n`;
    }
    default:
      return childrenText();
  }
}

export function htmlDocumentToMarkdown(docRoot, { stripChrome = true } = {}) {
  const md = serializeNode(docRoot, { stripChrome, inPre: false, listDepth: 0 });
  return md
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function htmlToMarkdown(rawHtml, { stripChrome = true, parser = null } = {}) {
  const html = String(rawHtml ?? '').trim();
  if (!html) return '';
  if (typeof DOMParser !== 'undefined') {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return htmlDocumentToMarkdown(doc.body, { stripChrome });
  }
  if (parser) {
    const root = parser(html);
    return htmlDocumentToMarkdown(root, { stripChrome });
  }
  throw new Error('DOMParser is unavailable in this environment; pass a parser function');
}

export function parseDelimitedText(raw, delimiter = 'auto') {
  const text = String(raw ?? '').trim();
  if (!text) return [];
  const firstLine = text.split(/\r?\n/)[0] || '';
  const sep =
    delimiter === 'auto'
      ? firstLine.includes('\t')
        ? '\t'
        : ','
      : delimiter;

  const rows = [];
  let currentRow = [];
  let currentCell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentCell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentCell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === sep) {
      currentRow.push(currentCell.trim());
      currentCell = '';
    } else if (ch === '\r' && next === '\n') {
      currentRow.push(currentCell.trim());
      rows.push(currentRow);
      currentRow = [];
      currentCell = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      currentRow.push(currentCell.trim());
      rows.push(currentRow);
      currentRow = [];
      currentCell = '';
    } else {
      currentCell += ch;
    }
  }
  currentRow.push(currentCell.trim());
  if (currentRow.some((c) => c !== '') || rows.length === 0) {
    rows.push(currentRow);
  }
  return rows;
}

export function buildMarkdownTable(rows, alignments = []) {
  if (!Array.isArray(rows) || rows.length === 0) return '';
  const colCount = Math.max(...rows.map((r) => r.length), 1);
  const normalized = rows.map((r) => {
    const copy = Array.from({ length: colCount }, (_, i) =>
      String(r[i] ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim()
    );
    return copy;
  });

  const widths = Array.from({ length: colCount }, (_, c) =>
    Math.max(3, ...normalized.map((r) => r[c].length))
  );

  const formatCell = (val, width, align) => {
    const pad = Math.max(0, width - val.length);
    if (align === 'right') return ' '.repeat(pad) + val;
    if (align === 'center') {
      const left = Math.floor(pad / 2);
      return ' '.repeat(left) + val + ' '.repeat(pad - left);
    }
    return val + ' '.repeat(pad);
  };

  const sepCell = (width, align) => {
    if (align === 'center') return `:${'-'.repeat(Math.max(1, width - 2))}:`;
    if (align === 'right') return `${'-'.repeat(Math.max(2, width - 1))}:`;
    if (align === 'left') return `:${'-'.repeat(Math.max(2, width - 1))}`;
    return '-'.repeat(width);
  };

  const headerLine = `| ${normalized[0]
    .map((val, c) => formatCell(val, widths[c], alignments[c]))
    .join(' | ')} |`;
  const sepLine = `| ${widths
    .map((w, c) => sepCell(w, alignments[c]))
    .join(' | ')} |`;
  const bodyLines = normalized.slice(1).map(
    (row) =>
      `| ${row.map((val, c) => formatCell(val, widths[c], alignments[c])).join(' | ')} |`
  );

  return [headerLine, sepLine, ...bodyLines].join('\n');
}
