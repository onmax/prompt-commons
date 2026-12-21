<script setup lang="ts">
import { SearchIcon, SlidersHorizontalIcon, XIcon } from "@lucide/vue"
import { Button, buttonVariants } from "@/components/ui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Input } from "@/components/ui/input"
import { NativeSelect } from "@/components/ui/native-select"

useSeoMeta({ title: "Explore · Prompt Commons" })
const { data } = await useFetch("/api/problems")
const q = ref("")
const filters = ref(false)
const authors = computed(() => [...new Set(data.value!.problems.map(p => p.creator))])
function qualifier(key: string) {
  return computed({
    get: () => q.value.split(/\s+/).find(t => t.startsWith(key + ":"))?.slice(key.length + 1) ?? "",
    set: (value: string) => {
      const terms = q.value.split(/\s+/).filter(t => t && !t.startsWith(key + ":"))
      if (value) terms.push(key + ":" + value)
      q.value = terms.join(" ")
    },
  })
}
const author = qualifier("author")
const status = qualifier("is")
const since = qualifier("since")
const tag = qualifier("tag")
const tags = computed(() => [...new Set(data.value!.problems.flatMap(p => p.tags))])
const active = computed(() => q.value.split(/\s+/).filter(t => /^(author|is|since|tag):.+/.test(t)))
function remove(term: string) {
  q.value = q.value.split(/\s+/).filter(t => t !== term).join(" ")
}
const shown = computed(() => {
  const terms = q.value.toLowerCase().trim().split(/\s+/)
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
      <Button variant="outline" aria-controls="filters" :aria-expanded="filters" @click="filters = !filters">
        <SlidersHorizontalIcon />Filter<span v-if="active.length">{{ active.length }}</span>
      </Button>
    </div>
    <div v-show="filters" id="filters" class="grid grid-cols-2 gap-2 rounded-xl border bg-card p-3 sm:grid-cols-4" @keydown.esc="filters = false">
      <NativeSelect v-model="author" aria-label="Author">
        <option value="">Author</option>
        <option v-for="name in authors" :key="name" :value="name">@{{ name }}</option>
      </NativeSelect>
      <NativeSelect v-model="status" aria-label="Status">
        <option value="">Status</option>
        <option value="open">Open</option>
        <option value="paused">Paused</option>
        <option value="closed">Closed</option>
      </NativeSelect>
      <NativeSelect v-model="tag" aria-label="Tag">
        <option value="">Tag</option>
        <option v-for="item in tags" :key="item" :value="item">{{ item }}</option>
      </NativeSelect>
      <label class="flex items-center gap-2 text-sm">Since <Input v-model="since" type="date" class="min-w-0" /></label>
    </div>
    <div v-if="active.length" class="flex flex-wrap gap-1">
      <Button v-for="term in active" :key="term" variant="secondary" size="xs" :aria-label="'Remove ' + term" @click="remove(term)">{{ term }}<XIcon /></Button>
    </div>
  </div>
  <ProblemList v-if="shown.length" :problems="shown" show-creator />
  <Empty v-else-if="q">
    <EmptyHeader><EmptyTitle>No matching problems</EmptyTitle></EmptyHeader>
    <Button variant="outline" @click="q = ''">Clear search</Button>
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
