<script setup lang="ts">
const {
  text,
  start = 6,
  end = 10,
} = defineProps<{
  text: string
  /** How many start characters always stay visible (e.g. `Q4-bo`). */
  start?: number
  /** How many end characters always stay visible (e.g. `v4-notes.pdf`). */
  end?: number
}>()

// Only the middle shrinks. Start and end never cut, so the name stays readable.
const parts = computed(() =>
  text.length > start + end
    ? [text.slice(0, start), text.slice(start, -end), text.slice(-end)]
    : null,
)
</script>

<template>
  <span
    v-if="parts"
    class="flex min-w-0 whitespace-pre"
    :title="text"
  >
    <span class="shrink-0">{{ parts[0] }}</span>
    <!-- min-w keeps room for the "…" so it never gets clipped -->
    <span class="min-w-[1em] truncate">{{ parts[1] }}</span>
    <span class="shrink-0">{{ parts[2] }}</span>
  </span>
  <span
    v-else
    class="truncate"
    :title="text"
    >{{ text }}</span
  >
</template>
