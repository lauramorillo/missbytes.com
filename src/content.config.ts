import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    urlSlug: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    lang: z.enum(['es', 'en']),
    translationKey: z.string(),
    originalLang: z.enum(['es', 'en']),
    isTranslated: z.boolean().default(false),
    source: z.enum(['medium', 'wordpress', 'missbytes']).default('missbytes'),
    originalUrl: z.string().optional(),
    heroImage: z.string().optional(),
    tags: z.array(z.string()).default([]),
    devto: z.boolean().optional(),
    devtoPersonal: z.boolean().optional(),
  }),
});

const talks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/talks' }),
  schema: z.object({
    id: z.string(),
    type: z.enum(['talk', 'workshop']),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    title: z.object({
      es: z.string(),
      en: z.string(),
    }),
    summary: z.object({
      es: z.string(),
      en: z.string(),
    }),
    tags: z.array(z.string()).default([]),
    languages: z.array(z.enum(['es', 'en'])).default(['es']),
    slidesWebUrl: z.string().optional(),
    slidesPdfUrl: z.string().optional(),
    slidesPptxUrl: z.string().optional(),
    videoUrl: z.string().optional(),
    repoUrl: z.string().optional(),
    events: z.array(
      z.object({
        name: z.string(),
        date: z.coerce.date(),
        location: z.string(),
        lang: z.enum(['es', 'en']).default('es'),
        attendees: z.number().optional(),
        eventUrl: z.string().optional(),
        slidesUrl: z.string().optional(),
        videoUrl: z.string().optional(),
      })
    ),
  }),
});

export const collections = { blog, talks };
