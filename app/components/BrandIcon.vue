<script setup lang="ts">
import { OrbitIcon } from "@lucide/vue"
import { brandPaths } from "@/lib/brands"

defineProps<{ brand: string, label: string }>()
</script>

<template>
  <span :title="label" class="inline-flex size-5 items-center justify-center text-foreground opacity-60 transition-opacity group-hover/row:opacity-80 hover:opacity-90!">
    <svg v-if="brandPaths[brand]" viewBox="0 0 24 24" class="size-4" fill="currentColor" role="img" :aria-label="label"><path :d="brandPaths[brand]" /></svg>
    <OrbitIcon v-else class="size-4" role="img" :aria-label="label" />
  </span>
</template>
