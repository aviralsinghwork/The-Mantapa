// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://aviralsinghwork.github.io',
  base: process.env.NODE_ENV === 'production' ? '/The-Mantapa' : '/',
});
