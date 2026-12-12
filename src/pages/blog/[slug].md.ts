import type { APIContext } from 'astro';
import { cvByLang } from '../../data/cv';
import {
  getPostsByLang,
  getPostSlug,
  getPostUrl,
  findTranslatedCounterpart,
  type BlogEntry,
} from '../../utils/posts';

export async function getStaticPaths() {
  const posts = await getPostsByLang('es');
  return posts.map((post) => ({
    params: { slug: getPostSlug(post) },
    props: { post },
  }));
}

export async function GET(context: APIContext) {
  const post = context.props.post as BlogEntry;
  const siteBase = new URL(context.site?.toString() ?? 'https://missbytes.com');
  const canonical = new URL(getPostUrl(post), siteBase).toString();
  const counterpart = await findTranslatedCounterpart(post);
  const enUrl = counterpart ? new URL(getPostUrl(counterpart), siteBase).toString() : undefined;
  const profile = cvByLang.es;

  const header = [
    `# ${post.data.title}`,
    '',
    `> Autora: ${profile.name} (${profile.badge})`,
    `> Fecha: ${post.data.pubDate.toISOString().slice(0, 10)}`,
    `> URL canónica: ${canonical}`,
    ...(enUrl ? [`> English version: ${enUrl}`] : []),
    ...(post.data.tags.length ? [`> Etiquetas: ${post.data.tags.join(', ')}`] : []),
    '',
    post.data.description,
    '',
    '---',
    '',
    (post.body ?? '').trim(),
    '',
  ].join('\n');

  return new Response(header, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
}
