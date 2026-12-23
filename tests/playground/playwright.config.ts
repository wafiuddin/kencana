import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4183/kencana/'
const browsers = ['chromium', 'firefox', 'webkit'] as const

export default defineConfig({
  testDir: '.',
  testMatch: '**/*.e2e.ts',
  outputDir: '../../test-results/playground',
  projects: browsers.map((browserName) => ({ name: browserName, use: { browserName } })),
  use: {
    baseURL,
    reducedMotion: 'reduce',
    viewport: { width: 320, height: 844 },
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'node ../../playground/.output/server/index.mjs',
    env: { NITRO_HOST: '127.0.0.1', NITRO_PORT: '4183', NUXT_APP_BASE_URL: '/kencana/' },
    url: baseURL,
  },
})
