<script setup lang="ts">
import { CpuIcon, SquarePenIcon } from "@lucide/vue"
import { Button, buttonVariants } from "@/components/ui/button"

useSeoMeta({ title: "Quick start · Prompt Commons" })
const { user, saveRole, signIn, signInError, busy } = await useSession()
const returnToProblems = useRoute().query.volver === "mis-problemas"
const destination = returnToProblems ? "/mis-problemas" : "/"
const saving = ref(false)
const saveError = ref("")

async function choose(role: "donor" | "publisher" | "skip") {
  if (saving.value) return
  saving.value = true
  saveError.value = ""
  try {
    await saveRole(role)
    if (role === "publisher") await navigateTo("/nueva")
    if (role === "skip") await navigateTo(destination)
  } catch (error) {
    if (error instanceof Error && "statusCode" in error && error.statusCode === 401) {
      clearNuxtData("session")
      signInError.value = "Your session expired. Sign in again to choose how to contribute."
      return
    }
    saveError.value = "Couldn’t save your choice. Select it again to retry."
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="flex max-w-lg flex-col gap-6">
    <div class="flex items-center justify-between gap-2">
      <h1 class="text-xl font-semibold tracking-tight">Quick start</h1>
      <Button v-if="user && user.role !== 'donor'" variant="ghost" class="h-11" :aria-disabled="saving" @click="choose('skip')">Skip</Button>
      <NuxtLink v-else-if="!user" :to="destination" :class="[buttonVariants({ variant: 'ghost' }), 'h-11']">Skip</NuxtLink>
    </div>

    <section v-if="!user" class="flex flex-col items-start gap-3">
      <p class="text-sm">Sign in to solve a prompt with your own agent or publish one for others.</p>
      <Button class="h-11" :disabled="busy" @click="signIn()">
        <BrandIcon brand="github" label="GitHub" aria-hidden="true" class="text-primary-foreground! opacity-100!" />
        {{ busy ? "Connecting…" : "Sign in with GitHub" }}
      </Button>
      <p v-if="signInError" role="alert" class="text-sm text-vh-text-error">{{ signInError }}</p>
    </section>

    <section v-else class="flex flex-col gap-3">
      <p class="text-sm text-muted-foreground [overflow-wrap:anywhere]">Signed in as <strong class="font-medium text-foreground">{{ user.login }}</strong></p>
      <div class="-mx-3 flex flex-col gap-1">
        <Button variant="ghost" v-for="o in [{ id: 'donor', text: 'Solve problems', icon: CpuIcon }, { id: 'publisher', text: 'Publish a problem', icon: SquarePenIcon }] as const" :key="o.id" type="button" :aria-pressed="user.role === o.id" :aria-disabled="saving" data-focus-inset="" class="h-11 justify-start gap-3 rounded-xl font-normal hover:bg-muted aria-pressed:bg-muted aria-disabled:cursor-progress" @click="choose(o.id)">
          <component :is="o.icon" class="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />{{ o.text }}
        </Button>
      </div>
      <p v-if="saving" role="status" class="text-sm text-muted-foreground">Saving your choice…</p>
      <p v-if="saveError" role="alert" class="text-sm text-vh-text-error">{{ saveError }}</p>
    </section>

    <Transition name="reveal">
      <section v-if="user?.role === 'donor'" class="flex flex-col gap-4">
        <h2 class="text-base font-medium">Connect your agent</h2>
        <AgentSetup />
        <NuxtLink :to="destination" :class="[buttonVariants(), 'h-11 self-start']">{{ returnToProblems ? "View my problems" : "Explore problems" }}</NuxtLink>
      </section>
    </Transition>
  </div>
</template>
