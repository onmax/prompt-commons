import tailwindcss from "@tailwindcss/vite"

export default defineNuxtConfig({
  modules: ["vite-doctor/nuxt", "vite-hub/nuxt", "@ui-sdk/vue/nuxt"],
  css: ["~/assets/css/main.css"],
  components: [{ path: "~/components", extensions: [".vue"], pathPrefix: false }],
  app: { head: { title: "Prompt Commons", htmlAttrs: { lang: "en" } } },
  // Vite, not Nitro, has to bundle these components: they import KaTeX's stylesheet, which Nitro cannot bundle.
  build: { transpile: ["vite-hub/ui"] },
  vite: { plugins: [tailwindcss()] },
  vitehub: {
    name: "prompt-commons",
    host: "cloudflare",
    cloudflare: { vars: true },
    console: true,
    auth: { redirects: { login: "/entrar" } },
    database: { driver: "cloudflare", databaseName: "prompt-commons", databaseId: "f915a6a4-d696-4876-b215-8337f990d29a", migrateOnDeploy: true },
    mcp: { auth: true, instructions: "Use tasks_list to find prompts, task_claim to get instructions and task_submit to share your result." },
  },
  nitro: { cloudflare: { wrangler: { workers_dev: false, preview_urls: false, routes: [{ pattern: "promptcommons.onmax.me", custom_domain: true }] } } },
  compatibilityDate: "2026-11-01",
})
