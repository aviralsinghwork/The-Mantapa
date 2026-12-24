// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig(({ command }) => ({
  site: 'https://aviralsinghwork.github.io',
  base: command === 'dev' ? '/' : '/The-Mantapa',
}));
