import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { cvByLang } from '../data/cv';
import { getPostsByLang, getPostUrl, getPostSlug } from '../utils/posts';

export async function GET(context: APIContext) {
  const siteBase = new URL(context.site?.toString() ?? 'https://missbytes.com');
  const abs = (p: string) => new URL(p, siteBase).toString();

  const enPosts = await getPostsByLang('en');
  const esPosts = await getPostsByLang('es');
  const talks = (await getCollection('talks')).sort((a, b) => a.data.order - b.data.order);
  const profile = cvByLang.en;

  const lines: string[] = [
    `# MissBytes · ${profile.name}`,
    '',
    `> Official bilingual (English & Spanish) engineering blog, conference talks catalog, and career portfolio of ${profile.name} — Software & Cloud Platform Engineer since 2007, Tech Lead, Google Cloud Certified Professional Cloud Architect, and Google Developer Expert (GDE) in Google Cloud since 2018.`,
    '',
    'MissBytes publishes hands-on engineering benchmarks, real-world Google Cloud architectures (AlloyDB, PostgreSQL, Cloud Run, GKE/Kubernetes, BigQuery, Vertex AI, Firestore), Infrastructure as Code (Terraform), DevSecOps guardrails for AI coding agents, and lessons from 70+ technical talks and workshops across Europe.',
    '',
    `- Full LLM corpus: ${abs('/llms-full.txt')}`,
    `- RSS Feed (English): ${abs('/en/rss.xml')}`,
    `- RSS Feed (Español): ${abs('/rss.xml')}`,
    `- Sitemap: ${abs('/sitemap.xml')}`,
    `- GitHub: ${profile.links.github}`,
    `- LinkedIn: ${profile.links.linkedin}`,
    '',
    '## Core Sections',
    '',
    `- [Home (English)](${abs('/en/')}): Overview, featured engineering posts, and recent 2026 conference talks.`,
    `- [Inicio (Español)](${abs('/')}): Portada, últimos artículos técnicos y charlas destacadas.`,
    `- [Engineering Blog (English)](${abs('/en/blog/')}): All ${enPosts.length} technical articles in English.`,
    `- [Blog de Ingeniería (Español)](${abs('/blog/')}): Los ${esPosts.length} artículos técnicos en español.`,
    `- [Talks, Workshops & Community](${abs('/en/talks/')}): Catalog of ${talks.length} distinct talks/workshops delivered across 70+ live editions.`,
    `- [About & Resume / CV](${abs('/en/cv/')}): 19+ years of software engineering, Tech Lead & Platform Engineering career, certifications, and community leadership.`,
    '',
    '## Technical Articles (English)',
    '',
    ...enPosts.map((p) => {
      const htmlUrl = abs(getPostUrl(p));
      const mdUrl = abs(`/en/blog/${getPostSlug(p)}.md`);
      const date = p.data.pubDate.toISOString().slice(0, 10);
      const tags = p.data.tags.length ? ` [${p.data.tags.join(', ')}]` : '';
      return `- [${p.data.title}](${htmlUrl}) ([Markdown](${mdUrl})) (${date})${tags}: ${p.data.description}`;
    }),
    '',
    '## Artículos Técnicos (Español)',
    '',
    ...esPosts.map((p) => {
      const htmlUrl = abs(getPostUrl(p));
      const mdUrl = abs(`/blog/${getPostSlug(p)}.md`);
      const date = p.data.pubDate.toISOString().slice(0, 10);
      const tags = p.data.tags.length ? ` [${p.data.tags.join(', ')}]` : '';
      return `- [${p.data.title}](${htmlUrl}) ([Markdown](${mdUrl})) (${date})${tags}: ${p.data.description}`;
    }),
    '',
    '## Featured Conference Talks & Hands-On Workshops',
    '',
    ...talks.slice(0, 12).map((talk) => {
      const editions = talk.data.events.length;
      const slides = talk.data.slidesWebUrl ? ` · Slides: ${talk.data.slidesWebUrl}` : '';
      const video = talk.data.videoUrl ? ` · Video: ${talk.data.videoUrl}` : '';
      return `- **${talk.data.title.en}** (${talk.data.type}, ${editions} edition${editions === 1 ? '' : 's'}): ${talk.data.summary.en}${slides}${video}`;
    }),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
