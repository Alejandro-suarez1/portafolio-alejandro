// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// URL pública del sitio (canonical, Open Graph y sitemap).
// En Vercel se detecta sola; si usas dominio propio, define SITE_URL en Vercel.
const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:4321');

export default defineConfig({
  site,
  compressHTML: true,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  // Three.js pesa ~540 KB pero se descarga en diferido, solo para el 3D del inicio
  vite: { build: { chunkSizeWarningLimit: 600 } },
});
