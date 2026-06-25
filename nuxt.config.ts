export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts',
    '@vueuse/nuxt',
  ],

  googleFonts: {
    families: {
      'Playfair Display': {
        wght: [400, 500, 600, 700, 800],
        ital: [400, 700],
      },
      Inter: {
        wght: [300, 400, 500, 600],
      },
    },
    display: 'swap',
    preload: true,
  },

  app: {
    head: {
      title: 'ASPACE STUDIO — Architecture & Design',
      htmlAttrs: { lang: 'id' },
      meta: [
        { name: 'description', content: 'ASPACE STUDIO adalah studio arsitektur dan desain premium yang merancang ruang fungsional, estetis, dan berkelanjutan.' },
        { name: 'keywords', content: 'arsitektur, desain interior, studio arsitektur, ASPACE, architecture studio, design' },
        { property: 'og:title', content: 'ASPACE STUDIO — Architecture & Design' },
        { property: 'og:description', content: 'Merancang ruang yang fungsional, estetis, dan berkelanjutan.' },
        { property: 'og:type', content: 'website' },
        { name: 'theme-color', content: '#000000' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  css: ['~/assets/css/main.css'],
})
