<script setup lang="ts">
import { InfinityIcon } from "@lucide/vue"
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/vue/tooltip"
import { harnessCatalog, modelCatalog } from "~~/shared/catalog"
import { uniqueBrands } from "@/lib/format"

// The logos are an allow-list: only these models and agents are accepted.
const props = defineProps<{ models: string[], harnesses: string[] }>()

const anyModel = computed(() => modelCatalog.every(c => props.models.includes(c.id)))
const anyHarness = computed(() => harnessCatalog.every(c => props.harnesses.includes(c.id)))
const unrestricted = computed(() => anyModel.value && anyHarness.value)
const logos = computed(() => uniqueBrands([
  ...(anyModel.value ? [] : modelCatalog.filter(c => props.models.includes(c.id)).map(c => ({ brand: c.brand, label: c.id }))),
  ...(anyHarness.value ? [] : harnessCatalog.filter(c => props.harnesses.includes(c.id)).map(c => ({ brand: c.brand, label: c.id }))),
]))
const label = computed(() => unrestricted.value ? "Any model or agent" : "Only accepts")
const hint = computed(() => unrestricted.value ? label.value : "Only these models and agents are accepted")
</script>

<template>
  <span class="inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
    <Tooltip>
      <TooltipTrigger as="span" class="inline-flex items-center gap-1 text-xs text-foreground opacity-60 transition-opacity group-hover/row:opacity-80 hover:opacity-90!">
        <InfinityIcon v-if="unrestricted" class="size-4" aria-hidden="true" />
        <span class="whitespace-nowrap max-[360px]:sr-only" aria-hidden="true">{{ label }}</span>
        <span class="sr-only">{{ hint }}</span>
      </TooltipTrigger>
      <TooltipContent class="z-50 rounded-md bg-foreground px-2 py-1 text-xs text-background">{{ hint }}</TooltipContent>
    </Tooltip>
    <span v-if="logos.length" class="inline-flex flex-wrap items-center gap-0.5">
      <BrandIcon v-for="l in logos" :key="l.brand" :brand="l.brand" :label="l.label" />
    </span>
  </span>
</template>
