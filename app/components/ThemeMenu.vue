<script setup lang="ts">
import { HandIcon, MonitorIcon, MoonIcon, SunIcon } from "@lucide/vue"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { buttonVariants } from "@/components/ui/button"
import type { ThemeMode } from "@/composables/theme"

const theme = useTheme()
const modes: ThemeMode[] = ["system", "light", "dark"]

function setTheme(value: string) {
  theme.value = modes.find(mode => mode === value) ?? "system"
}
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger :class="[buttonVariants({ variant: 'ghost', size: 'icon-sm' }), 'border-0']" aria-label="Tema y ayuda">
      <SunIcon v-if="theme === 'light'" aria-hidden="true" />
      <MoonIcon v-else-if="theme === 'dark'" aria-hidden="true" />
      <MonitorIcon v-else aria-hidden="true" />
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-44">
      <DropdownMenuLabel>Tema</DropdownMenuLabel>
      <DropdownMenuRadioGroup :model-value="theme" @update:model-value="setTheme">
        <DropdownMenuRadioItem value="system">Sistema</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="light">Claro</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="dark">Oscuro</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem @select="navigateTo('/bienvenida')"><HandIcon aria-hidden="true" />Ver bienvenida</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
