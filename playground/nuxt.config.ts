export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  telemetry: false,
  devtools: { enabled: false },
  components: false,
  app: {
    head: {
      title: 'Kencana • Vue design system',
      htmlAttrs: { lang: 'en' },
      meta: [
        {
          name: 'description',
          content: 'Explore Kencana components, themes and SVG icons for Vue 3.',
        },
      ],
    },
  },
  vite: { server: { fs: { allow: [new URL('..', import.meta.url).pathname] } } },
})
