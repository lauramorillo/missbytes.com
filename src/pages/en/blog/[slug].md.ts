import type { APIContext } from 'astro';
import { cvByLang } from '../../../data/cv';
import {
  getPostsByLang,
  getPostSlug,
  getPostUrl,
  findTranslatedCounterpart,
  type BlogEntry,
} from '../../../utils/posts';

export async function getStaticPaths() {
  const posts = await getPostsByLang('en');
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
  const esUrl = counterpart ? new URL(getPostUrl(counterpart), siteBase).toString() : undefined;
  const profile = cvByLang.en;

  const header = [
    `# ${post.data.title}`,
    '',
    `> Author: ${profile.name} (${profile.badge})`,
    `> Published: ${post.data.pubDate.toISOString().slice(0, 10)}`,
    `> Canonical URL: ${canonical}`,
    ...(esUrl ? [`> Versión en español: ${esUrl}`] : []),
    ...(post.data.tags.length ? [`> Tags: ${post.data.tags.join(', ')}`] : []),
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
