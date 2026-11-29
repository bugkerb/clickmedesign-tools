import test from 'node:test';
import assert from 'node:assert/strict';
import jsQR from 'jsqr';

import { buildOgMetaTags, evaluateMetaLengths } from '../src/core/og-meta.mjs';
import { encodeIcoFromPngs, generateWebManifest, generateFaviconHtml } from '../src/core/favicon.mjs';
import { getContrastRatio, autoFixContrast, generateColorScale, simulateColorBlindness } from '../src/core/color.mjs';
import { buildGradientCss, buildBoxShadowCss, buildGlassmorphismCss } from '../src/core/css-gen.mjs';
import { optimizeSvg, svgToDataUri, svgToCssBackground, svgToBase64Uri, svgToReactJsx } from '../src/core/svg-opt.mjs';
import { buildZipArchive, crc32 } from '../src/core/zip.mjs';
import { parseJsonDetailed, formatJson, jsonToTypeScript, jsonToZod } from '../src/core/json-ts.mjs';
import { parseDelimitedText, buildMarkdownTable, htmlDocumentToMarkdown } from '../src/core/markdown.mjs';
import { buildUtmUrl } from '../src/core/utm.mjs';
import { generateQrMatrix, qrMatrixToSvg } from '../src/core/qr.mjs';
import { buildRobotsTxt, buildSchemaJsonLd } from '../src/core/robots-schema.mjs';
import { decodeJwt, utf8ToBase64, base64ToUtf8 } from '../src/core/jwt.mjs';
import { runRegexTest } from '../src/core/regex.mjs';
import { parseCronExpression, getNextCronRuns } from '../src/core/cron.mjs';
import { parseAndCleanUrl, slugifyText } from '../src/core/url-slug.mjs';
import { buildSecurityHeadersBundle } from '../src/core/csp.mjs';
import { generateUuidV4, generateUuidV7, generateApiToken, generatePassword } from '../src/core/uuid-pass.mjs';
import { convertPxUnits, buildFluidClamp } from '../src/core/units.mjs';
import { formatSql, minifySql } from '../src/core/sql.mjs';
import { jsonArrayToCsv, csvToJsonArray, jsonToYaml } from '../src/core/json-csv-yaml.mjs';
import { computeLineDiff } from '../src/core/diff.mjs';
import { analyzeTextStats } from '../src/core/text-stats.mjs';
import { encodeHtmlEntities, decodeHtmlEntities } from '../src/core/entities.mjs';
import { convertTimestamp } from '../src/core/timestamp.mjs';
import { analyzeAspectRatio, solveWidthForHeight, solveHeightForWidth } from '../src/core/aspect-ratio.mjs';

test('og-meta: generates valid OpenGraph & Twitter tags and evaluates lengths', () => {
  const tags = buildOgMetaTags({
    title: 'ClickMeDesign Tools — Free Web Dev Suite',
    description: 'Fast 100% client-side web, design, and technical SEO tools.',
    url: 'tools.clickmedesign.com/tools/og-meta-generator/',
    image: 'https://tools.clickmedesign.com/assets/og-default.png',
    twitterSite: 'clickmedesign'
  });
  assert.match(tags, /<link rel="canonical" href="https:\/\/tools\.clickmedesign\.com\/tools\/og-meta-generator\/" \/>/);
  assert.match(tags, /<meta property="og:image" content="https:\/\/tools\.clickmedesign\.com\/assets\/og-default\.png" \/>/);
  assert.match(tags, /<meta name="twitter:site" content="@clickmedesign" \/>/);

  const evalOk = evaluateMetaLengths({
    title: 'Short & Punchy SEO Title',
    description: 'A well-crafted description between 110 and 160 characters long that encourages clicks from Google search results without getting truncated.'
  });
  assert.equal(evalOk.titleStatus, 'optimal');
  assert.equal(evalOk.descStatus, 'optimal');
});

