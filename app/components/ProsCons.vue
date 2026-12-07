<script setup lang="ts">
const props = defineProps<{
  pros?: string[]
  cons?: string[]
  configPros?: string[]
  configCons?: string[]
}>()

// Pros that change with the demo configuration sit in their own group, so a toggle shows what changes.
const groups = computed(() =>
  [
    { pros: props.pros, cons: props.cons },
    { pros: props.configPros, cons: props.configCons },
  ].filter((group) => group.pros?.length || group.cons?.length),
)
</script>

<template>
  <div class="space-y-6">
    <ul
      v-for="(group, i) in groups"
      :key="i"
      class="text-sm text-pretty space-y-2"
    >
      <li
        v-for="item in group.pros"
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
        v-for="item in group.cons"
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
  </div>
</template>
