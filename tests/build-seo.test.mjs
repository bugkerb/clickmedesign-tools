import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { GUIDES } from '../src/config/guides.mjs';
import { SITE } from '../src/config/site.mjs';
import { TOOL_CATEGORIES, TOOLS } from '../src/config/tools.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '..', 'dist');

function readDist(rel) {
  return fs.readFileSync(path.join(DIST, rel), 'utf8');
}

function resolveDistTarget(href) {
  if (!href.startsWith('/')) return null;
  const clean = href.split('#')[0].split('?')[0];
  if (clean === '/') return path.join(DIST, 'index.html');
  const candidate = path.join(DIST, clean.slice(1));
  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  const indexCandidate = path.join(DIST, clean.slice(1), 'index.html');
  if (fs.existsSync(indexCandidate)) return indexCandidate;
  return null;
}

test('dist contains all expected static files, assets, categories, guides, sitemap, robots, and _headers', () => {
  const required = [
    'index.html',
    'tools/index.html',
    'guides/index.html',
    'about/index.html',
    'privacy/index.html',
    '404.html',
    'sitemap.xml',
    'feed.xml',
    'robots.txt',
    `${SITE.indexNowKey}.txt`,
    '_headers',
    'favicon.ico',
    'assets/favicon.svg',
    'assets/apple-touch-icon.png',
    'assets/og-default.png',
    'assets/styles.css',
    'assets/app.js'
  ];
  for (const rel of required) {
    assert.ok(fs.existsSync(path.join(DIST, rel)), `Missing dist/${rel}`);
  }
  for (const c of TOOL_CATEGORIES.filter((x) => x.id !== 'all')) {
    assert.ok(fs.existsSync(path.join(DIST, `category/${c.slug}/index.html`)), `Missing category ${c.slug}`);
  }
  for (const g of GUIDES) {
    assert.ok(fs.existsSync(path.join(DIST, `guides/${g.slug}/index.html`)), `Missing guide ${g.slug}`);
  }
  for (const t of TOOLS) {
    assert.ok(fs.existsSync(path.join(DIST, `tools/${t.slug}/index.html`)), `Missing tool HTML ${t.slug}`);
    assert.ok(fs.existsSync(path.join(DIST, `assets/tools/${t.slug}.js`)), `Missing tool JS ${t.slug}`);
  }
});

test('all HTML pages have unique titles/descriptions, valid canonicals, valid JSON-LD, and no broken internal links', () => {
  const htmlFiles = [
    'index.html',
    'tools/index.html',
    'guides/index.html',
    'about/index.html',
    'privacy/index.html',
    ...TOOL_CATEGORIES.filter((x) => x.id !== 'all').map((c) => `category/${c.slug}/index.html`),
    ...GUIDES.map((g) => `guides/${g.slug}/index.html`),
    ...TOOLS.map((t) => `tools/${t.slug}/index.html`)
  ];

  const titles = new Set();
  const descriptions = new Set();

  for (const file of htmlFiles) {
    const html = readDist(file);

    const titleMatch = html.match(/<title>([^<]+)<\/title>/);
    assert.ok(titleMatch, `Missing <title> in ${file}`);
    assert.ok(!titles.has(titleMatch[1]), `Duplicate title in ${file}: ${titleMatch[1]}`);
    titles.add(titleMatch[1]);

    const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
    assert.ok(descMatch, `Missing meta description in ${file}`);
    assert.ok(!descriptions.has(descMatch[1]), `Duplicate description in ${file}`);
    descriptions.add(descMatch[1]);

    const canonMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
    assert.ok(canonMatch, `Missing canonical in ${file}`);
    assert.ok(
      canonMatch[1].startsWith('https://tools.clickmedesign.com/'),
      `Canonical must target tools.clickmedesign.com in ${file}: ${canonMatch[1]}`
    );

    assert.match(html, /<h1>[\s\S]+?<\/h1>/, `Missing <h1> in ${file}`);

    // Validate all JSON-LD script blocks
    const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    if (file.startsWith('tools/') && file !== 'tools/index.html') {
      assert.ok(ldMatches.length >= 3, `Expected WebApplication + FAQPage + BreadcrumbList JSON-LD in ${file}`);
      const types = new Set();
      for (const m of ldMatches) {
        const parsed = JSON.parse(m[1]);
        assert.equal(parsed['@context'], 'https://schema.org');
        types.add(parsed['@type']);
      }
      assert.ok(types.has('WebApplication'), `Missing WebApplication schema in ${file}`);
      assert.ok(types.has('FAQPage'), `Missing FAQPage schema in ${file}`);
      assert.ok(types.has('BreadcrumbList'), `Missing BreadcrumbList schema in ${file}`);

      // Verify monetization slots & portfolio synergy links
      assert.match(html, /data-ad-slot="tool-native-sponsor"/, `Missing ad slot in ${file}`);
      assert.match(html, /data-affiliate-module="true"/, `Missing affiliate module in ${file}`);
      assert.ok(
        html.includes('rapidapi.com/jiratthapol/api/cleanpage-web-to-markdown-metadata-tech-stack') ||
          html.includes('rapidapi.com/jiratthapol/api/mailcheck-email-disposable-mx-spf-dmarc-validator') ||
          html.includes('rapidapi.com/jiratthapol/api/netintel-whois-rdap-ip-geolocation-dns-lookup') ||
          html.includes('apify.com/bugkerb'),
        `Missing holding portfolio CTA in ${file}`
      );
    } else {
      for (const m of ldMatches) {
        const parsed = JSON.parse(m[1]);
        assert.equal(parsed['@context'], 'https://schema.org');
      }
    }

    // Verify internal links & asset references resolve inside dist/
    const attrRefs = [...html.matchAll(/(?:href|src)="(\/[^"]*)"/g)].map((m) => m[1]);
    for (const ref of attrRefs) {
      assert.ok(resolveDistTarget(ref), `Broken internal asset/link ${ref} referenced in ${file}`);
    }
  }
});

test('sitemap.xml and robots.txt are valid and point strictly to tools.clickmedesign.com', () => {
  const robots = readDist('robots.txt');
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Sitemap: https:\/\/tools\.clickmedesign\.com\/sitemap\.xml/);

  const sitemap = readDist('sitemap.xml');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(locs.length, 5 + 4 + GUIDES.length + TOOLS.length);
  assert.equal(GUIDES.length, 10);
  for (const loc of locs) {
    assert.ok(loc.startsWith(`${SITE.baseUrl}/`));
    const relPath = loc.slice(SITE.baseUrl.length);
    assert.ok(resolveDistTarget(relPath), `Sitemap URL missing from dist: ${loc}`);
  }
});
