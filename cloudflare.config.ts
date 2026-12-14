import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'links',
    compatibilityDate: '2026-09-01',
    domains: ['links.thomastp.ch'],
    workersDev: true,
    assets: { notFoundHandling: '404-page' },
  },
});