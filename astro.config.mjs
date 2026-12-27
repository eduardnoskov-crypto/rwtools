// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Домен и базовый путь можно переопределить при сборке — например, для GitHub Pages:
//   SITE_URL=https://user.github.io BASE_PATH=/repo npm run build
const rawBase = process.env.BASE_PATH || '/';
const base = rawBase.startsWith('/') ? rawBase : `/${rawBase}`;

export default defineConfig({
  site: process.env.SITE_URL || 'https://rwtools.ru',
  base,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
