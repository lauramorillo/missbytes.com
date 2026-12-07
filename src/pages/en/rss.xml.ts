import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPostsByLang, getPostUrl } from '../../utils/posts';

export async function GET(context: APIContext) {
  const posts = await getPostsByLang('en');
  return rss({
    title: 'MissBytes · Laura Morillo-Velarde (EN)',
    description: 'Engineering articles on Google Cloud, software craft, applied AI, and community.',
    site: context.site ?? 'https://missbytes.com',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: getPostUrl(post),
    })),
    customData: `<language>en-us</language>`,
  });
}
