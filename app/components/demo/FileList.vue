<script setup lang="ts">
defineProps<{ middle?: boolean }>()

const files = [
  { name: 'Q4-board-deck-final-v3.pdf', date: 'Nov 3' },
  { name: 'Q4-board-deck-final-v4.pdf', date: 'Nov 10' },
  { name: 'Q4-board-deck-final-v4-notes.pdf', date: 'Nov 11' },
  { name: 'Q4-board-deck-final-v5-legal.pdf', date: 'Nov 18' },
]
</script>

<template>
  <!-- resize-x: drag the bottom-right corner to change the width. @container: hide the date when narrow -->
  <ul
    class="@container w-64 min-w-48 max-w-full resize-x overflow-hidden rounded-md border border-default divide-y divide-default text-sm"
  >
    <li
      v-for="file in files"
      :key="file.name"
      class="flex items-center gap-2 px-3 py-2"
    >
      <UIcon
        name="i-vscode-icons-file-type-pdf2"
        class="shrink-0"
      />
      <MiddleTruncate
        v-if="middle"
        :text="file.name"
        :start="5"
        :end="12"
        class="flex-1"
      />
      <span
        v-else
        class="flex-1 truncate"
        :title="file.name"
        >{{ file.name }}</span
      >
      <span class="shrink-0 text-muted @max-[15rem]:hidden">{{ file.date }}</span>
    </li>
  </ul>
</template>
