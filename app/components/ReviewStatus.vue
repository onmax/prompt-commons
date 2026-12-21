<script setup lang="ts">
import { ShieldAlertIcon, ShieldCheckIcon } from "@lucide/vue"
import { Status } from "vite-hub/ui"
import { reviewStatus, scanStatus } from "@/lib/format"

const props = defineProps<{ kind: "review" | "scan", value: string }>()
const info = computed(() => (props.kind === "review" ? reviewStatus : scanStatus)[props.value]!)
</script>

<template>
  <span :title="info.label" class="inline-flex">
    <template v-if="kind === 'scan'">
      <ShieldAlertIcon v-if="value === 'flagged'" class="size-4 text-destructive" aria-hidden="true" />
      <ShieldCheckIcon v-else class="size-4 text-muted-foreground" aria-hidden="true" />
    </template>
    <Status v-else :tone="info.tone" />
    <span class="sr-only">{{ info.label }}</span>
  </span>
</template>
