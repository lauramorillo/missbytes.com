import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type BlogEntry = CollectionEntry<'blog'>;

function getParentFolder(entryId: string): string | undefined {
  const parts = entryId.replace(/\.md$/, '').split('/');
  return parts.length >= 2 ? parts.slice(0, -1).join('/') : undefined;
}

export function getPostSlug(entry: BlogEntry): string {
  if (entry.data.urlSlug) {
    return entry.data.urlSlug;
  }
  const parts = entry.id.replace(/\.md$/, '').split('/');
  const last = parts[parts.length - 1];
  if ((last === 'es' || last === 'en') && parts.length >= 2) {
    return parts[parts.length - 2].replace(/^\d{4}-\d{2}-\d{2}-/, '');
  }
  return last.replace(/^\d{4}-\d{2}-\d{2}-/, '');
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
  const parentFolder = getParentFolder(entry.id);
  const matches = await getCollection(
    'blog',
    (candidate) =>
      candidate.data.lang === targetLang &&
      (candidate.data.translationKey === entry.data.translationKey ||
        (parentFolder !== undefined && getParentFolder(candidate.id) === parentFolder))
  );
  return matches[0];
}
