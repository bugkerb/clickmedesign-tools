import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../src/config/site.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '..', 'dist');

async function main() {
  const sitemapPath = path.join(DIST, 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    throw new Error('dist/sitemap.xml not found. Run npm run build first.');
  }
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

  const payload = {
    host: new URL(SITE.baseUrl).hostname,
    key: SITE.indexNowKey,
    keyLocation: `${SITE.baseUrl}/${SITE.indexNowKey}.txt`,
    urlList
  };

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  });

  const body = await res.text();
  console.log(`IndexNow response: HTTP ${res.status} (${urlList.length} URLs submitted)`, body || '[empty body]');
  if (res.status >= 400) {
    process.exitCode = 1;
  }
}

main();
