<script setup lang="ts">
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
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
      <TableHeader><TableRow class="hover:bg-transparent"><TableHead>Prompt</TableHead><TableHead>Model</TableHead><TableHead>Agent</TableHead><TableHead><span class="sr-only">Result</span></TableHead><TableHead><span class="sr-only">Scan</span></TableHead><TableHead><span class="sr-only">Review</span></TableHead></TableRow></TableHeader>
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
  <Empty v-else class="mt-8 gap-5 px-0 sm:mt-16">
    <EmptyHeader>
      <EmptyMedia><GitPullRequestArrowIcon aria-hidden="true" /></EmptyMedia>
      <EmptyTitle>{{ data?.user ? "Submit your first result" : "Track your contributions" }}</EmptyTitle>
      <EmptyDescription class="max-w-xs text-pretty">
        {{ data?.user ? "Pick a prompt and ask your agent to submit a GitHub link. You’ll see the creator’s review here." : "Sign in to see which results are waiting for review and which have been accepted." }}
      </EmptyDescription>
    </EmptyHeader>
    <EmptyContent class="flex-row flex-wrap justify-center gap-2">
      <template v-if="data?.user">
        <NuxtLink to="/" :class="buttonVariants()">Explore problems</NuxtLink>
        <NuxtLink to="/conectar" :class="buttonVariants({ variant: 'outline' })">Connect an agent</NuxtLink>
      </template>
      <NuxtLink v-else to="/entrar" :class="buttonVariants()"><BrandIcon brand="github" label="GitHub" />Sign in with GitHub</NuxtLink>
    </EmptyContent>
  </Empty>
</template>
