<script setup lang="ts">
import { TabsTab } from "@ui-sdk/vue/tabs";

defineProps<{ value: string }>();
</script>

<template>
  <TabsTab :value="value" data-slot="tabs-trigger" data-focus-inset="" class="mb-0 h-auto cursor-pointer rounded-none border-0 bg-transparent px-2.5 py-1.5 text-sm font-normal text-muted-foreground transition-colors hover:bg-transparent hover:text-foreground data-selected:border-0 data-selected:bg-transparent data-selected:text-foreground">
    <slot />
  </TabsTab>
</template>
