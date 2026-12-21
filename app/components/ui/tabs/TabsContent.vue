<script setup lang="ts">
import { TabsPanel } from "@ui-sdk/vue/tabs";

defineProps<{ value: string }>();
</script>

<template>
  <TabsPanel :value="value" data-slot="tabs-content" class="flex flex-col gap-4">
    <slot />
  </TabsPanel>
</template>
