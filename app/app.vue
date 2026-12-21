<script setup lang="ts">
import { Toaster } from "@/components/ui/toast"


useHead({
  meta: [{ name: "color-scheme", content: "light dark" }],
  link: [
    { rel: "icon", href: "/commons.svg", type: "image/svg+xml" },
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Geist:wght@400..600&family=Geist+Mono&display=swap" },
  ],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <Toaster />
</template>
