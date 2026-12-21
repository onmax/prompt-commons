<script setup lang="ts">
import { Popover, PopoverContent, PopoverTrigger } from "@ui-sdk/vue/popover"
import { SearchIcon, SlidersHorizontalIcon, XIcon } from "@lucide/vue"
import { Button, buttonVariants } from "@/components/ui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Input } from "@/components/ui/input"
import { NativeSelect } from "@/components/ui/native-select"

useSeoMeta({ title: "Explore · Prompt Commons" })
const { data } = await useFetch("/api/problems")
const q = ref("")
const authors = computed(() => [...new Set(data.value!.problems.map(p => p.creator))])
const filters = reactive<Record<string, string>>({ author: "", is: "", tag: "", since: "" })
const labels: Record<string, string> = { author: "Author", is: "Status", tag: "Tag", since: "Since" }
const active = computed(() => Object.entries(filters).filter(([, value]) => value))
function clearFilters() {
  for (const [key] of active.value) filters[key] = ""
}
const tags = computed(() => [...new Set(data.value!.problems.flatMap(p => p.tags))])
const shown = computed(() => {
  const terms = q.value.toLowerCase().trim().split(/\s+/)
  for (const [key, value] of active.value) terms.push(key + ":" + value.toLowerCase())
  return data.value!.problems.filter(p => terms.every(term => {
    const [key, value] = term.split(":")
    if (value) {
      if (key === "author") return p.creator.toLowerCase() === value.replace(/^@/, "")
      if (key === "is") return p.status === value
      if (key === "since") return p.createdAt.slice(0, 10) >= value
      if (key === "tag") return p.tags.includes(value)
    }
    return `${p.title} ${p.goal} ${p.creator}`.toLowerCase().includes(term)
  }))
})
</script>

<template>
  <PageHead title="Explore">
    <NuxtLink to="/bienvenida" class="text-sm text-muted-foreground hover:underline">Quick start</NuxtLink>
  </PageHead>
  <div class="-mt-2 grid gap-2">
    <div class="flex items-center gap-2">
      <div class="relative min-w-0 flex-1">
        <SearchIcon class="pointer-events-none absolute start-2.5 top-2 size-4 text-muted-foreground" aria-hidden="true" />
        <Input v-model="q" type="search" class="ps-9" placeholder="Search problems" aria-label="Search problems" />
      </div>
      <Popover>
        <PopoverTrigger :class="buttonVariants({ variant: active.length ? 'secondary' : 'outline' })">
          <SlidersHorizontalIcon aria-hidden="true" />Filter<span v-if="active.length">{{ active.length }}</span>
        </PopoverTrigger>
        <PopoverContent align="end" :side-offset="6" aria-label="Filter problems" class="z-50 grid w-72 gap-3 rounded-xl border bg-popover p-3 text-sm text-popover-foreground shadow-lg">
          <div class="flex items-center justify-between">
            <span class="font-medium">Filter problems</span>
            <Button variant="ghost" size="xs" :disabled="!active.length" @click="clearFilters">Reset</Button>
          </div>
          <label class="grid grid-cols-3 items-center">Status
            <NativeSelect v-model="filters.is" class="col-span-2">
              <option value="">All statuses</option>
              <option value="open">Open</option>
              <option value="paused">Paused</option>
              <option value="closed">Closed</option>
            </NativeSelect>
          </label>
          <label class="grid grid-cols-3 items-center">Author
            <NativeSelect v-model="filters.author" class="col-span-2">
              <option value="">All authors</option>
              <option v-for="name in authors" :key="name" :value="name">@{{ name }}</option>
            </NativeSelect>
          </label>
          <label class="grid grid-cols-3 items-center">Tag
            <NativeSelect v-model="filters.tag" class="col-span-2">
              <option value="">All tags</option>
              <option v-for="item in tags" :key="item" :value="item">{{ item }}</option>
            </NativeSelect>
          </label>
          <label class="grid grid-cols-3 items-center">Since <Input v-model="filters.since" type="date" class="col-span-2 min-w-0" /></label>
        </PopoverContent>
      </Popover>
    </div>
    <div v-if="active.length" class="flex flex-wrap gap-1">
      <Button v-for="[key, value] in active" :key="key" variant="secondary" size="sm" :aria-label="'Remove ' + labels[key] + ' filter'" @click="filters[key] = ''">
        <span class="text-muted-foreground">{{ labels[key] }}</span>{{ value }}<XIcon aria-hidden="true" />
      </Button>
    </div>
  </div>
  <ProblemList v-if="shown.length" :problems="shown" show-creator />
  <Empty v-else-if="q || active.length">
    <EmptyHeader><EmptyTitle>No matching problems</EmptyTitle></EmptyHeader>
    <Button variant="outline" @click="q = ''; clearFilters()">Clear search and filters</Button>
  </Empty>
  <Empty v-else>
    <EmptyHeader>
      <AppLogo class="mb-2 size-9" />
      <EmptyTitle>Publish the first problem</EmptyTitle>
      <EmptyDescription>Share a prompt and let contributors work on it with their own agents.</EmptyDescription>
    </EmptyHeader>
    <NuxtLink to="/nueva" :class="buttonVariants()">Publish a problem</NuxtLink>
  </Empty>
</template>
