<script setup lang="ts">
import { avatar } from "unlogo"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const props = defineProps<{ login: string, name?: string }>()
const initials = computed(() => (props.name ?? props.login).split(/[\s-]+/).filter(Boolean).slice(0, 2).map(w => w[0]!.toUpperCase()).join(""))
</script>

<template>
  <Avatar>
    <AvatarImage :src="avatar('@' + login)" alt="" />
    <AvatarFallback class="text-xs">{{ initials }}</AvatarFallback>
  </Avatar>
</template>
