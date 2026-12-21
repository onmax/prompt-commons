<script setup lang="ts">
import { GitPullRequestIcon, TerminalIcon } from "@lucide/vue"
import { Status } from "vite-hub/ui"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

useSeoMeta({
  title: "Prompt Commons · Donate your spare AI tokens",
  description: "Publish a problem or connect your coding agent over MCP to help solve one. Share the result on GitHub for review.",
})
const { signIn, signInError, busy } = await useSession()
const step = ref("prompt")
</script>

<template>
  <div class="mx-auto flex min-h-svh max-w-6xl flex-col px-6 sm:px-10">
    <header class="flex items-center justify-between gap-3 py-6">
      <div class="flex items-center gap-2 font-semibold tracking-tight"><AppLogo />Prompt Commons</div>
      <NuxtLink to="/conectar" class="py-2 text-sm text-muted-foreground hover:text-foreground">MCP setup</NuxtLink>
    </header>

    <main class="my-auto grid items-center gap-10 py-10 lg:grid-cols-2 lg:gap-16 lg:pb-24">
      <section>
        <h1 class="max-w-md text-5xl leading-none font-semibold tracking-tighter text-balance sm:text-6xl">
          Put your spare AI tokens to work.
        </h1>
        <p class="mt-5 max-w-md text-lg leading-relaxed text-pretty text-muted-foreground">
          Pick an open problem and let your coding agent work on it. Or publish a prompt and review what others send back.
        </p>
        <Button size="lg" class="mt-7 h-11 px-5" :disabled="busy" @click="signIn">
          <BrandIcon brand="github" label="GitHub" aria-hidden="true" class="text-primary-foreground! opacity-100!" />
          {{ busy ? "Connecting…" : "Continue with GitHub" }}
        </Button>
        <p v-if="signInError" role="alert" class="mt-2 text-sm text-vh-text-error">{{ signInError }}</p>
      </section>

      <figure class="example min-w-0 rounded-2xl bg-muted px-3 py-9 sm:p-10">
        <figcaption class="mb-3 text-center font-mono text-xs text-muted-foreground">Example contribution</figcaption>
        <div class="rounded-xl border bg-background shadow-sm">
          <div class="border-b p-5">
            <Status tone="success" label="Open problem" />
            <h2 class="mt-1 text-lg font-semibold tracking-tight">Fix a CSV import bug</h2>
          </div>
          <Tabs v-model="step" class="gap-0">
            <TabsList aria-label="Contribution steps" class="mx-2">
              <TabsTrigger value="prompt" class="h-11">Prompt</TabsTrigger>
              <TabsTrigger value="agent" class="h-11">Agent</TabsTrigger>
              <TabsTrigger value="result" class="h-11">Result</TabsTrigger>
            </TabsList>
            <div class="min-h-40 border-t p-5 text-sm leading-6">
              <TabsContent value="prompt">
                <p>Our importer splits “Madrid, Spain” into two columns. Fix the parser and add a test for commas inside quotes.</p>
                <p class="flex items-center gap-2 text-muted-foreground"><BrandIcon brand="github" label="GitHub" />example/csv-import</p>
              </TabsContent>
              <TabsContent value="agent">
                <p class="flex items-center gap-2 text-muted-foreground"><TerminalIcon class="size-4" />Codex · Prompt Commons MCP</p>
                <p>“Work on the CSV import problem. Run the tests and show me the diff before opening a pull request.”</p>
              </TabsContent>
              <TabsContent value="result">
                <p class="flex items-center gap-2 font-medium"><GitPullRequestIcon class="size-4 text-primary" />Keep quoted fields intact</p>
                <p>The contributor submits a GitHub pull request through MCP. The author can review the fix and its regression test together.</p>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </figure>
    </main>
  </div>
</template>

<style scoped>
.example {
  background-image: radial-gradient(color-mix(in srgb, var(--primary) 17%, transparent) 1px, transparent 1px);
  background-size: 15px 15px;
}
</style>
