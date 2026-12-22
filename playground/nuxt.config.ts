export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  telemetry: false,
  devtools: { enabled: false },
  components: false,
  app: {
    head: {
      title: 'Kencana • Malaysian design system',
      htmlAttrs: { lang: 'en' },
      meta: [
        {
          name: 'description',
          content: 'Explore Malaysian-inspired themes, icons and components for the web.',
        },
      ],
    },
  },
  vite: { server: { fs: { allow: [new URL('..', import.meta.url).pathname] } } },
})
