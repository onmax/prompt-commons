<script setup lang="ts">
import { BotIcon, CheckIcon, ChevronRightIcon, CoinsIcon, ExternalLinkIcon, FileTextIcon, GitPullRequestIcon, SparklesIcon, UndoIcon, UsersIcon, XIcon } from "@lucide/vue"
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/vue/tooltip"
import { CopyButton, Status } from "vite-hub/ui"
import { NativeSelect } from "@/components/ui/native-select"
import { Button } from "@/components/ui/button"
import { harnessBrand, modelBrand, shortUrl, submissionSummary, tokens, uniqueBrands } from "@/lib/format"

const route = useRoute()
const id = String(route.params.id)
const { data: problem, refresh } = await useFetch(`/api/problems/${id}`)
if (!problem.value) throw createError({ statusCode: 404, statusMessage: "Problem not found", fatal: true })
useSeoMeta({ title: `${problem.value.title} · Prompt Commons` })

const p = computed(() => problem.value!)
const isCreator = computed(() => p.value.mine)
const r = computed(() => p.value.requirements)
const open = ref<string | null>(null)
const solving = ref(false)
const taskId = computed(() => open.value ?? p.value.prompts[0]?.id ?? "")
const agentPrompt = computed(() => `Solve task ${taskId.value} on Prompt Commons. Claim it with task_claim and submit with task_submit.`)
const attemptsOf = (promptId: string) => p.value.attempts.filter(a => a.promptId === promptId)
const toggle = (promptId: string) => { open.value = open.value === promptId ? null : promptId }
const tip = "z-50 rounded-md bg-foreground px-2 py-1 text-xs text-background"

async function review(attemptId: string, value: "accepted" | "rejected" | "pending") {
  await $fetch(`/api/attempts/${attemptId}/review`, { method: "POST", body: { review: value } })
  await refresh()
}
</script>

