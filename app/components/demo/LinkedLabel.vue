<script setup lang="ts">
defineProps<{ card?: boolean }>()

const options = ['Email me updates', 'Remember this device', 'Accept the terms']
const checked = ref<string[]>([])
</script>

<template>
  <div class="space-y-3">
    <UCheckbox
      v-for="option in options"
      :key="option"
      :label="option"
      :variant="card ? 'card' : 'list'"
      :model-value="checked.includes(option)"
      @update:model-value="
        checked = $event ? [...checked, option] : checked.filter((o) => o !== option)
      "
    />
  </div>
</template>
