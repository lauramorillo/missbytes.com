import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPostsByLang, getPostUrl } from '../utils/posts';

export async function GET(context: APIContext) {
  const posts = await getPostsByLang('es');
  return rss({
    title: 'MissBytes · Laura Morillo-Velarde (ES)',
    description: 'Artículos sobre Google Cloud, ingeniería de software, IA aplicada y comunidad.',
    site: context.site ?? 'https://missbytes.com',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: getPostUrl(post),
    })),
    customData: `<language>es-es</language>`,
  });
}
