import { defineConfig } from 'vite'
import { cpSync } from 'node:fs'

export default defineConfig({
  plugins: [
    {
      name: 'kencana-web-assets',
      closeBundle() {
        for (const [source, destination] of Object.entries({
          'assets/css': 'css',
          'assets/brand/mark.svg': 'mark.svg',
          'design-tokens': 'tokens',
          'THIRD-PARTY-NOTICES.md': 'THIRD-PARTY-NOTICES.md',
        }))
          cpSync(source, 'web/dist/' + destination, { recursive: true })
      },
    },
  ],
  build: {
    target: 'es2022',
    outDir: 'web/dist',
    lib: {
      cssFileName: 'kencana',
      entry: {
        index: 'web/bundle.ts',
        tokens: 'composables/generated/tokens.ts',
        icons: 'utils/icons.ts',
      },
      formats: ['es', 'cjs'],
      fileName: (format, name) => name + (format === 'es' ? '.js' : '.cjs'),
    },
  },
})
