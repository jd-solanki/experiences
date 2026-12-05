<script setup lang="ts">
import { promiseTimeout, refAutoReset, useAsyncState, watchDebounced } from '@vueuse/core'

const fruits = ['Apple', 'Apricot', 'Banana', 'Cherry', 'Grape', 'Mango', 'Pineapple']

const query = ref('')
const done = refAutoReset(false, 800)

const {
  state: results,
  isLoading,
  execute: search,
} = useAsyncState(
  async (q: string) => {
    await promiseTimeout(800) // fake API call
    return fruits.filter((f) => f.toLowerCase().includes(q.trim().toLowerCase()))
  },
  fruits,
  {
    immediate: false,
    resetOnExecute: false,
    onSuccess: () => {
      done.value = true
    },
  },
)

watchDebounced(query, (q) => search(0, q), { debounce: 400 })
</script>

<template>
  <div class="space-y-3">
    <UInput
      v-model="query"
      placeholder="Search fruits..."
      :icon="done ? 'i-lucide-check' : 'i-lucide-search'"
      :loading="isLoading"
      :ui="{ leadingIcon: done ? 'text-success' : '' }"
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
