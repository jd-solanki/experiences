<script setup lang="ts">
defineProps<{ pros?: string[]; cons?: string[] }>()
</script>

<template>
  <ul class="text-sm space-y-2">
    <li
      v-for="item in pros"
      :key="item"
      class="flex gap-2"
    >
      <UIcon
        name="i-lucide-circle-check"
        class="size-5 shrink-0 text-success"
      />
      {{ item }}
    </li>
    <li
      v-for="item in cons"
      :key="item"
      class="flex gap-2"
    >
      <UIcon
        name="i-lucide-circle-x"
        class="size-5 shrink-0 text-error"
      />
      {{ item }}
    </li>
  </ul>
</template>
