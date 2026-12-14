<script setup lang="ts">
import { promiseTimeout, refAutoReset } from '@vueuse/core'

const props = defineProps<{ checkMark?: boolean }>()

const done = refAutoReset(false, 1200)
const showCheck = computed(() => done.value && props.checkMark)

async function save() {
  done.value = false // a second save must not run under the last save's tooltip
  await promiseTimeout(1500) // fake API call
  done.value = true
}
</script>

<template>
  <UTooltip
    text="Saved"
    :open="done && !checkMark"
    :content="{ side: 'top' }"
  >
    <UButton
      loading-auto
      :icon="showCheck ? 'i-lucide-check' : 'i-lucide-save'"
      :label="showCheck ? 'Saved' : 'Save'"
      :class="{ 'pointer-events-none': showCheck }"
      :aria-disabled="showCheck"
      @click="!showCheck && save()"
    />
  </UTooltip>
  <!-- Screen readers skip a tooltip that opens by itself. -->
  <span
    v-if="!checkMark"
    role="status"
    class="sr-only"
    >{{ done ? 'Saved' : '' }}</span
  >
</template>
