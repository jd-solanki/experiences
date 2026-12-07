<script setup lang="ts">
const { text, end = 10 } = defineProps<{
  text: string
  /** How many end characters always stay visible (e.g. `v4-notes.pdf`). */
  end?: number
}>()

// Short text goes fully into the shrinkable part, so it can still truncate at the end.
const cut = computed(() => (text.length > end ? text.length - end : text.length))
</script>

<template>
  <span
    class="flex min-w-0"
    :title="text"
  >
    <span class="truncate">{{ text.slice(0, cut) }}</span>
    <span class="shrink-0 whitespace-pre">{{ text.slice(cut) }}</span>
  </span>
</template>
