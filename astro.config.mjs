import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { escritorio, pendencias } from './src/data/escritorio.ts';

const faltam = pendencias();
if (faltam.length) {
  console.warn(`\n⚠  Dados de exemplo em src/data/escritorio.ts: ${faltam.join(', ')}.\n   O site fica com noindex até serem preenchidos.\n`);
}

export default defineConfig({
  site: escritorio.url,
  integrations: [sitemap()],
});
