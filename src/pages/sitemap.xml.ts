import type { APIContext } from 'astro';
import { getPostsByLang, getPostUrl, findTranslatedCounterpart } from '../utils/posts';

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

interface SitemapItem {
  loc: string;
  lastmod?: string;
  esHref: string;
  enHref: string;
}

export async function GET(context: APIContext) {
  const siteBase = new URL(context.site?.toString() ?? 'https://missbytes.com');
  const abs = (path: string) => new URL(path, siteBase).toString();

  const esPosts = await getPostsByLang('es');
  const enPosts = await getPostsByLang('en');
  const latestPostDate = esPosts[0]?.data.pubDate.toISOString().slice(0, 10) ?? '2026-12-10';

  const staticPairs: Array<{ es: string; en: string; lastmod: string }> = [
    { es: '/', en: '/en/', lastmod: latestPostDate },
    { es: '/blog/', en: '/en/blog/', lastmod: latestPostDate },
    { es: '/talks/', en: '/en/talks/', lastmod: '2026-12-09' },
    { es: '/cv/', en: '/en/cv/', lastmod: '2026-12-09' },
  ];

  const items: SitemapItem[] = [];

  for (const pair of staticPairs) {
    const esHref = abs(pair.es);
    const enHref = abs(pair.en);
    items.push({ loc: esHref, lastmod: pair.lastmod, esHref, enHref });
    items.push({ loc: enHref, lastmod: pair.lastmod, esHref, enHref });
  }

  for (const post of esPosts) {
    const esHref = abs(getPostUrl(post));
    const counterpart = await findTranslatedCounterpart(post);
    const enHref = counterpart ? abs(getPostUrl(counterpart)) : esHref;
    const lastmod = (post.data.updatedDate ?? post.data.pubDate).toISOString().slice(0, 10);
    items.push({ loc: esHref, lastmod, esHref, enHref });
  }

  for (const post of enPosts) {
    const enHref = abs(getPostUrl(post));
    const counterpart = await findTranslatedCounterpart(post);
    const esHref = counterpart ? abs(getPostUrl(counterpart)) : enHref;
    const lastmod = (post.data.updatedDate ?? post.data.pubDate).toISOString().slice(0, 10);
    items.push({ loc: enHref, lastmod, esHref, enHref });
  }

  const urlNodes = items
    .map(
      (item) => `  <url>
    <loc>${xmlEscape(item.loc)}</loc>${item.lastmod ? `\n    <lastmod>${item.lastmod}</lastmod>` : ''}
    <xhtml:link rel="alternate" hreflang="es" href="${xmlEscape(item.esHref)}" />
    <xhtml:link rel="alternate" hreflang="en" href="${xmlEscape(item.enHref)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEscape(item.enHref)}" />
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${urlNodes}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
