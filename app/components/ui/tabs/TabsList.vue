<script setup lang="ts">
import { TabsIndicator, TabsList as TabsListPart } from "@ui-sdk/vue/tabs";
</script>

<template>
  <TabsListPart data-slot="tabs-list" class="relative flex gap-1 border-b-0">
    <slot />
    <TabsIndicator data-slot="tabs-indicator" aria-hidden="true" class="pointer-events-none absolute bottom-0 left-(--active-tab-left) h-px w-(--active-tab-width) bg-foreground opacity-0 transition-[left,width,opacity] duration-200 ease-out motion-reduce:transition-none data-visible:opacity-100" />
  </TabsListPart>
</template>