<template>
  <div class="flex min-w-0 flex-col gap-2">
    <nav aria-label="Breadcrumb" class="flex items-center gap-1 text-sm text-muted-foreground">
      <NuxtLink to="/" class="hover:text-foreground">Explore</NuxtLink>
      <ChevronRightIcon class="size-3.5 opacity-60" aria-hidden="true" />
    </nav>
    <h1 class="flex items-center gap-2 text-xl font-semibold tracking-tight text-balance"><span>{{ p.title }}</span><ProblemStatus :value="p.status" /></h1>
    <p class="text-sm text-muted-foreground">{{ p.prompts.length }} {{ p.prompts.length === 1 ? "prompt" : "prompts" }}</p>
  </div>

  <div class="group/row flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
    <AllowList :models="r.allowedModels" :harnesses="r.allowedHarnesses" />
    <span v-for="repo in p.repos" :key="repo.url" class="inline-flex min-w-0 items-center gap-1"><BrandIcon brand="github" label="GitHub" /><span class="truncate font-mono text-xs">{{ shortUrl(repo.url) }}@{{ repo.branch }}</span></span>
    <Tooltip v-if="p.skills.length">
      <TooltipTrigger as="span" class="inline-flex items-center gap-1 text-muted-foreground tabular-nums">
        <SparklesIcon class="size-4 opacity-60" aria-hidden="true" />{{ p.skills.length }}<span class="sr-only">skills: {{ p.skills.join(", ") }}</span>
      </TooltipTrigger>
      <TooltipContent :class="tip">{{ p.skills.join(", ") }}</TooltipContent>
    </Tooltip>
    <span class="inline-flex items-center gap-1 text-muted-foreground" :title="[p.destination.repo, p.destination.path].filter(Boolean).join('/')">
      <GitPullRequestIcon v-if="p.destination.kind === 'pr'" class="size-4" aria-hidden="true" /><FileTextIcon v-else class="size-4" aria-hidden="true" />
      {{ { own: "Contributor’s repository", fork: "Fork", pr: "Pull request", file: "File" }[p.destination.kind] }}
    </span>
    <span v-if="p.budget" class="inline-flex items-center gap-1 tabular-nums text-muted-foreground" title="Token limit per attempt"><CoinsIcon class="size-4 opacity-60" aria-hidden="true" />{{ tokens(p.budget) }}</span>
  </div>

  <div class="flex flex-col gap-2">
    <div class="flex flex-wrap items-center gap-2">
      <NativeSelect v-if="p.prompts.length > 1" :model-value="taskId" aria-label="Prompt to solve" class="max-w-full sm:w-72" @update:model-value="open = $event ?? null">
        <option v-for="prompt in p.prompts" :key="prompt.id" :value="prompt.id">{{ prompt.title }}</option>
      </NativeSelect>
      <Button size="sm" :aria-expanded="solving" @click="solving = !solving"><BotIcon aria-hidden="true" />Solve with my agent</Button></div>
    <div class="grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none" :class="solving ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'">
      <div class="overflow-hidden" :inert="!solving">
        <div class="flex items-center gap-2 rounded-xl bg-muted py-2 ps-3 pe-2 text-sm">
          <span class="min-w-0 flex-1 truncate font-mono text-xs" :title="agentPrompt">{{ agentPrompt }}</span>
          <CopyButton :value="agentPrompt" aria-label="Copy prompt" />
        </div>
      </div>
    </div>
  </div>

  <ul class="-mx-3 flex flex-col gap-0.5">
    <li v-for="(x, i) in p.prompts" :key="x.id">
      <button type="button" data-focus-inset="" :aria-expanded="open === x.id" class="group/row flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-start text-sm transition-colors hover:bg-muted" @click="toggle(x.id)">
        <span class="w-5 text-muted-foreground tabular-nums">{{ i + 1 }}</span>
        <span class="min-w-0 flex-1 break-words font-medium">{{ x.title }}</span>
        <span class="inline-flex items-center gap-1 tabular-nums text-muted-foreground" :title="submissionSummary(x.attempts, x.donors)"><UsersIcon class="size-3.5 opacity-60" aria-hidden="true" /><span aria-hidden="true">{{ x.attempts }}</span><span class="sr-only">{{ submissionSummary(x.attempts, x.donors) }}</span></span>
        <span class="inline-flex w-4 justify-center" :title="x.agreement.total > 1 ? `${x.agreement.matching} of ${x.agreement.total} agree` : undefined">
          <Status v-if="x.agreement.total > 1" :tone="x.agreement.matching === x.agreement.total ? 'success' : x.agreement.matching * 2 > x.agreement.total ? 'warning' : 'error'" />
        </span>
        <ChevronRightIcon class="size-4 opacity-60 transition-transform duration-200 motion-reduce:transition-none" :class="open === x.id && 'rotate-90'" aria-hidden="true" />
      </button>
      <div class="grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none" :class="open === x.id ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'">
        <div class="overflow-hidden" :inert="open !== x.id">
          <p class="whitespace-pre-wrap break-words px-3 py-2 text-sm">{{ x.text.startsWith(x.title + '\n') ? x.text.slice(x.title.length + 1) : x.text }}</p>
          <ul v-if="attemptsOf(x.id).length" class="flex flex-col py-1 ps-8">
            <li v-for="a in attemptsOf(x.id)" :key="a.id" class="group/row flex items-center gap-3 rounded-xl px-3 py-1.5 text-sm transition-colors hover:bg-muted">
              <UserAvatar :login="a.donor" class="size-5" />
              <span class="min-w-0 flex-1 truncate">{{ a.donor }}</span>
              <span class="inline-flex items-center" :title="`${a.model} · ${a.harness} · ${tokens(a.tokens)} tokens`"><BrandIcon v-for="l in uniqueBrands([{ brand: modelBrand(a.model), label: a.model }, { brand: harnessBrand(a.harness), label: a.harness }])" :key="l.brand" :brand="l.brand" :label="l.label" /></span>
              <a :href="a.result" target="_blank" rel="noreferrer" :title="shortUrl(a.result)" class="inline-flex"><ExternalLinkIcon class="size-4 opacity-60" aria-hidden="true" /><span class="sr-only">Result</span></a>
              <ReviewStatus kind="scan" :value="a.scan" />
              <ReviewStatus kind="review" :value="a.review" />
              <span v-if="isCreator" class="inline-flex w-14 justify-end">
                <template v-if="a.review === 'pending'">
                  <Button variant="ghost" size="icon-xs" title="Accept" aria-label="Accept" @click="review(a.id, 'accepted')"><CheckIcon aria-hidden="true" /></Button>
                  <Button variant="ghost" size="icon-xs" title="Reject" aria-label="Reject" @click="review(a.id, 'rejected')"><XIcon aria-hidden="true" /></Button>
                </template>
                <Button v-else variant="ghost" size="icon-xs" title="Undo" aria-label="Undo" @click="review(a.id, 'pending')"><UndoIcon aria-hidden="true" /></Button>
              </span>
            </li>
          </ul>
          <p v-else class="px-3 py-2 ps-11 text-sm text-muted-foreground">No submissions yet</p>
        </div>
      </div>
    </li>
  </ul>
</template>
