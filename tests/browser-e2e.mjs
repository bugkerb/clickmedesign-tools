import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

import { TOOLS } from '../src/config/tools.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '..', 'dist');
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};

function startStaticServer() {
  const server = http.createServer((req, res) => {
    const reqPath = (req.url || '/').split('?')[0];
    let filePath = path.join(DIST, reqPath === '/' ? 'index.html' : reqPath);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }
    if (!fs.existsSync(filePath)) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(fs.readFileSync(path.join(DIST, '404.html')));
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function run() {
  if (!fs.existsSync(CHROME_PATH)) {
    throw new Error(`Google Chrome binary not found at ${CHROME_PATH}`);
  }

  const { server, baseUrl } = await startStaticServer();
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu']
  });

  const errors = [];
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();

    page.on('pageerror', (err) => errors.push(`PAGEERROR [${page.url()}]: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`CONSOLE_ERROR [${page.url()}]: ${msg.text()}`);
    });
    page.on('response', (resp) => {
      if (resp.status() >= 400 && !resp.url().endsWith('/nonexistent-route')) {
        errors.push(`HTTP_${resp.status()} [${resp.url()}]`);
      }
    });

    // 1. Test Homepage, Search, Category Filter, Theme Toggle & Cmd+K
    await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
    const cardCount = await page.locator('[data-tool-card]').count();
    assert.equal(cardCount, TOOLS.length, 'Homepage should render all tool cards');

    await page.fill('#hub-search', 'favicon');
    const visibleFav = await page.locator('[data-tool-card]:visible').count();
    assert.ok(visibleFav >= 1, 'Search filter should keep Favicon tool visible');
    await page.fill('#hub-search', '');

    await page.click('[data-cat-filter="SEO & Meta"]');
    const seoCount = await page.locator('[data-tool-card]:visible').count();
    assert.equal(seoCount, 5, 'SEO & Meta category should show 5 tools');

    // Theme toggle dark <-> light
    const initialTheme = await page.getAttribute('html', 'data-theme');
    await page.click('#theme-toggle');
    const nextTheme = await page.getAttribute('html', 'data-theme');
    assert.notEqual(initialTheme, nextTheme, 'Theme toggle must switch html[data-theme]');

    // Command palette
    await page.click('#open-cmd-palette');
    assert.ok(await page.locator('#cmd-palette.open').isVisible(), 'Command palette should open');
    await page.keyboard.press('Escape');

    // 2. Test static, category & guide pages
    for (const staticPath of [
      '/tools/',
      '/guides/',
      '/about/',
      '/privacy/',
      '/category/seo-meta/',
      '/category/design-css/',
      '/category/images-media/',
      '/category/developer-data/',
      '/guides/og-image-size-and-meta-tags-cheatsheet/',
      '/guides/client-side-tools-vs-cleanpage-edge-api-scraping/',
      '/guides/thai-seo-meta-og-checklist/',
      '/guides/thai-webp-favicon-speed-guide/',
      '/guides/thai-utm-qr-tracking-guide/'
    ]) {
      await page.goto(`${baseUrl}${staticPath}`, { waitUntil: 'networkidle' });
      const h1 = await page.locator('h1').textContent();
      assert.ok(h1 && h1.trim().length > 0, `Missing H1 on ${staticPath}`);
    }

    // 3. Test every single one of the 12 tool pages interactively!
    // Tool 1: OG Meta
    await page.goto(`${baseUrl}/tools/og-meta-generator/`, { waitUntil: 'networkidle' });
    await page.fill('#og-title', 'Custom SEO Headline 2026');
    assert.match(await page.locator('#og-code').textContent(), /Custom SEO Headline 2026/);
    await page.click('[data-og-tab="discord"]');
    assert.match(await page.locator('#og-preview-stage').textContent(), /Custom SEO Headline 2026/);

    // Tool 2: Favicon Generator
    await page.goto(`${baseUrl}/tools/favicon-generator/`, { waitUntil: 'networkidle' });
    await page.fill('#fav-text', 'NX');
    await page.waitForFunction(() => document.querySelectorAll('#fav-sizes-grid img').length === 6);
    const favImgs = await page.locator('#fav-sizes-grid img').count();
    assert.equal(favImgs, 6, 'Favicon generator should render all 6 PNG previews');

    // Tool 3: WCAG Contrast
    await page.goto(`${baseUrl}/tools/wcag-color-contrast/`, { waitUntil: 'networkidle' });
    await page.fill('#wcag-fg-hex', '#9ca3af');
    await page.fill('#wcag-bg-hex', '#ffffff');
    await page.click('#wcag-fix-aa');
    const fixedRatioText = await page.locator('#wcag-ratio').textContent();
    const numericRatio = parseFloat(fixedRatioText);
    assert.ok(numericRatio >= 4.5, `Auto-Fix AA should reach >=4.5:1, got ${fixedRatioText}`);

    // Tool 4: CSS Generator
    await page.goto(`${baseUrl}/tools/css-generator/`, { waitUntil: 'networkidle' });
    assert.match(await page.locator('#css-code-out').textContent(), /linear-gradient/);
    await page.click('[data-css-mode="shadow"]');
    assert.match(await page.locator('#css-code-out').textContent(), /box-shadow:/);
    await page.click('[data-css-mode="glass"]');
    assert.match(await page.locator('#css-code-out').textContent(), /backdrop-filter:/);

    // Tool 5: SVG Optimizer
    await page.goto(`${baseUrl}/tools/svg-optimizer/`, { waitUntil: 'networkidle' });
    assert.match(await page.locator('#svg-savings').textContent(), /-\d/);
    await page.click('[data-svg-tab="jsx"]');
    assert.match(await page.locator('#svg-output').textContent(), /export function CustomIcon/);

    // Tool 6: Image Compressor
    await page.goto(`${baseUrl}/tools/image-compressor/`, { waitUntil: 'networkidle' });
    await page.click('#img-demo');
    await page.waitForSelector('#img-queue img');
    const zipDisabled = await page.isDisabled('#img-dl-zip');
    assert.equal(zipDisabled, false, 'ZIP button should enable after image compression');

    // Tool 7: JSON & TypeScript
    await page.goto(`${baseUrl}/tools/json-typescript/`, { waitUntil: 'networkidle' });
    await page.click('[data-jts-tab="ts"]');
    assert.match(await page.locator('#jts-output').textContent(), /export interface ApiPayload/);
    await page.click('[data-jts-tab="zod"]');
    assert.match(await page.locator('#jts-output').textContent(), /z\.object\(/);

    // Tool 8: HTML to Markdown & Table Studio
    await page.goto(`${baseUrl}/tools/html-to-markdown/`, { waitUntil: 'networkidle' });
    assert.match(await page.locator('#md-output').textContent(), /# Why Edge Markdown Extraction Matters/);
    await page.click('[data-md-mode="table"]');
    await page.click('#tbl-add-row');
    assert.match(await page.locator('#md-output').textContent(), /\| OG Meta Generator/);

    // Tool 9: QR & UTM Builder
    await page.goto(`${baseUrl}/tools/qr-utm-builder/`, { waitUntil: 'networkidle' });
    await page.click('[data-utm-preset="facebook-ads"]');
    assert.match(await page.locator('#utm-out').textContent(), /utm_source=facebook/);
    const qrSvgCount = await page.locator('#qr-stage svg path').count();
    assert.ok(qrSvgCount >= 1, 'QR Code SVG path must render');

    // Tool 10: Robots.txt & Schema JSON-LD
    await page.goto(`${baseUrl}/tools/robots-schema-generator/`, { waitUntil: 'networkidle' });
    await page.selectOption('#rb-ai', 'block-training');
    assert.match(await page.locator('#rs-output').textContent(), /User-agent: GPTBot/);
    await page.click('[data-rs-mode="schema"]');
    await page.selectOption('#sc-type', 'FAQPage');
    assert.match(await page.locator('#rs-output').textContent(), /"@type": "FAQPage"/);

    // Tool 11: JWT Decoder & Base64url
    await page.goto(`${baseUrl}/tools/jwt-decoder/`, { waitUntil: 'networkidle' });
    assert.match(await page.locator('#jwt-pay').textContent(), /Nina \(Project CEO\)/);
    assert.ok((await page.inputValue('#b64-enc')).length > 10);

    // Tool 12: Regex Tester
    await page.goto(`${baseUrl}/tools/regex-tester/`, { waitUntil: 'networkidle' });
    await page.click('[data-rx-preset="semver"]');
    assert.match(await page.locator('#rx-count').textContent(), /3 matches/);
    assert.ok((await page.locator('#rx-highlight mark').count()) === 3);

    // Tool 13: Cron Generator
    await page.goto(`${baseUrl}/tools/cron-generator/`, { waitUntil: 'networkidle' });
    await page.click('[data-cron-preset="0 0 * * *"]');
    assert.match(await page.locator('#cron-summary').textContent(), /00:00 UTC/);

    // Tool 14: URL Parser & Slugify
    await page.goto(`${baseUrl}/tools/url-slug-parser/`, { waitUntil: 'networkidle' });
    assert.ok(!(await page.locator('#url-clean-out').textContent()).includes('fbclid'));
    await page.click('[data-us-mode="slug"]');
    assert.match(await page.locator('#slug-out').textContent(), /how-optimize-opengraph/);

    // Tool 15: CSP & Security Headers
    await page.goto(`${baseUrl}/tools/csp-header-generator/`, { waitUntil: 'networkidle' });
    assert.match(await page.locator('#csp-out').textContent(), /Content-Security-Policy:/);
    await page.click('[data-csp-fmt="nginx"]');
    assert.match(await page.locator('#csp-out').textContent(), /add_header/);

    // Tool 16: UUID v7 & Password
    await page.goto(`${baseUrl}/tools/uuid-password-generator/`, { waitUntil: 'networkidle' });
    await page.selectOption('#ug-type', 'uuid7');
    assert.match(await page.locator('#ug-out').textContent(), /[0-9a-f]{8}-[0-9a-f]{4}-7/);

    // Tool 17: PX/REM & Fluid Clamp
    await page.goto(`${baseUrl}/tools/px-rem-tailwind-converter/`, { waitUntil: 'networkidle' });
    await page.fill('#u-px', '32');
    assert.equal(await page.inputValue('#u-rem'), '2');
    assert.match(await page.locator('#cl-out').textContent(), /clamp\(/);

    // Tool 18: SQL Formatter
    await page.goto(`${baseUrl}/tools/sql-formatter/`, { waitUntil: 'networkidle' });
    assert.match(await page.locator('#sql-out').textContent(), /SELECT u\.id/);
    await page.click('#sql-min-btn');
    assert.ok(!(await page.locator('#sql-out').textContent()).includes('\n'));

    // Tool 19: JSON <-> CSV & YAML
    await page.goto(`${baseUrl}/tools/json-csv-converter/`, { waitUntil: 'networkidle' });
    assert.match(await page.locator('#jcy-out').textContent(), /tool,category,free,latencyMs/);
    await page.click('[data-jcy-mode="yaml"]');
    assert.match(await page.locator('#jcy-out').textContent(), /tool: OG Meta Preview/);

    // Tool 20: Text Diff Checker
    await page.goto(`${baseUrl}/tools/text-diff-checker/`, { waitUntil: 'networkidle' });
    assert.match(await page.locator('#diff-stats').textContent(), /\+\d+ added/);

    // Tool 21: Word & Keyword Density
    await page.goto(`${baseUrl}/tools/word-keyword-counter/`, { waitUntil: 'networkidle' });
    await page.fill('#wc-in', 'SEO optimization tools accelerate technical SEO audits.');
    assert.match(await page.locator('#wc-metrics').textContent(), /Words\s*7/);
    assert.match(await page.locator('#wc-keywords').textContent(), /seo/);

    // Tool 22: HTML Entity Encoder
    await page.goto(`${baseUrl}/tools/html-entity-encoder/`, { waitUntil: 'networkidle' });
    assert.match(await page.inputValue('#ent-encoded'), /&lt;meta/);

    // Tool 23: Unix Timestamp Converter
    await page.goto(`${baseUrl}/tools/timestamp-converter/`, { waitUntil: 'networkidle' });
    assert.match(await page.locator('#ts-zones').textContent(), /Bangkok/);

    // Tool 24: Aspect Ratio Calculator
    await page.goto(`${baseUrl}/tools/aspect-ratio-calculator/`, { waitUntil: 'networkidle' });
    await page.click('[data-ar-w="1920"]');
    assert.match(await page.locator('#ar-stats').textContent(), /16:9/);

    // 4. Mobile responsive check (390x844) across hub and tool pages
    await page.setViewportSize({ width: 390, height: 844 });
    for (const mobilePath of ['/', '/tools/og-meta-generator/', '/tools/html-to-markdown/', '/tools/text-diff-checker/']) {
      await page.goto(`${baseUrl}${mobilePath}`, { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
      assert.equal(overflow, false, `Mobile viewport should have zero horizontal overflow on ${mobilePath}`);
    }

    assert.equal(errors.length, 0, `Browser errors detected:\n${errors.join('\n')}`);
    console.log(`E2E BROWSER VERIFICATION PASSED: ${TOOLS.length} interactive tools + hubs + categories + guides, dark/light theme, mobile layout, 0 JS/console/HTTP errors.`);
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
