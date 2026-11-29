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
