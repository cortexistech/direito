import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { escritorio, pendencias } from './src/data/escritorio.ts';

const faltam = pendencias();
if (faltam.length) {
  console.warn(`\n⚠  Dados de exemplo em src/data/escritorio.ts: ${faltam.join(', ')}.\n   O site fica com noindex até serem preenchidos.\n`);
}

export default defineConfig({
  // O GitHub Pages informa endereço e subpasta pelo workflow; nos demais casos vale escritorio.ts.
  site: process.env.SITE_URL || escritorio.url,
  base: process.env.SITE_BASE || '/',
  devToolbar: { enabled: false }, integrations: [sitemap()],
});
