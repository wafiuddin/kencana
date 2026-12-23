export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  css: ['@kaikid/kencana/css'],
  vue: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('kc-') } },
})
