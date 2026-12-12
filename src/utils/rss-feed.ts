import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeStringify from 'rehype-stringify';
import type { Lang } from '../i18n/ui';
import { cvByLang } from '../data/cv';
import { getPostsByLang, getPostUrl } from './posts';

const mdProcessor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypeStringify, { allowDangerousHtml: true });

function absolutizeHtmlUrls(html: string, siteBase: URL): string {
  return html.replace(
    /\b(src|href|poster)=(["'])(\/[^"']*)\2/gi,
    (_full, attr: string, quote: string, relPath: string) => {
      const abs = new URL(relPath, siteBase).toString();
      return `${attr}=${quote}${abs}${quote}`;
    }
  );
}

export async function buildLocalizedRss(context: APIContext, lang: Lang) {
  const siteBase = new URL(context.site?.toString() ?? 'https://missbytes.com');
  const posts = await getPostsByLang(lang);
  const profile = cvByLang[lang];

  const items = await Promise.all(
    posts.map(async (post) => {
      const linkPath = getPostUrl(post);
      const canonicalUrl = new URL(linkPath, siteBase).toString();
      const rendered = String(await mdProcessor.process(post.body ?? ''));
      const absHtml = absolutizeHtmlUrls(rendered, siteBase);
      const canonicalFooter =
        lang === 'es'
          ? `<hr /><p><em>Publicado originalmente por ${profile.name} en <a href="${canonicalUrl}">${canonicalUrl}</a>.</em></p>`
          : `<hr /><p><em>Originally published by ${profile.name} at <a href="${canonicalUrl}">${canonicalUrl}</a>.</em></p>`;

      return {
        title: post.data.title,
        pubDate: post.data.pubDate,
        description: post.data.description,
        link: linkPath,
        categories: post.data.tags,
        author: profile.name,
        content: `${absHtml}\n${canonicalFooter}`,
      };
    })
  );

  return rss({
    title:
      lang === 'es'
        ? 'MissBytes · Laura Morillo-Velarde (ES)'
        : 'MissBytes · Laura Morillo-Velarde (EN)',
    description:
      lang === 'es'
        ? 'Artículos sobre Google Cloud, ingeniería de software y plataformas, bases de datos, IA aplicada y comunidad.'
        : 'Engineering articles on Google Cloud, platform engineering, databases, applied AI, and community.',
    site: siteBase,
    items,
    customData: `<language>${lang === 'es' ? 'es-es' : 'en-us'}</language>`,
  });
}
