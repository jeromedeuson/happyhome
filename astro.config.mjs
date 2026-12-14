import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import secondeMain from './src/data/bien-seconde-main.json' with { type: 'json' };

// Un bien marqué « exemple » n'est pas indexé.
const exemple = secondeMain.bien?.exemple ? `/a-vendre/${secondeMain.bien.slug}/` : null;

export default defineConfig({
  site: 'https://happyhome.immo',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // Les pages de service ne vont pas dans le plan du site.
      filter: (page) => !/\/(merci|404)\/?$/.test(page) && !(exemple && page.endsWith(exemple)),
    }),
  ],
});
