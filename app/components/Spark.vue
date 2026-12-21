<script setup lang="ts">
// Recent activity: one bar per day, taller when the person delivered more that day.
const props = defineProps<{ values: number[] }>()
const max = computed(() => Math.max(1, ...props.values))
</script>

<template>
  <span class="inline-flex h-5 items-end gap-px" role="img" :aria-label="`Activity over ${values.length} days`">
    <span v-for="(v, i) in values" :key="i" class="w-0.75 rounded-full" :class="v ? 'bg-muted-foreground' : 'bg-muted'" :style="{ height: `${v ? 30 + (v / max) * 70 : 15}%` }" />
  </span>
</template>
