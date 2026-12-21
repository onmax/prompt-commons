<script setup lang="ts">
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { buttonVariants } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ExternalLinkIcon, GitPullRequestArrowIcon } from "@lucide/vue"
import { harnessBrand, modelBrand } from "@/lib/format"

useSeoMeta({ title: "My contributions · Prompt Commons" })
const { data } = await useFetch("/api/contributions")
const list = computed(() => data.value!.attempts)
</script>

<template>
  <PageHead title="My contributions" />
  <div v-if="list.length" class="-mx-3">
    <Table>
      <TableHeader><TableRow class="hover:bg-transparent"><TableHead>Prompt</TableHead><TableHead>Model</TableHead><TableHead>Harness</TableHead><TableHead><span class="sr-only">Result</span></TableHead><TableHead><span class="sr-only">Scan</span></TableHead><TableHead><span class="sr-only">Review</span></TableHead></TableRow></TableHeader>
      <TableBody>
        <TableRow v-for="a in list" :key="a.id">
          <TableCell class="max-w-64"><NuxtLink :to="`/p/${a.problemId}`" class="block truncate font-medium hover:underline">{{ a.problemTitle }}</NuxtLink><div class="truncate text-xs text-muted-foreground">{{ a.promptTitle }}</div></TableCell>
          <TableCell><BrandIcon :brand="modelBrand(a.model)" :label="a.model" /></TableCell>
          <TableCell><BrandIcon :brand="harnessBrand(a.harness)" :label="a.harness" /></TableCell>
          <TableCell><a :href="a.result" target="_blank" rel="noreferrer" title="Result" class="inline-flex"><ExternalLinkIcon class="size-4 text-muted-foreground" aria-hidden="true" /><span class="sr-only">Result</span></a></TableCell>
          <TableCell><ReviewStatus kind="scan" :value="a.scan" /></TableCell>
          <TableCell><ReviewStatus kind="review" :value="a.review" /></TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </div>
  <Empty v-else class="mt-16 px-0">
    <EmptyHeader>
      <GitPullRequestArrowIcon class="mb-2 size-8 text-muted-foreground" stroke-width="1.5" aria-hidden="true" />
      <EmptyTitle class="text-lg font-medium">{{ data?.user ? "Make your first contribution" : "Track your contributions" }}</EmptyTitle>
      <EmptyDescription>{{ data?.user ? "Connect an agent, pick a prompt and submit your result." : "Sign in to see your submissions and which results creators have accepted." }}</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <NuxtLink v-if="data?.user" to="/conectar" :class="buttonVariants()">Connect an agent</NuxtLink>
      <NuxtLink v-else to="/entrar" :class="buttonVariants()"><BrandIcon brand="github" label="GitHub" />Sign in with GitHub</NuxtLink>
      <NuxtLink to="/" :class="buttonVariants({ variant: 'link' })">Explore problems</NuxtLink>
    </EmptyContent>
  </Empty>
</template>
