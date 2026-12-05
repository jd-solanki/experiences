<script setup lang="ts">
import { promiseTimeout, useAsyncState } from '@vueuse/core'

const toast = useToast()

const { isLoading, executeImmediate: save } = useAsyncState(
  () => promiseTimeout(1500), // fake API call
  undefined,
  {
    immediate: false,
    onSuccess: () =>
      toast.add({
        title: 'Saved',
        description: 'Your changes are saved.',
        icon: 'i-lucide-check',
        color: 'success',
      }),
  },
)
</script>

<template>
  <UButton
    icon="i-lucide-save"
    label="Save"
    :disabled="isLoading"
    @click="save()"
  />
</template>
