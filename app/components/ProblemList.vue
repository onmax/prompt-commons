<script setup lang="ts">
import { AccessibilityIcon, AlertCircleIcon, FlaskConicalIcon, InboxIcon, LanguagesIcon, MessageSquareTextIcon, SigmaIcon, UsersIcon } from "@lucide/vue"
import { submissionSummary } from "@/lib/format"
import type { Requirements } from "~~/shared/catalog"

const topics = new Map([
  ["math", SigmaIcon],
  ["docs", LanguagesIcon],
  ["tests", FlaskConicalIcon],
  ["a11y", AccessibilityIcon],
  ["triage", InboxIcon],
])
const topic = (tags: string[]) => topics.get(tags[0] ?? "") ?? MessageSquareTextIcon

defineProps<{ showCreator?: boolean, problems: Array<{
  tags: string[], creator: string, id: string, title: string, goal: string, prompts: number, status: string, attempts: number, donors: number, pending: number,
  requirements: Requirements
}> }>()
</script>

<template>
  <ul class="-mx-3 flex flex-col gap-1">
    <li v-for="p in problems" :key="p.id">
      <NuxtLink :to="`/p/${p.id}`" data-focus-inset="" class="group/row grid items-center grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2 rounded-xl px-3 py-3.5 transition-colors hover:bg-primary/5 focus-visible:bg-primary/5 md:grid-cols-[auto_minmax(0,1fr)_auto]">
        <span class="grid size-8 bg-muted group-hover/row:bg-background group-hover/row:ring-1 group-hover/row:ring-primary/20 text-muted-foreground group-hover/row:text-primary group-focus-visible/row:bg-background place-items-center self-start rounded-lg md:size-10" :title="p.tags.join(', ')">
          <component :is="topic(p.tags)" class="size-5" aria-hidden="true" />
        </span>
        <div class="min-w-0">
          <div class="flex min-w-0 items-center gap-2">
            <span class="line-clamp-2 text-sm font-medium group-hover/row:text-primary group-focus-visible/row:text-primary">{{ p.title }}</span>
            <ProblemStatus :value="p.status" />
          </div>
          <p class="mt-1 line-clamp-1 text-sm text-muted-foreground">{{ p.prompts > 1 ? p.prompts + " prompts" : p.goal }}</p>
          <div v-if="showCreator" class="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
            <UserAvatar :login="p.creator" class="size-5" />@{{ p.creator }}
          </div>
          <div v-else class="mt-2.5"><AllowList :models="p.requirements.allowedModels" :harnesses="p.requirements.allowedHarnesses" /></div>
        </div>
        <div class="col-start-2 flex items-center gap-4 text-sm md:col-start-3 tabular-nums text-muted-foreground">
          <span v-if="!showCreator && p.pending" class="inline-flex items-center gap-1" :title="`${p.pending} pending review`"><AlertCircleIcon class="size-3.5 opacity-70" aria-hidden="true" />{{ p.pending }}</span>
          <span class="inline-flex items-center gap-1" :title="submissionSummary(p.attempts, p.donors)"><UsersIcon class="size-3.5 opacity-70" aria-hidden="true" /><span class="sr-only">Submissions</span>{{ p.attempts }}</span>
        </div>
      </NuxtLink>
    </li>
  </ul>
</template>
