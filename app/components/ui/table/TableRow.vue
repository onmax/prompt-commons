<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{ class?: HTMLAttributes["class"] }>();
</script>

<template>
  <tr data-slot="table-row" :class="cn('transition-colors hover:bg-muted data-[state=selected]:bg-ui-bg-accented [&>td:first-child]:rounded-s-lg [&>td:last-child]:rounded-e-lg', props.class)">
    <slot />
  </tr>
</template>
