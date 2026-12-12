import fs from 'node:fs';
import path from 'node:path';

const SITE_HOST = 'missbytes.com';
const KEY = 'b7e4c9a12d5f48309a6e1c3d8f2b5047';
const KEY_LOCATION = `https://${SITE_HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve('dist/sitemap.xml');

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('dist/sitemap.xml not found. Run `npm run build` first.');
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

console.log(`Submitting ${urlList.length} URLs to IndexNow (Bing / ChatGPT Search / Copilot)...`);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: SITE_HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
if (res.status >= 400) {
  console.warn(await res.text());
}
