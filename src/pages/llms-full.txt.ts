import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { cvByLang } from '../data/cv';
import { getPostsByLang, getPostUrl } from '../utils/posts';

export async function GET(context: APIContext) {
  const siteBase = new URL(context.site?.toString() ?? 'https://missbytes.com');
  const abs = (p: string) => new URL(p, siteBase).toString();

  const enPosts = await getPostsByLang('en');
  const esPosts = await getPostsByLang('es');
  const talks = (await getCollection('talks')).sort((a, b) => a.data.order - b.data.order);
  const profile = cvByLang.en;

  const sections: string[] = [
    `# MissBytes · Complete Technical Corpus (${profile.name})`,
    '',
    `> Author: ${profile.name} (${profile.headline})`,
    `> Canonical Website: ${abs('/')}`,
    `> Credentials: Google Developer Expert (GDE) in Google Cloud (2018–present), Google Cloud Certified Professional Cloud Architect.`,
    '',
    '## Author Bio',
    '',
    ...profile.bio,
    '',
    '---',
    '',
    '## Talks & Workshops Catalog',
    '',
    ...talks.map((talk) => {
      const evSummary = talk.data.events
        .map((e) => `${e.name} (${e.date.toISOString().slice(0, 10)}, ${e.location})`)
        .join('; ');
      return `### ${talk.data.title.en} / ${talk.data.title.es}\n- Type: ${talk.data.type}\n- Tags: ${talk.data.tags.join(', ')}\n- Summary: ${talk.data.summary.en}\n- Delivered at: ${evSummary}\n`;
    }),
    '---',
    '',
    '## Full Articles (English)',
    '',
    ...enPosts.map((post) => {
      const url = abs(getPostUrl(post));
      const date = post.data.pubDate.toISOString().slice(0, 10);
      return [
        `### ${post.data.title}`,
        `- Canonical URL: ${url}`,
        `- Published: ${date}`,
        `- Author: ${profile.name}`,
        `- Tags: ${post.data.tags.join(', ')}`,
        `- Summary: ${post.data.description}`,
        '',
        (post.body ?? '').trim(),
        '',
        '---',
        '',
      ].join('\n');
    }),
    '## Artículos Completos (Español)',
    '',
    ...esPosts.map((post) => {
      const url = abs(getPostUrl(post));
      const date = post.data.pubDate.toISOString().slice(0, 10);
      return [
        `### ${post.data.title}`,
        `- URL Canónica: ${url}`,
        `- Fecha: ${date}`,
        `- Autora: ${profile.name}`,
        `- Etiquetas: ${post.data.tags.join(', ')}`,
        `- Resumen: ${post.data.description}`,
        '',
        (post.body ?? '').trim(),
        '',
        '---',
        '',
      ].join('\n');
    }),
  ];

  return new Response(sections.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
