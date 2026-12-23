import { defineConfig } from '@playwright/test'
import playground from './playwright.config'

const baseURL = 'http://127.0.0.1:4184/kencana/'

export default defineConfig({
  ...playground,
  testMatch: ['**/*.e2e.ts', '**/*.pages.ts'],
  outputDir: '../../test-results/pages',
  use: { ...playground.use, baseURL },
  webServer: {
    command: 'npm exec --offline -- vite preview --config tests/playground/vite.config.ts',
    cwd: '../..',
    url: baseURL + 'storybook/index.json',
  },
})
