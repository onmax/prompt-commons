<script setup lang="ts">
import { Status } from "vite-hub/ui"
import { problemStatus } from "@/lib/format"

const props = defineProps<{ value: string }>()
</script>

<template>
  <span :title="problemStatus[props.value]!.label" class="inline-flex"><Status :tone="problemStatus[props.value]!.tone" /><span class="sr-only">{{ problemStatus[props.value]!.label }}</span></span>
</template>
