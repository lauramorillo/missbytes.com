import type { APIContext } from 'astro';
import { buildLocalizedRss } from '../../utils/rss-feed';

export async function GET(context: APIContext) {
  return buildLocalizedRss(context, 'en');
}
