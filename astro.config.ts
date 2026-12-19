import { defineConfig } from 'astro/config';
import { writeFile } from 'node:fs/promises';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { config as client } from './src/config/actif';
import { genererHeaders } from './src/config/headers';

export default defineConfig({
  site: client.site.url,
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' }, // CSP stricte : aucun style inline
  vite: { plugins: [tailwindcss()] },
  integrations: [
    sitemap({ filter: (p) => !p.includes('/merci/') }),
    {
      name: 'indexmap-headers',
      hooks: {
        'astro:build:done': async ({ dir, logger }) => {
          await writeFile(new URL('_headers', dir), genererHeaders(client));
          const manquants = (JSON.stringify(client).match(/\[À COMPLÉTER PAR LE CLIENT\]/g) ?? []).length;
          if (manquants) logger.warn(`${manquants} champ(s) [À COMPLÉTER PAR LE CLIENT] : NE PAS METTRE EN LIGNE.`);
          if (client.options.devis && !client.options.turnstileSiteKey) logger.warn('Devis activé sans turnstileSiteKey.');
        },
      },
    },
  ],
});
