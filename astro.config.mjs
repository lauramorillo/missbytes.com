import { defineConfig } from 'astro/config';
import { remarkMermaid } from './src/utils/remark-mermaid.mjs';
import { rehypeTables } from './src/utils/rehype-tables.mjs';

export default defineConfig({
  site: 'https://missbytes.com',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    remarkPlugins: [remarkMermaid],
    rehypePlugins: [rehypeTables],
    shikiConfig: {
      theme: 'github-dark-dimmed',
      wrap: true,
    },
  },
});
