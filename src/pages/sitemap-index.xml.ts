import type { APIContext } from 'astro';
import { getPostsByLang } from '../utils/posts';

export async function GET(context: APIContext) {
  const siteBase = new URL(context.site?.toString() ?? 'https://missbytes.com');
  const esPosts = await getPostsByLang('es');
  const latestPostDate = esPosts[0]?.data.pubDate.toISOString().slice(0, 10) ?? '2026-12-10';
  const sitemapUrl = new URL('/sitemap.xml', siteBase).toString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${sitemapUrl}</loc>
    <lastmod>${latestPostDate}</lastmod>
  </sitemap>
</sitemapindex>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
