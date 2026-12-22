import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
export default defineConfig({
  plugins: [vue()],
  build: {
    target: 'es2022',
    lib: {
      cssFileName: 'kencana',
      entry: { kencana: 'scripts/bundle.ts', tokens: 'composables/generated/tokens.ts' },
      formats: ['es', 'cjs'],
      fileName: (format, name) => name + (format === 'es' ? '.js' : '.cjs'),
    },
    rolldownOptions: { external: ['vue'] },
  },
})
