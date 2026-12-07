#!/usr/bin/env node
/**
 * Reusable WordPress WXR (.xml) importer for MissBytes (Astro).
 * Usage: npm run import:wordpress -- /path/to/wordpress-export.xml
 */
import fs from 'node:fs';
import path from 'node:path';
import { XMLParser } from 'fast-xml-parser';
import TurndownService from 'turndown';

const xmlPath = process.argv[2];
if (!xmlPath || !fs.existsSync(xmlPath)) {
  console.error('Usage: npm run import:wordpress -- <path-to-wordpress.xml>');
  process.exit(1);
}

const xml = fs.readFileSync(xmlPath, 'utf-8');
const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
});
const parsed = parser.parse(xml);
const items = parsed?.rss?.channel?.item ?? [];
const turndown = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced' });

let imported = 0;
for (const item of Array.isArray(items) ? items : [items]) {
  if (item['wp:post_type'] !== 'post' || item['wp:status'] !== 'publish') continue;
  const title = String(item.title ?? 'Untitled').trim();
  const slug = String(item['wp:post_name'] || `post-${item['wp:post_id']}`).replace(/-2$/, '');
  const pubDate = String(item['wp:post_date'] ?? '2020-01-01').slice(0, 10);
  const html = String(item['content:encoded'] ?? '');
  const md = turndown.turndown(html);

  const cats = Array.isArray(item.category) ? item.category : item.category ? [item.category] : [];
  const catSlugs = cats.map((c) => c?.['@_nicename']).filter(Boolean);
  const enCats = new Set(['miscellaneous', 'events', 'gadgets_and_accesories', 'software']);
  const lang = catSlugs.some((s) => enCats.has(s)) ? 'en' : 'es';

  const outFile = path.resolve('src/content/blog', lang, `${slug}.md`);
  if (fs.existsSync(outFile)) continue;

  const frontmatter = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(title)}`,
    `pubDate: ${pubDate}`,
    `lang: ${JSON.stringify(lang)}`,
    `translationKey: ${JSON.stringify(`wp-${slug}`)}`,
    `originalLang: ${JSON.stringify(lang)}`,
    `isTranslated: false`,
    `source: "wordpress"`,
    `tags: ["wordpress"]`,
    '---',
    '',
    md,
    '',
  ].join('\n');

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, frontmatter, 'utf-8');
  imported++;
}

console.log(`Imported ${imported} new WordPress posts.`);
