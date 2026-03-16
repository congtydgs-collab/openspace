// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://muoiviet.netlify.app',
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
