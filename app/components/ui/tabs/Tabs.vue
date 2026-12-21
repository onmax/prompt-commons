<script setup lang="ts">
import { Tabs as TabsPart } from "@ui-sdk/vue/tabs";

const model = defineModel<string>({ required: true });
</script>

<template>
  <TabsPart v-model:value="model" data-slot="tabs" class="flex flex-col gap-4">
    <slot />
  </TabsPart>
</template>
