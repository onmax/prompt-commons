<script setup lang="ts">
import { Button } from "@/components/ui/button"
// MCP OAuth: Better Auth sends a signed-in person here with a signed query when an agent asks for access.

const route = useRoute()
const error = ref("")
const busy = ref(false)
const clientId = computed(() => typeof route.query.client_id === "string" ? route.query.client_id : "")
const { data: client } = await useFetch<{ client_name?: string }>("/api/auth/oauth2/public-client", { query: { client_id: clientId }, immediate: Boolean(clientId) })

async function answer(accept: boolean) {
  busy.value = true
  error.value = ""
  try {
    const { url } = await $fetch<{ url: string }>("/api/auth/oauth2/consent", {
      method: "POST",
      body: { accept, oauth_query: window.location.search.slice(1) },
    })
    await navigateTo(url, { external: true })
  }
  catch {
    error.value = "Reconnect your agent and try again."
    busy.value = false
  }
}
</script>

<template>
  <main class="mx-auto flex min-h-80 max-w-sm flex-col justify-center gap-4 px-4">
    <h1 class="text-2xl font-bold tracking-tight">
      Connect {{ client?.client_name ?? "an agent" }}?
    </h1>
    <p class="text-muted-foreground">
      This agent can read public prompts, claim tasks and submit public results under your GitHub name.
    </p>
    <Button :disabled="busy" @click="answer(true)">Allow</Button>
    <Button variant="outline" :disabled="busy" @click="answer(false)">Cancel</Button>
    <p v-if="error" class="text-sm text-vh-text-error">
      {{ error }}
    </p>
  </main>
</template>
