import fs from 'node:fs';
import path from 'node:path';
import type { APIContext } from 'astro';
import sharp from 'sharp';
import { getPostsByLang, getPostSlug, type BlogEntry } from '../../../utils/posts';

export async function getStaticPaths() {
  const esPosts = await getPostsByLang('es');
  const enPosts = await getPostsByLang('en');
  return [...esPosts, ...enPosts]
    .filter((post) => Boolean(post.data.heroImage))
    .map((post) => ({
      params: { lang: post.data.lang, slug: getPostSlug(post) },
      props: { post },
    }));
}

export async function GET(context: APIContext) {
  const post = context.props.post as BlogEntry;
  const heroRel = (post.data.heroImage ?? '').replace(/^\/+/, '');
  const heroPath = path.resolve('public', heroRel);
  const fallbackPath = path.resolve('public/brand/og-default.jpg');
  const sourcePath = fs.existsSync(heroPath) ? heroPath : fallbackPath;

  const buffer = await sharp(sourcePath)
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .jpeg({ quality: 85, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(buffer), {
    headers: {
      'Content-Type': 'image/jpeg',
    },
  });
}
