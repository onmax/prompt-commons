<script setup lang="ts">
import { ChevronRightIcon } from "@lucide/vue"

defineProps<{ title: string, description?: string, parent?: { title: string, to: string } }>()
</script>

<template>
  <div class="flex min-w-0 flex-col gap-2">
    <nav v-if="parent" aria-label="Breadcrumb" class="flex items-center gap-1 text-sm text-muted-foreground">
      <NuxtLink :to="parent.to" class="hover:text-foreground">{{ parent.title }}</NuxtLink>
      <ChevronRightIcon class="size-3.5 opacity-60" aria-hidden="true" />
    </nav>
    <div class="flex min-w-0 flex-wrap items-start justify-between gap-3">
      <div class="min-w-0">
        <h1 class="text-xl font-semibold tracking-tight text-balance">{{ title }}</h1>
        <p v-if="description" class="mt-1.5 text-sm text-muted-foreground text-pretty">{{ description }}</p>
      </div>
      <slot />
    </div>
  </div>
</template>
