// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const rawSite =
  process.env.SITE_URL ||
  process.env.CF_PAGES_URL ||
  'https://cuoteando.pages.dev';

const site = rawSite.replace(/\/$/, '');

// https://astro.build/config
export default defineConfig({
  site,
  integrations: [
    sitemap({
      // Ocultar /app y /en/app del sitemap mientras esté en Fase 1 pública
      filter: (page) => !/\/(?:en\/)?app\/?$/.test(new URL(page).pathname),
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es-AR',
          en: 'en-US',
        },
      },
    }),
  ],
});
