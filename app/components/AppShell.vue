<script lang="ts">
import type { Component } from "vue";

export interface AppShellLink {
  title: string;
  href: string;
}

export interface AppShellItem extends Partial<AppShellLink> {
  title: string;
  icon?: Component;
  badge?: string | number;
  children?: AppShellLink[];
}

export interface AppShellGroup {
  label?: string;
  items: AppShellItem[];
}
</script>

<script setup lang="ts">
import { ChevronRightIcon } from "@lucide/vue";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/vue/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
  sidebarMenuButtonVariants,
} from "@/components/ui/sidebar";

const props = withDefaults(
  defineProps<{
    title: string;
    groups: AppShellGroup[];
    current?: string;
    link?: string | Component;
  }>(),
  { link: "a" },
);
const open = defineModel<boolean>("open", { default: true });
const openGroups = reactive(new WeakMap<AppShellItem, boolean>());

const isCurrent = (href?: string) => href !== undefined && href === props.current;
const hasCurrent = (item: AppShellItem) => item.children?.some((child) => isCurrent(child.href)) ?? false;

function setGroupOpen(item: AppShellItem, groupOpen: boolean, isMobile: boolean) {
  if (!isMobile && !open.value) {
    open.value = true;
    openGroups.set(item, true);
    return;
  }
  openGroups.set(item, groupOpen);
}

function closeOnNavigation(event: MouseEvent, href: string | undefined, closeMobile: () => void) {
  if (href === undefined || event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const link = event.currentTarget;
  if (link instanceof HTMLAnchorElement && (link.hasAttribute("download") || (link.target && link.target.toLowerCase() !== "_self"))) return;
  closeMobile();
}
</script>

<template>
  <SidebarProvider v-slot="{ isMobile, closeMobile }" v-model:open="open">
    <Sidebar>
      <SidebarHeader>
        <div class="flex h-8 min-w-0 items-center gap-2 ps-2">
          <span class="group-data-[collapsible=icon]:hidden"><slot name="logo" /></span>
          <span class="truncate text-sm font-semibold group-data-[collapsible=icon]:hidden">{{ props.title }}</span>
          <SidebarTrigger class="ms-auto group-data-[collapsible=icon]:mx-auto" />
        </div>
        <slot name="action" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup v-for="(group, index) in props.groups" :key="group.label ?? index">
          <SidebarGroupLabel v-if="group.label">{{ group.label }}</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in group.items" :key="item.title">
              <Collapsible
                v-if="item.children"
                class="group/collapsible"
                :open="openGroups.get(item) ?? hasCurrent(item)"
                @update:open="setGroupOpen(item, $event, isMobile)"
              >
                <CollapsibleTrigger :class="sidebarMenuButtonVariants()" data-focus-inset="">
                  <component :is="item.icon" v-if="item.icon" aria-hidden="true" />
                  <span>{{ item.title }}</span>
                  <ChevronRightIcon
                    aria-hidden="true"
                    class="ms-auto text-muted-foreground transition-transform duration-200 ease-out group-data-open/collapsible:rotate-90 group-data-[collapsible=icon]:hidden motion-reduce:transition-none rtl:rotate-180"
                  />
                </CollapsibleTrigger>
                <CollapsiblePanel>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem v-for="child in item.children" :key="child.href">
                      <SidebarMenuSubButton :as="props.link" :href="child.href" :is-active="isCurrent(child.href)" @click.capture="isMobile && closeOnNavigation($event, child.href, closeMobile)">
                        <span>{{ child.title }}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </CollapsiblePanel>
              </Collapsible>
              <template v-else>
                <SidebarMenuButton :as="props.link" :href="item.href" :is-active="isCurrent(item.href)" :title="item.title" @click.capture="isMobile && closeOnNavigation($event, item.href, closeMobile)">
                  <component :is="item.icon" v-if="item.icon" aria-hidden="true" />
                  <span>{{ item.title }}</span>
                </SidebarMenuButton>
                <SidebarMenuBadge v-if="item.badge !== undefined">{{ item.badge }}</SidebarMenuBadge>
              </template>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter v-if="$slots.footer">
        <slot name="footer" />
      </SidebarFooter>
    </Sidebar>
    <SidebarInset>
      <div class="flex items-center gap-2 px-3 pt-3 md:hidden">
        <SidebarTrigger class="me-1" />
        <slot name="logo" />
        <span class="text-sm font-semibold">{{ props.title }}</span>
      </div>
      <div class="flex min-w-0 flex-1 flex-col px-5 pt-6 pb-16 md:px-12 md:pt-12">
        <slot />
      </div>
    </SidebarInset>
  </SidebarProvider>
</template>
