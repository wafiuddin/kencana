import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    target: 'es2022',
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
