import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';

import { GUIDES } from './config/guides.mjs';
import { SITE } from './config/site.mjs';
import { TOOL_CATEGORIES, TOOLS } from './config/tools.mjs';
import { encodeIcoFromPngs } from './core/favicon.mjs';
import { renderCategoryPage, renderGuidePage, renderGuidesIndexPage } from './templates/guides.mjs';
import { renderHomePage } from './templates/home.mjs';
import { renderToolPage } from './templates/tool-page.mjs';
import {
  render404Page,
  renderAboutPage,
  renderPrivacyPage,
  renderToolsDirectoryPage
} from './templates/static-pages.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeOut(relPath, content) {
  const full = path.join(DIST, relPath);
  ensureDir(path.dirname(full));
  fs.writeFileSync(full, content);
}

function copyDir(src, dest) {
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const sPath = path.join(src, entry.name);
    const dPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(sPath, dPath);
    } else {
      fs.copyFileSync(sPath, dPath);
    }
  }
}

function buildBrandIconPng(size) {
  const png = new PNG({ width: size, height: size });
  const radius = size * 0.24;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const idx = (size * y + x) << 2;
      // Rounded square corner distance
      const cx = Math.min(x, size - 1 - x);
      const cy = Math.min(y, size - 1 - y);
      let alpha = 255;
      if (cx < radius && cy < radius) {
        const dx = radius - cx;
        const dy = radius - cy;
        if (dx * dx + dy * dy > radius * radius) alpha = 0;
      }

      const t = (x + y) / (2 * size);
      // Emerald #10b981 (16,185,129) -> Blue #2563eb (37,99,235)
      let r = Math.round(16 * (1 - t) + 37 * t);
      let g = Math.round(185 * (1 - t) + 99 * t);
      let b = Math.round(129 * (1 - t) + 235 * t);

      // Draw crisp white geometric chevron/frame in center
      const nx = x / size;
      const ny = y / size;
      const onRing =
        nx >= 0.25 &&
        nx <= 0.75 &&
        ny >= 0.25 &&
        ny <= 0.75 &&
        (nx < 0.36 || nx > 0.64 || ny < 0.36 || ny > 0.64) &&
        !(nx > 0.56 && ny > 0.42 && ny < 0.58);
      if (onRing) {
        r = 255;
        g = 255;
        b = 255;
      }

      png.data[idx] = r;
      png.data[idx + 1] = g;
      png.data[idx + 2] = b;
      png.data[idx + 3] = alpha;
    }
  }
  return new Uint8Array(PNG.sync.write(png));
}

function buildDefaultOgPng() {
  const width = 1200;
  const height = 630;
  const png = new PNG({ width, height });

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const idx = (width * y + x) << 2;
      // Deep obsidian base #080b11 with subtle emerald/blue glow
      const d1 = Math.hypot((x - 240) / 520, (y - 160) / 360);
      const d2 = Math.hypot((x - 980) / 560, (y - 500) / 380);
      const glow1 = Math.max(0, 1 - d1);
      const glow2 = Math.max(0, 1 - d2);

      let r = Math.round(8 + glow1 * 12 + glow2 * 18);
      let g = Math.round(11 + glow1 * 75 + glow2 * 38);
      let b = Math.round(17 + glow1 * 52 + glow2 * 110);

      // Subtle card border
      const inCard = x >= 80 && x <= 1120 && y >= 80 && y <= 550;
      const onBorder =
        inCard && (x <= 82 || x >= 1118 || y <= 82 || y >= 548);
      if (onBorder) {
        r = 45;
        g = 64;
        b = 95;
      } else if (x >= 130 && x <= 290 && y >= 150 && y <= 162) {
        // Accent pill bar
        r = 16;
        g = 185;
        b = 129;
      } else if (x >= 130 && x <= 780 && y >= 210 && y <= 248) {
        // Headline block motif
        r = 238;
        g = 242;
        b = 249;
      } else if (x >= 130 && x <= 620 && y >= 278 && y <= 304) {
        r = 148;
        g = 163;
        b = 184;
      } else if (x >= 130 && x <= 320 && y >= 390 && y <= 448) {
        // Primary CTA pill motif
        r = 16;
        g = 185;
        b = 129;
      } else if (x >= 344 && x <= 534 && y >= 390 && y <= 448) {
        r = 28;
        g = 38;
        b = 58;
      }

      png.data[idx] = Math.min(255, r);
      png.data[idx + 1] = Math.min(255, g);
      png.data[idx + 2] = Math.min(255, b);
      png.data[idx + 3] = 255;
    }
  }
  return new Uint8Array(PNG.sync.write(png));
}

