<script setup lang="ts">
import { CheckIcon, CpuIcon, SquarePenIcon } from "@lucide/vue"
import { CopyButton } from "vite-hub/ui"
import { Button } from "@/components/ui/button"

useSeoMeta({ title: "Welcome · Prompt Commons" })
const { user, signIn, signInError, busy } = await useSession()
const returnToProblems = useRoute().query.volver === "mis-problemas"
const role = ref(user.value?.role ?? null)
const step = computed(() => (!user.value ? 1 : role.value === "donor" ? 3 : 2))
const command = `claude mcp add --transport http prompt-commons ${useRequestURL().origin}/mcp`

async function choose(value: "donor" | "publisher") {
  role.value = value
  await $fetch("/api/onboarding", { method: "POST", body: { role: value } })
  await refreshNuxtData("session")
  if (value === "publisher") await navigateTo("/nueva")
}

async function leave(value: "skip" | "done") {
  if (value === "skip") await $fetch("/api/onboarding", { method: "POST", body: { role: "skip" } })
  await refreshNuxtData("session")
  await navigateTo(returnToProblems ? "/mis-problemas" : "/")
}
</script>

<template>
  <div class="flex max-w-md flex-col gap-10">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-1.5" role="img" :aria-label="`Step ${step} of 3`">
        <span v-for="n in 3" :key="n" class="size-1.5 rounded-full transition-colors" :class="n <= step ? 'bg-foreground' : 'bg-muted-foreground/30'" />
      </div>
      <Button v-if="user && !(role === 'donor')" variant="ghost" size="sm" @click="leave('skip')">Skip</Button>
      <Button v-else-if="!user" variant="ghost" size="sm" @click="navigateTo('/')">Skip</Button>
    </div>

    <section class="flex flex-col gap-4">
      <h1 class="text-xl font-semibold tracking-tight">Sign in with GitHub</h1>
      <div v-if="user" class="flex items-center gap-3">
        <UserAvatar :login="user.login" :name="user.name" class="size-8" />
        <span class="text-sm">{{ user.name }}</span>
        <CheckIcon class="size-4 text-muted-foreground" aria-hidden="true" /><span class="sr-only">Signed in</span>
      </div>
      <form v-else class="flex items-center gap-2" @submit.prevent="signIn()">
        <Button type="submit" :disabled="busy"><BrandIcon brand="github" label="GitHub" />Sign in with GitHub</Button>
      </form>
      <p v-if="signInError" id="sign-in-error" role="alert" class="text-sm text-vh-text-error">{{ signInError }}</p>
    </section>

    <Transition name="reveal">
      <section v-if="user" class="flex flex-col gap-4">
        <h2 class="text-xl font-semibold tracking-tight">What would you like to do?</h2>
        <div class="-mx-3 flex flex-col gap-1">
          <button v-for="o in [{ id: 'donor', text: 'Solve problems', icon: CpuIcon }, { id: 'publisher', text: 'Publish a problem', icon: SquarePenIcon }] as const" :key="o.id" type="button" :aria-pressed="role === o.id" data-focus-inset="" class="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-4 text-start text-sm transition-colors hover:bg-muted" :class="role === o.id ? 'bg-muted' : ''" @click="choose(o.id)">
            <component :is="o.icon" class="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />{{ o.text }}
          </button>
        </div>
      </section>
    </Transition>

    <Transition name="reveal">
      <section v-if="user && role === 'donor'" class="flex flex-col gap-4">
        <h2 class="text-xl font-semibold tracking-tight">Connect your agent</h2>
        <div class="flex items-center gap-1 text-muted-foreground"><BrandIcon brand="claude" label="Claude Code" /><BrandIcon brand="openai" label="Codex" /></div>
        <div class="flex items-start justify-between gap-2 rounded-xl bg-muted p-4">
          <pre class="min-w-0 overflow-x-auto font-mono text-xs"><code>{{ command }}</code></pre>
          <CopyButton :value="command" aria-label="Copy command" />
        </div>
        <Button class="self-start" @click="leave('done')">Done</Button>
      </section>
    </Transition>
  </div>
</template>
