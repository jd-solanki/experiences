<script setup lang="ts">
defineProps<{ title: string }>()

const open = useSidebarOpen()
</script>

<template>
  <main class="flex-1 min-w-0 flex flex-col">
    <div
      class="h-(--ui-header-height) shrink-0 flex items-center gap-1.5 px-4 border-b border-default"
    >
      <UButton
        icon="i-lucide-panel-left"
        color="neutral"
        variant="ghost"
        :aria-label="open ? 'Close sidebar' : 'Open sidebar'"
        @click="open = !open"
      />
      <h1 class="flex-1 font-semibold text-highlighted truncate">{{ title }}</h1>
      <slot name="right" />
    </div>

    <div class="flex-1 overflow-y-auto p-4">
      <slot />
    </div>
  </main>
</template>
