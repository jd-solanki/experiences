// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui', '@nuxtjs/mdc'],
  css: ['~/assets/css/main.css'],
  icon: {
    // Static deploy has no icon API, so every icon ships in the client bundle.
    clientBundle: {
      scan: true,
      icons: [
        'lucide:copy',
        'lucide:copy-check',
        'lucide:chevron-down',
        'lucide:folder',
        'lucide:folder-open',
        'lucide:x',
        'vscode-icons:file-type-vue',
      ],
    },
  },
  nitro: {
    // Without it, Nitro detects Workers Builds and builds a Worker instead of static pages.
    preset: 'static',
    // Workers static assets redirect `/foo` to `/foo/` when only `foo/index.html` exists.
    prerender: { autoSubfolderIndex: false },
  },
})
