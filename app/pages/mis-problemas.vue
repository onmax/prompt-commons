<script setup lang="ts">
import { FolderOpenIcon, FolderPlusIcon } from "@lucide/vue"
import { buttonVariants } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"

useSeoMeta({ title: "My problems · Prompt Commons" })
const { data } = await useFetch("/api/problems")
const mine = computed(() => data.value!.problems.filter(p => p.mine))
</script>

<template>
  <PageHead title="My problems" />
  <ProblemList v-if="mine.length" :problems="mine" />
  <Empty v-else class="mt-[8vh] px-0">
    <EmptyHeader>
      <component :is="data!.me ? FolderPlusIcon : FolderOpenIcon" class="mb-2 size-8 text-muted-foreground" stroke-width="1.5" aria-hidden="true" />
      <EmptyTitle class="text-lg font-medium">{{ data!.me ? "Publish your first problem" : "See your problems" }}</EmptyTitle>
      <EmptyDescription>{{ data!.me ? "Write a prompt so others can help you solve it." : "Sign in to see your published problems and review contributions." }}</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <NuxtLink v-if="data!.me" to="/nueva" :class="buttonVariants()">Publish a problem</NuxtLink>
      <NuxtLink v-else to="/entrar?volver=mis-problemas" :class="buttonVariants()">
        <BrandIcon brand="github" label="GitHub" class="text-primary-foreground opacity-100" />Sign in with GitHub
      </NuxtLink>
    </EmptyContent>
  </Empty>
</template>
