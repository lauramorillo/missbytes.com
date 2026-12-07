import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type BlogEntry = CollectionEntry<'blog'>;

export function getPostSlug(entry: BlogEntry): string {
  // entry.id is e.g. "es/ensenando-devsecops-asistente-ia" or "es/ensenando-devsecops-asistente-ia.md"
  return entry.id.replace(/^(es|en)\//, '').replace(/\.md$/, '');
}

export function getPostUrl(entry: BlogEntry): string {
  const slug = getPostSlug(entry);
  return entry.data.lang === 'es' ? `/blog/${slug}/` : `/en/blog/${slug}/`;
}

export function estimateReadingTime(body?: string): number {
  if (!body) return 2;
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 210));
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export async function getPostsByLang(lang: Lang): Promise<BlogEntry[]> {
  const all = await getCollection('blog', (entry) => entry.data.lang === lang);
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function findTranslatedCounterpart(entry: BlogEntry): Promise<BlogEntry | undefined> {
  const targetLang: Lang = entry.data.lang === 'es' ? 'en' : 'es';
  const matches = await getCollection(
    'blog',
    (candidate) =>
      candidate.data.lang === targetLang &&
      candidate.data.translationKey === entry.data.translationKey
  );
  return matches[0];
}
