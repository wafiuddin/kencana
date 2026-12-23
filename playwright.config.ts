import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests/browser',
  outputDir: 'test-results/stories',
  use: {
    baseURL: 'http://127.0.0.1:4182',
    trace: 'retain-on-failure',
    viewport: { width: 1280, height: 900 },
  },
  timeout: 30000,
  workers: 2,
  fullyParallel: true,
  webServer: {
    command:
      'npm exec --offline -- vite preview --outDir storybook-static --host 127.0.0.1 --port 4182 --strictPort',
    url: 'http://127.0.0.1:4182/index.json',
    timeout: 20000,
  },
})
