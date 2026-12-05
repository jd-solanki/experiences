// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  nitro: {
    // Without it, Nitro detects Workers Builds and builds a Worker instead of static pages.
    preset: 'static',
    // Workers static assets redirect `/foo` to `/foo/` when only `foo/index.html` exists.
    prerender: { autoSubfolderIndex: false },
  },
})