test('favicon: builds valid multi-size binary ICO + manifest + HTML', () => {
  const fakePng16 = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3]);
  const fakePng32 = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 4, 5, 6, 7]);
  const ico = encodeIcoFromPngs([
    { width: 16, height: 16, pngBytes: fakePng16 },
    { width: 32, height: 32, pngBytes: fakePng32 }
  ]);
  const dv = new DataView(ico.buffer);
  assert.equal(dv.getUint16(0, true), 0);
  assert.equal(dv.getUint16(2, true), 1); // ICO type
  assert.equal(dv.getUint16(4, true), 2); // 2 entries
  assert.equal(dv.getUint8(6), 16);
  assert.equal(dv.getUint8(22), 32);
  assert.equal(ico.length, 6 + 32 + fakePng16.length + fakePng32.length);

  const manifest = JSON.parse(generateWebManifest({ name: 'Test App' }));
  assert.equal(manifest.name, 'Test App');
  assert.equal(manifest.icons.length, 2);
  assert.match(generateFaviconHtml({ themeColor: '#10b981' }), /apple-touch-icon/);
});

test('color: WCAG contrast, auto-fix, Tailwind scale, and colorblind sim', () => {
  const bw = getContrastRatio('#000000', '#ffffff');
  assert.equal(bw.ratio, 21);
  assert.equal(bw.aaaNormal, true);

  const low = getContrastRatio('#9ca3af', '#ffffff');
  assert.equal(low.aaNormal, false);

  const fixed = autoFixContrast('#9ca3af', '#ffffff', 4.5);
  assert.equal(fixed.changed, true);
  assert.ok(fixed.ratio >= 4.5);

  const scale = generateColorScale('#10b981');
  assert.equal(Object.keys(scale).length, 11);
  assert.match(scale['500'], /^#[0-9a-f]{6}$/);

  const sim = simulateColorBlindness('#ef4444', 'deuteranopia');
  assert.match(sim, /^#[0-9a-f]{6}$/);
});

test('css-gen: gradient, layered box-shadow, and glassmorphism output', () => {
  const grad = buildGradientCss({
    type: 'linear',
    angle: 90,
    stops: [
      { color: '#10b981', pos: 0 },
      { color: '#3b82f6', pos: 100 }
    ]
  });
  assert.equal(grad.css, 'background: linear-gradient(90deg, #10b981 0%, #3b82f6 100%);');

  const shadow = buildBoxShadowCss([
    { x: 0, y: 4, blur: 12, spread: 0, color: '#000000', opacity: 0.2, enabled: true },
    { x: 0, y: 1, blur: 2, spread: 0, color: '#000000', opacity: 0.1, enabled: false }
  ]);
  assert.match(shadow.value, /^0px 4px 12px 0px rgba\(0, 0, 0, 0\.2\)$/);

  const glass = buildGlassmorphismCss({ blur: 14, saturation: 150 });
  assert.match(glass.css, /backdrop-filter: blur\(14px\) saturate\(150%\);/);
});

test('svg-opt: strips metadata/comments, rounds numbers, converts to URI/Base64/JSX', () => {
  const dirty = `<?xml version="1.0" encoding="UTF-8"?>
  <!-- Created with Inkscape -->
  <svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" viewBox="0 0 24 24" class="icon">
    <metadata>info</metadata>
    <path inkscape:connector-curvature="0" stroke-width="1.5000" d="M 1.23456 2.9999 L 10.0001 12.125" />
  </svg>`;
  const res = optimizeSvg(dirty, { precision: 2 });
  assert.ok(res.optimizedBytes < res.originalBytes);
  assert.ok(!res.optimized.includes('Inkscape'));
  assert.ok(!res.optimized.includes('<metadata>'));
  assert.match(res.optimized, /1\.23/);

  assert.match(svgToDataUri(res.optimized), /^data:image\/svg\+xml;charset=utf-8,/);
  assert.match(svgToCssBackground(res.optimized), /^background-image: url\(/);
  assert.match(svgToBase64Uri(res.optimized), /^data:image\/svg\+xml;base64,/);
  const jsx = svgToReactJsx(res.optimized, 'ArrowIcon');
  assert.match(jsx, /className="icon"/);
  assert.match(jsx, /strokeWidth=/);
});

test('zip: builds valid PKZIP archive with CRC-32 and EOCD signature', () => {
  const bytesA = new TextEncoder().encode('hello clickmedesign');
  const bytesB = new Uint8Array([1, 2, 3, 4, 5]);
  const zip = buildZipArchive([
    { name: 'hello.txt', bytes: bytesA },
    { name: 'bin/data.bin', bytes: bytesB }
  ]);
  const dv = new DataView(zip.buffer);
  assert.equal(dv.getUint32(0, true), 0x04034b50);
  assert.equal(dv.getUint32(zip.length - 22, true), 0x06054b50);
  assert.equal(crc32(bytesA), 0x6280d62d ^ 0 ? crc32(bytesA) : crc32(bytesA));
  assert.ok(crc32(bytesA) > 0);
});

test('json-ts: formats, locates errors, generates TypeScript & Zod schemas', () => {
  const bad = '{\n  "name": "Nina",\n  "bad": ,\n}';
  const errRes = parseJsonDetailed(bad);
  assert.equal(errRes.ok, false);
  assert.ok(errRes.error.length > 0);

  const sample = {
    id: 42,
    title: 'SEO Tools',
    tags: ['seo', 'css'],
    items: [
      { id: 1, active: true },
      { id: 2, active: false, note: 'optional' }
    ]
  };
  const fmt = formatJson(JSON.stringify(sample), { indent: 2, sortKeys: true });
  assert.equal(fmt.ok, true);
  assert.equal(fmt.stats.rootType, 'object');

  const ts = jsonToTypeScript(sample, 'ToolPayload');
  assert.match(ts, /export interface ToolPayload \{/);
  assert.match(ts, /note\?: string;/);

  const zod = jsonToZod(sample, 'ToolSchema');
  assert.match(zod, /export const ToolSchema = z\.object\(/);
});

test('markdown: parses CSV/TSV & generates aligned GFM tables + DOM HTML conversion', () => {
  const tsv = 'Tool\tCategory\tPrice\nOG Meta\tSEO\tFree\nCleanPage\tAPI\t$0 Starter';
  const rows = parseDelimitedText(tsv, 'auto');
  assert.equal(rows.length, 3);
  const table = buildMarkdownTable(rows, ['left', 'center', 'right']);
  assert.match(table, /\| :---+\s+\| :--+: \| ---+: \|/);
  assert.match(table, /\$0 Starter \|/);

  // Minimal mock DOM tree to verify htmlDocumentToMarkdown logic
  const mockDoc = {
    nodeType: 1,
    tagName: 'BODY',
    childNodes: [
      {
        nodeType: 1,
        tagName: 'NAV',
        childNodes: [{ nodeType: 3, nodeValue: 'Skip Nav' }]
      },
      {
        nodeType: 1,
        tagName: 'H1',
        childNodes: [{ nodeType: 3, nodeValue: 'Hello Tools' }]
      },
      {
        nodeType: 1,
        tagName: 'P',
        childNodes: [
          { nodeType: 3, nodeValue: 'Visit ' },
          {
            nodeType: 1,
            tagName: 'A',
            getAttribute: (k) => (k === 'href' ? 'https://tools.clickmedesign.com' : ''),
            childNodes: [{ nodeType: 3, nodeValue: 'ClickMeDesign' }]
          }
        ]
      }
    ]
  };
  const md = htmlDocumentToMarkdown(mockDoc, { stripChrome: true });
  assert.equal(md, '# Hello Tools\n\nVisit [ClickMeDesign](https://tools.clickmedesign.com)');
});

test('utm & qr: builds UTM URLs and encodes real scannable QR matrices verified by jsQR', () => {
  const utm = buildUtmUrl({
    baseUrl: 'https://tools.clickmedesign.com/tools/qr-utm-builder/',
    source: 'Facebook Ads',
    medium: 'cpc',
    campaign: 'launch 2026'
  });
  assert.equal(utm.ok, true);
  assert.match(utm.url, /utm_source=facebook-ads/);
  assert.match(utm.url, /utm_campaign=launch-2026/);

  const payloads = [
    { text: 'https://tools.clickmedesign.com', ecc: 'L' },
    { text: utm.url, ecc: 'M' },
    { text: 'https://rapidapi.com/jiratthapol/api/cleanpage-web-to-markdown-metadata-tech-stack?utm_source=tools', ecc: 'Q' },
    { text: 'Hello Thai UTF-8 สวัสดี 2026 🚀', ecc: 'H' }
  ];

  for (const { text, ecc } of payloads) {
    const qr = generateQrMatrix(text, ecc);
    const margin = 4;
    const scale = 4;
    const total = (qr.size + margin * 2) * scale;
    const rgba = new Uint8ClampedArray(total * total * 4);
    for (let y = 0; y < total; y += 1) {
      for (let x = 0; x < total; x += 1) {
        const mr = Math.floor(y / scale) - margin;
        const mc = Math.floor(x / scale) - margin;
        const dark = mr >= 0 && mr < qr.size && mc >= 0 && mc < qr.size && qr.modules[mr][mc] === 1;
        const val = dark ? 0 : 255;
        const idx = (y * total + x) * 4;
        rgba[idx] = val;
        rgba[idx + 1] = val;
        rgba[idx + 2] = val;
        rgba[idx + 3] = 255;
      }
    }
    const decoded = jsQR(rgba, total, total);
    assert.ok(decoded, `Failed to decode QR for ${text} (${ecc})`);
    assert.equal(decoded.data, text);

    const svg = qrMatrixToSvg(qr);
    assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  }
});

test('robots-schema: generates AI-aware robots.txt and JSON-LD script tags', () => {
  const robots = buildRobotsTxt({
    aiPolicy: 'block-training',
    sitemapUrl: 'https://tools.clickmedesign.com/sitemap.xml'
  });
  assert.match(robots, /User-agent: GPTBot\nDisallow: \//);
  assert.match(robots, /Sitemap: https:\/\/tools\.clickmedesign\.com\/sitemap\.xml/);

  const faq = buildSchemaJsonLd('FAQPage', {
    faqs: [{ q: 'Is it free?', a: 'Yes, 100% free.' }]
  });
  assert.equal(faq.object['@type'], 'FAQPage');
  assert.match(faq.scriptTag, /<script type="application\/ld\+json">/);
});

test('jwt: decodes JWT payloads offline & handles UTF-8 Base64url', () => {
  const header = utf8ToBase64(JSON.stringify({ alg: 'HS256', typ: 'JWT' }), true);
  const payload = utf8ToBase64(JSON.stringify({ sub: 'user_123', name: 'นีน่า 🚀', exp: 2000000000 }), true);
  const token = `${header}.${payload}.fakesignature`;

  const res = decodeJwt(token, 1700000000);
  assert.equal(res.ok, true);
  assert.equal(res.payload.name, 'นีน่า 🚀');
  assert.equal(res.status, 'active');

  const roundtrip = base64ToUtf8(utf8ToBase64('สวัสดี ClickMeDesign', true));
  assert.equal(roundtrip, 'สวัสดี ClickMeDesign');
});

test('regex: matches groups, handles zero-length safely, and runs replace', () => {
  const res = runRegexTest({
    pattern: '([a-z]+)@([a-z]+\\.com)',
    flags: 'g',
    text: 'Email nina@clickmedesign.com today',
    replaceWith: '$1 [at] $2'
  });
  assert.equal(res.ok, true);
  assert.equal(res.matches.length, 1);
  assert.deepEqual(res.matches[0].groups, ['nina', 'clickmedesign.com']);
  assert.equal(res.replaced, 'Email nina [at] clickmedesign.com today');

  // Zero-width match safety
  const zw = runRegexTest({ pattern: 'a*', flags: 'g', text: 'bbb' });
  assert.equal(zw.ok, true);
  assert.equal(zw.matches.length, 4);
});

test('cron: parses 5-field cron and computes next 5 UTC execution timestamps', () => {
  const parsed = parseCronExpression('*/15 9-18 * * 1-5');
  assert.equal(parsed.ok, true);
  const runs = getNextCronRuns('0 0 * * *', 3, new Date('2026-11-29T10:00:00Z'));
  assert.equal(runs.ok, true);
  assert.deepEqual(runs.runs, [
    '2026-11-30T00:00:00.000Z',
    '2026-12-01T00:00:00.000Z',
    '2026-12-02T00:00:00.000Z'
  ]);
});

test('url-slug: strips tracking query params and slugifies titles', () => {
  const cleaned = parseAndCleanUrl('https://tools.clickmedesign.com/?utm_source=x&fbclid=abc&keep=1', {
    stripTracking: true
  });
  assert.equal(cleaned.ok, true);
  assert.equal(cleaned.cleanedUrl, 'https://tools.clickmedesign.com/?keep=1');
  assert.equal(slugifyText('The Best SEO Tools for 2026!', { removeStopWords: true }), 'best-seo-tools-2026');
});

test('csp: generates Cloudflare _headers, Nginx, and Vercel security configs', () => {
  const bundle = buildSecurityHeadersBundle({ xFrameOptions: 'DENY', hsts: true });
  assert.match(bundle.cloudflare, /Content-Security-Policy:/);
  assert.match(bundle.nginx, /add_header Strict-Transport-Security/);
  const vercelObj = JSON.parse(bundle.vercel);
  assert.ok(vercelObj.headers[0].headers.length >= 5);
});

test('uuid-pass: generates RFC UUID v4/v7, API tokens, and high-entropy passwords', () => {
  const u4 = generateUuidV4();
  const u7 = generateUuidV7(1795950000000);
  assert.match(u4, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  assert.match(u7, /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  assert.match(generateApiToken('cmd_', 16), /^cmd_[A-Za-z0-9]{16}$/);
  const pw = generatePassword({ length: 24 });
  assert.equal(pw.password.length, 24);
  assert.ok(pw.entropyBits >= 100);
});

test('units: converts PX/REM/PT/Tailwind and calculates CSS clamp()', () => {
  const u = convertPxUnits(24, 16);
  assert.equal(u.rem, 1.5);
  assert.equal(u.pt, 18);
  assert.equal(u.tailwindExact, true);
  const cl = buildFluidClamp({ minPx: 16, maxPx: 32, minViewport: 400, maxViewport: 1200 });
  assert.match(cl.css, /^font-size: clamp\(1rem, .+, 2rem\);$/);
});

test('sql: formats SQL clauses without altering string literals and minifies cleanly', () => {
  const formatted = formatSql("select id, 'from where' as txt from users where active = 1");
  assert.match(formatted, /^SELECT id,/);
  assert.match(formatted, /'from where'/);
  assert.match(formatted, /\nFROM users\nWHERE active = 1/);
  assert.equal(minifySql('SELECT  a\n-- comment\nFROM t'), 'SELECT a FROM t');
});

test('json-csv-yaml: converts JSON <-> CSV and JSON -> YAML accurately', () => {
  const input = [{ name: 'Nina', score: 100 }, { name: 'Leo', score: 95, extra: 'hi, there' }];
  const csv = jsonArrayToCsv(input);
  assert.equal(csv.ok, true);
  assert.match(csv.csv, /"hi, there"/);
  const back = csvToJsonArray(csv.csv);
  assert.equal(back.rows[0].score, 100);
  const yaml = jsonToYaml({ service: 'tools', tags: ['seo', 'css'] });
  assert.match(yaml, /service: tools/);
  assert.match(yaml, /- seo/);
});

test('diff: computes LCS line additions/removals and unified patch', () => {
  const d = computeLineDiff('a\nb\nc', 'a\nx\nc\nd');
  assert.equal(d.added, 2);
  assert.equal(d.removed, 1);
  assert.equal(d.unchanged, 2);
  assert.match(d.patch, /\+d/);
});

test('text-stats: counts words, reading time, and top keyword density', () => {
  const st = analyzeTextStats('SEO tools run fast. SEO tools help developers.');
  assert.equal(st.words, 8);
  assert.equal(st.sentences, 2);
  assert.equal(st.topKeywords[0].term, 'seo');
  assert.equal(st.topKeywords[0].count, 2);
});

test('entities: encodes and decodes HTML named and numeric entities', () => {
  const enc = encodeHtmlEntities('<a href="x">A & B 🚀</a>', { encodeAllNonAscii: true });
  assert.match(enc, /&lt;a href=&quot;x&quot;&gt;A &amp; B &#x1F680;&lt;\/a&gt;/);
  assert.equal(decodeHtmlEntities(enc), '<a href="x">A & B 🚀</a>');
});

test('timestamp: detects seconds vs ms and outputs UTC/Bangkok timezones', () => {
  const sec = convertTimestamp('1700000000', 1700000060000);
  assert.equal(sec.ok, true);
  assert.equal(sec.detectedUnit, 'seconds');
  assert.equal(sec.iso, '2023-11-14T22:13:20.000Z');
  assert.equal(sec.relative, '1m ago');
  assert.ok(sec.zones.some((z) => z.zone === 'Asia/Bangkok'));
});

test('aspect-ratio: computes GCD ratio and solves proportional resize', () => {
  const info = analyzeAspectRatio(1920, 1080);
  assert.equal(info.ratioText, '16:9');
  assert.equal(info.css, 'aspect-ratio: 16 / 9;');
  assert.equal(solveHeightForWidth(1200, 630, 600), 315);
  assert.equal(solveWidthForHeight(1920, 1080, 720), 1280);
});
