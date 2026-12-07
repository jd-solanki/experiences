<script setup lang="ts">
import { promiseTimeout, refAutoReset } from '@vueuse/core'

const done = refAutoReset(false, 1200)

async function save() {
  await promiseTimeout(1500) // fake API call
  done.value = true
}
</script>

<template>
  <UButton
    loading-auto
    :icon="done ? 'i-lucide-check' : 'i-lucide-save'"
    :label="done ? 'Saved' : 'Save'"
    :class="{ 'pointer-events-none': done }"
    :aria-disabled="done"
    @click="!done && save()"
  />
</template>
