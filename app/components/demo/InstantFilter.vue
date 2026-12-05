<script setup lang="ts">
const fruits = ['Apple', 'Apricot', 'Banana', 'Cherry', 'Grape', 'Mango', 'Pineapple']

const query = ref('')
const results = computed(() =>
  fruits.filter((f) => f.toLowerCase().includes(query.value.trim().toLowerCase())),
)
</script>

<template>
  <div class="space-y-3">
    <UInput
      v-model="query"
      placeholder="Search fruits..."
      icon="i-lucide-search"
      class="w-full"
    />
    <ul class="text-sm space-y-1">
      <li
        v-for="fruit in results"
        :key="fruit"
      >
        {{ fruit }}
      </li>
      <li
        v-if="!results.length"
        class="text-muted"
      >
        No results
      </li>
    </ul>
  </div>
</template>
