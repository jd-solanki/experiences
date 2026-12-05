<script setup lang="ts">
import { promiseTimeout, refAutoReset } from '@vueuse/core'

const done = refAutoReset(false, 1200)
const successColor = ref(true)

async function save() {
  await promiseTimeout(1500) // fake API call
  done.value = true
}
</script>

<template>
  <div class="flex items-center justify-between gap-4">
    <UButton
      loading-auto
      :icon="done ? 'i-lucide-check' : 'i-lucide-save'"
      :color="done && successColor ? 'success' : 'primary'"
      :label="done ? 'Saved' : 'Save'"
      @click="save"
    />
    <USwitch
      v-model="successColor"
      label="Success color when done"
    />
  </div>
</template>
