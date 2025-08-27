import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  site: 'https://kiwanis-san-bernardino.netlify.app',
  build: {
    assets: 'assets'
  }
});