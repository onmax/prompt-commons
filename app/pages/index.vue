<script setup lang="ts">
definePageMeta({ layout: false })
const { user } = await useSession()
</script>

<template>
  <NuxtLayout v-if="user" name="default">
    <ExploreDashboard />
  </NuxtLayout>
  <LandingPage v-else />
</template>
