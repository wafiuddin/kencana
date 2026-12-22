import vue from '@vitejs/plugin-vue'
import type { StorybookConfig } from '@storybook/vue3-vite'
const config: StorybookConfig = {
  framework: { name: '@storybook/vue3-vite', options: { docgen: 'vue-component-meta' } },
  async viteFinal(config) {
    const root = process.cwd().replaceAll('\\', '/') + '/'
    config.plugins = [
      ...(config.plugins ?? []),
      vue(),
      {
        name: 'kencana-relative-docgen-paths',
        apply: 'build',
        renderChunk(code) {
          // Vue docgen includes the build machine's absolute paths in sourceFiles.
          if (code.includes('sourceFiles') && code.includes(root))
            return code.replaceAll(root, '')
        },
      },
    ]
    return config
  },
  stories: ['../stories/**/*.stories.ts'],
  addons: ['@storybook/addon-docs'],
  staticDirs: [{ from: '../assets/brand', to: '/brand' }],
  features: { sidebarOnboardingChecklist: false },
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
}
export default config
