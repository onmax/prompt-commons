<script setup lang="ts">
import { Button } from "@/components/ui/button"

useSeoMeta({ title: "Sign in · Prompt Commons" })
const { signIn, signInError, busy } = await useSession()
</script>

<template>
  <div class="mx-auto mt-[12vh] flex max-w-sm flex-col items-center gap-4 text-center">
    <AppLogo class="size-10" />
    <h1 class="text-xl font-semibold tracking-tight">Sign in to Prompt Commons</h1>
    <Button :disabled="busy" @click="signIn"><BrandIcon brand="github" label="GitHub" />Continue with GitHub</Button>
    <p v-if="signInError" role="alert" class="text-sm text-vh-text-error">{{ signInError }}</p>
  </div>
</template>
