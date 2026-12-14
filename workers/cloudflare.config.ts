import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'wa-redirect',
    entrypoint: './wa-worker.js',
    compatibilityDate: '2025-01-01',
    workersDev: true,
  },
});