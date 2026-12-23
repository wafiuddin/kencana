import { defineConfig } from 'vite'

export default defineConfig({
  // A missing asset must return 404 instead of the playground HTML.
  appType: 'mpa',
  base: '/kencana/',
  build: { outDir: 'playground/.output/public' },
  preview: { host: '127.0.0.1', port: 4184, strictPort: true },
})
