import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import articles from './scripts/articles-plugin.js';

export default defineConfig({
  plugins: [react(), articles()],
  // "/" for transpowertesting.com. The deploy workflow sets BASE_PATH while the site is still being
  // previewed at <user>.github.io/<repository>/.
  base: `${(process.env.BASE_PATH || '').replace(/\/$/, '')}/`,
  define: { __BUILD_YEAR__: new Date().getFullYear() },
  build: { assetsInlineLimit: 0 },
});
