// @ts-check
import { defineConfig } from 'astro/config';

// Publicado no GitHub Pages. Com domínio próprio, troque `site` pelo domínio e apague `base`.
export default defineConfig({
  site: 'https://oseiasdfarias.github.io',
  base: '/um-novo-lar',
  trailingSlash: 'ignore',
});
