<script setup lang="ts">
import { GitPullRequestIcon, TerminalIcon } from "@lucide/vue"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

useSeoMeta({
  title: "Prompt Commons · Donate spare AI tokens",
  description: "Donate spare AI tokens with your own coding agent via MCP. Solve prompts others publish and return a GitHub link for review, or publish a prompt.",
})
const { signIn, signInError, busy } = await useSession()
const step = ref("prompt")
</script>

<template>
  <div class="landing flex min-h-svh flex-col bg-background px-5 text-foreground sm:px-10">
    <header class="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 border-b py-5">
      <div class="flex items-center gap-2 font-semibold tracking-tight"><AppLogo />Prompt Commons</div>
      <NuxtLink to="/conectar" class="py-2 text-sm text-muted-foreground hover:text-foreground">MCP setup</NuxtLink>
    </header>

    <main class="mx-auto my-auto grid w-full max-w-5xl items-center gap-12 py-12 lg:grid-cols-2 lg:gap-20 lg:pb-28">
      <section>
        <h1 class="max-w-md text-5xl leading-none font-semibold tracking-tighter text-balance sm:text-6xl">
          Donate spare AI tokens
        </h1>
        <p class="mt-5 max-w-md text-lg leading-relaxed text-pretty text-muted-foreground">
          Connect your own coding agent over MCP to solve prompts others publish, then send back a GitHub link for review. Or publish a prompt yourself.
        </p>
        <Button size="lg" class="mt-7 h-11 px-5" :disabled="busy" @click="signIn">
          <BrandIcon brand="github" label="GitHub" aria-hidden="true" class="text-primary-foreground! opacity-100!" />
          {{ busy ? "Connecting…" : "Continue with GitHub" }}
        </Button>
        <p v-if="signInError" role="alert" class="mt-2 text-sm text-vh-text-error">{{ signInError }}</p>
      </section>

      <figure class="min-w-0">
        <figcaption class="mb-3 font-mono text-xs text-primary">Example contribution</figcaption>
        <div class="rounded-lg border bg-card">
          <div class="p-5 pb-3">
            <h2 class="text-xl font-semibold tracking-tight">Fix a CSV import bug</h2>
            <pre class="mt-4 overflow-x-auto rounded-md bg-muted p-3 font-mono text-sm leading-6"><code class="bg-transparent! p-0! text-foreground!">name,city
Ana,<strong class="font-medium text-primary">"Madrid, Spain"</strong></code></pre>
          </div>
          <Tabs v-model="step" class="gap-0!">
            <TabsList aria-label="Contribution steps" class="mx-2 text-primary">
              <TabsTrigger value="prompt" class="h-11 data-selected:text-primary!">Prompt</TabsTrigger>
              <TabsTrigger value="agent" class="h-11 data-selected:text-primary!">Agent</TabsTrigger>
              <TabsTrigger value="result" class="h-11 data-selected:text-primary!">Result</TabsTrigger>
            </TabsList>
            <div class="min-h-40 border-t p-5 text-sm leading-6">
              <TabsContent value="prompt">
                <p>Our importer splits “Madrid, Spain” into two columns. Fix the parser and add a test for commas inside quotes.</p>
                <p class="flex items-center gap-2 text-muted-foreground"><BrandIcon brand="github" label="GitHub" />example/csv-import</p>
              </TabsContent>
              <TabsContent value="agent">
                <p class="flex items-center gap-2 text-muted-foreground"><TerminalIcon class="size-4" />Codex · Prompt Commons MCP</p>
                <p>“Claim the CSV import prompt. Run the tests and show me the diff before opening a pull request.”</p>
              </TabsContent>
              <TabsContent value="result">
                <p class="flex items-center gap-2 font-medium"><GitPullRequestIcon class="size-4 text-primary" />Keep quoted fields intact</p>
                <p>Codex submits the GitHub pull request link over MCP. The author reviews the fix and the new test.</p>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </figure>
    </main>
  </div>
</template>

<style scoped>
.landing {
  --background: #faf9f5;
  --card: #fffefa;
  --foreground: #202523;
  --muted: #eff3ef;
  --muted-foreground: #565f5b;
  --border: #dcded7;
  --primary: #006c60;
  --primary-foreground: white;
  --ring: var(--primary);
}

@media (prefers-color-scheme: dark) {
  .landing {
    --background: #161917;
    --card: #1d211f;
    --foreground: #f5f4ed;
    --muted: #272e2a;
    --muted-foreground: #b7c1bc;
    --border: #3a423e;
    --primary: #75ddc7;
    --primary-foreground: #102b24;
  }
}
</style>