function buildSitemapXml() {
  const staticPaths = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/tools/', priority: '0.9', changefreq: 'weekly' },
    { path: '/guides/', priority: '0.9', changefreq: 'weekly' },
    { path: '/about/', priority: '0.5', changefreq: 'monthly' },
    { path: '/privacy/', priority: '0.4', changefreq: 'monthly' }
  ];

  const categoryPaths = TOOL_CATEGORIES.filter((c) => c.id !== 'all').map((c) => ({
    path: `/category/${c.slug}/`,
    priority: '0.85',
    changefreq: 'weekly'
  }));

  const guidePaths = GUIDES.map((g) => ({
    path: `/guides/${g.slug}/`,
    priority: '0.85',
    changefreq: 'weekly'
  }));

  const toolPaths = TOOLS.map((t) => ({
    path: `/tools/${t.slug}/`,
    priority: '0.9',
    changefreq: 'weekly'
  }));

  const urls = [...staticPaths, ...categoryPaths, ...guidePaths, ...toolPaths]
    .map(
      (u) => `  <url>
    <loc>${SITE.baseUrl}${u.path}</loc>
    <lastmod>${SITE.buildDate}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function buildRobots() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE.baseUrl}/sitemap.xml
`;
}

function buildFeedXml() {
  const items = [
    ...TOOLS.map((t) => ({
      title: t.name,
      link: `${SITE.baseUrl}/tools/${t.slug}/`,
      desc: t.seoDescription
    })),
    ...GUIDES.map((g) => ({
      title: g.title,
      link: `${SITE.baseUrl}/guides/${g.slug}/`,
      desc: g.seoDescription
    }))
  ]
    .map(
      (item) => `  <item>
    <title>${item.title.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</title>
    <link>${item.link}</link>
    <guid>${item.link}</guid>
    <description>${item.desc.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</description>
  </item>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>${SITE.name}</title>
  <link>${SITE.baseUrl}/</link>
  <description>${SITE.description}</description>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
</channel>
</rss>
`;
}

function buildHeaders() {
  return `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/*
  Cache-Control: public, max-age=604800, stale-while-revalidate=86400

/sitemap.xml
  Content-Type: application/xml; charset=utf-8
  Cache-Control: public, max-age=3600

/feed.xml
  Content-Type: application/rss+xml; charset=utf-8
  Cache-Control: public, max-age=3600

/robots.txt
  Content-Type: text/plain; charset=utf-8
  Cache-Control: public, max-age=3600
`;
}

function main() {
  fs.rmSync(DIST, { recursive: true, force: true });
  ensureDir(DIST);

  // Copy static assets and core ESM modules
  copyDir(path.join(__dirname, 'assets'), path.join(DIST, 'assets'));
  copyDir(path.join(__dirname, 'core'), path.join(DIST, 'assets', 'core'));

  // Brand vector & raster icons + default OG image
  const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#2563eb"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g)"/><path d="M22 20h18v7H29v10h11v7H22V20z" fill="#fff"/></svg>\n`;
  writeOut('assets/favicon.svg', svgIcon);

  const icoBytes = encodeIcoFromPngs([
    { width: 16, height: 16, pngBytes: buildBrandIconPng(16) },
    { width: 32, height: 32, pngBytes: buildBrandIconPng(32) },
    { width: 48, height: 48, pngBytes: buildBrandIconPng(48) }
  ]);
  writeOut('favicon.ico', icoBytes);
  writeOut('assets/apple-touch-icon.png', buildBrandIconPng(180));
  writeOut('assets/og-default.png', buildDefaultOgPng());

  // Render pages
  writeOut('index.html', renderHomePage());
  writeOut('tools/index.html', renderToolsDirectoryPage());
  writeOut('guides/index.html', renderGuidesIndexPage());
  writeOut('about/index.html', renderAboutPage());
  writeOut('privacy/index.html', renderPrivacyPage());
  writeOut('404.html', render404Page());

  const categories = TOOL_CATEGORIES.filter((c) => c.id !== 'all');
  for (const cat of categories) {
    writeOut(`category/${cat.slug}/index.html`, renderCategoryPage(cat));
  }

  for (const guide of GUIDES) {
    writeOut(`guides/${guide.slug}/index.html`, renderGuidePage(guide));
  }

  for (const tool of TOOLS) {
    writeOut(`tools/${tool.slug}/index.html`, renderToolPage(tool));
  }

  // SEO, IndexNow & Cloudflare Pages config
  writeOut('sitemap.xml', buildSitemapXml());
  writeOut('feed.xml', buildFeedXml());
  writeOut('robots.txt', buildRobots());
  writeOut(`${SITE.indexNowKey}.txt`, `${SITE.indexNowKey}\n`);
  writeOut('_headers', buildHeaders());

  console.log(
    `Built ${TOOLS.length} tool pages + ${categories.length} category hubs + ${GUIDES.length} SEO guides + 6 hub/static pages into ${DIST}`
  );
}

main();
