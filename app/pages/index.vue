<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const links: NavigationMenuItem[] = [
  { label: 'Async button', icon: 'i-lucide-mouse-pointer-click', to: '/async-button' },
  { label: 'Checkbox label', icon: 'i-lucide-square-check', to: '/checkbox-label' },
  { label: 'Form validation', icon: 'i-lucide-shield-check', to: '/form-validation' },
  { label: 'Icon actions', icon: 'i-lucide-copy', to: '/icon-actions' },
  { label: 'Mobile dropdown', icon: 'i-lucide-smartphone', to: '/mobile-dropdown' },
  { label: 'Search input', icon: 'i-lucide-search', to: '/search-input' },
  { label: 'Truncate file name', icon: 'i-lucide-text-cursor', to: '/truncate-file-name' },
]
</script>

<template>
  <UDashboardGroup>
    <UDashboardSidebar
      collapsible
      resizable
    >
      <template #header="{ collapsed }">
        <span
          v-if="!collapsed"
          class="font-semibold"
          >Experiences</span
        >
      </template>

      <template #default="{ collapsed }">
        <UNavigationMenu
          :collapsed="collapsed"
          :items="links"
          orientation="vertical"
          tooltip
        />
      </template>
    </UDashboardSidebar>

    <NuxtPage />
  </UDashboardGroup>
</template>
