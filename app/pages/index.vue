<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { useMediaQuery } from '@vueuse/core'

const links: NavigationMenuItem[] = [
  { label: 'Async button', icon: 'i-lucide-mouse-pointer-click', to: '/async-button' },
  { label: 'Checkbox label', icon: 'i-lucide-square-check', to: '/checkbox-label' },
  { label: 'Form validation', icon: 'i-lucide-shield-check', to: '/form-validation' },
  { label: 'Icon actions', icon: 'i-lucide-copy', to: '/icon-actions' },
  { label: 'Mobile dropdown', icon: 'i-lucide-smartphone', to: '/mobile-dropdown' },
  { label: 'Search input', icon: 'i-lucide-search', to: '/search-input' },
  { label: 'Truncate file name', icon: 'i-lucide-text-cursor', to: '/truncate-file-name' },
]

const open = useSidebarOpen()
const route = useRoute()
const isDesktop = useMediaQuery('(min-width: 64rem)') // USidebar's default `lg` breakpoint

// USidebar keeps its mobile menu open on navigation.
watch(
  () => route.path,
  () => {
    if (!isDesktop.value) open.value = false
  },
)
</script>

<template>
  <div class="flex h-svh">
    <!-- `title` names the mobile menu for screen readers; the slot hides it on the icon rail. -->
    <USidebar
      v-model:open="open"
      title="Experiences"
      collapsible="icon"
    >
      <template #title="{ state }">
        <template v-if="state === 'expanded'">Experiences</template>
      </template>

      <template #default="{ state }">
        <UNavigationMenu
          :collapsed="state === 'collapsed'"
          :items="links"
          orientation="vertical"
          tooltip
        />
      </template>
    </USidebar>

    <NuxtPage />
  </div>
</template>
