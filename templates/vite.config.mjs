import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  build: {
    rolldownOptions: {
      input: ['index', 'sign-in', 'settings', 'onboarding'].map((page) =>
        resolve(import.meta.dirname, page + '.html'),
      ),
    },
  },
})
