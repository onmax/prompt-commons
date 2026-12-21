<script setup lang="ts">
import { NuxtLink } from "#components"
import { BookOpenIcon, GitPullRequestArrowIcon, LogOutIcon, PlugIcon, SearchIcon, SquarePenIcon, TrophyIcon } from "@lucide/vue"
import type { AppShellGroup } from "@/components/AppShell.vue"
import { Button, buttonVariants } from "@/components/ui/button"

const { socials } = useAppConfig()
const route = useRoute()
const { user } = await useSession()
const nav = {
  explore: { title: "Explore", href: "/", icon: SearchIcon },
  mine: { title: "My problems", href: "/mis-problemas", icon: BookOpenIcon },
  contributions: { title: "My contributions", href: "/contribuciones", icon: GitPullRequestArrowIcon },
  rankings: { title: "Rankings", href: "/rankings", icon: TrophyIcon },
  connect: { title: "Connect your agents", href: "/conectar", icon: PlugIcon },
}
// The chosen role decides which action and which entries come first.
const donor = computed(() => user.value?.role === "donor")
const groups = computed<AppShellGroup[]>(() => [{
  items: donor.value
    ? [nav.explore, nav.contributions, nav.connect, nav.rankings, nav.mine]
    : [nav.explore, nav.mine, nav.contributions, nav.rankings, nav.connect],
}])
const action = computed(() => donor.value
  ? { to: "/conectar", label: "Connect your agents", icon: PlugIcon }
  : { to: "/nueva", label: "Publish a problem", icon: SquarePenIcon })

async function signOut() {
  await $fetch("/api/auth/sign-out", { method: "POST", body: {} })
  window.location.assign("/")
}
</script>

<template>
  <AppShell title="Prompt Commons" :groups="groups" :current="route.path" :link="NuxtLink">
    <template #logo><AppLogo /></template>
    <template #action>
      <NuxtLink :to="action.to" :class="[buttonVariants({ size: 'default' }), 'mt-2 w-full']" :title="action.label">
        <component :is="action.icon" aria-hidden="true" /><span class="group-data-[collapsible=icon]:hidden">{{ action.label }}</span>
      </NuxtLink>
    </template>
    <template #footer>
      <nav aria-label="Social links" class="flex gap-1 group-data-[collapsible=icon]:flex-col">
        <a v-for="(url, brand) in socials" :key="brand" :href="url" target="_blank" rel="noopener noreferrer"
          :class="buttonVariants({ variant: 'ghost', size: 'icon-sm' })">
          <BrandIcon :brand="brand" :label="brand === 'x' ? 'Maxi on X' : 'Maxi on GitHub'" />
        </a>
      </nav>
      <div class="flex min-w-0 items-center gap-2 group-data-[collapsible=icon]:justify-center">
        <template v-if="user">
          <UserAvatar :login="user.login" :name="user.name" class="size-7" />
          <div class="min-w-0 flex-1 leading-tight group-data-[collapsible=icon]:hidden">
            <div class="truncate text-sm">{{ user.name }}</div>
            <div v-if="user.login !== user.name" class="truncate text-xs text-muted-foreground">{{ user.login }}</div>
          </div>
          <Button variant="ghost" size="icon-sm" title="Sign out" aria-label="Sign out" class="group-data-[collapsible=icon]:hidden" @click="signOut"><LogOutIcon aria-hidden="true" /></Button>
        </template>
        <NuxtLink v-else to="/entrar" :class="[buttonVariants({ variant: 'ghost', size: 'default' }), 'min-w-0 flex-1 justify-start group-data-[collapsible=icon]:flex-none']" title="Sign in with GitHub">
          <BrandIcon brand="github" label="GitHub" /><span class="truncate group-data-[collapsible=icon]:hidden">Sign in with GitHub</span>
        </NuxtLink>

      </div>
    </template>
    <div class="mx-auto flex w-full max-w-4xl min-w-0 flex-col gap-8">
      <slot />
    </div>
  </AppShell>
</template>
