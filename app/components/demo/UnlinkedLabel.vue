<script setup lang="ts">
const options = ['Email me updates', 'Remember this device', 'Accept the terms']
const checked = ref<string[]>([])
</script>

<template>
  <div class="space-y-3">
    <!-- The label is a plain span, not tied to the checkbox, so clicking it does nothing. -->
    <div
      v-for="option in options"
      :key="option"
      class="flex items-center gap-2 text-sm"
    >
      <UCheckbox
        :model-value="checked.includes(option)"
        @update:model-value="
          checked = $event ? [...checked, option] : checked.filter((o) => o !== option)
        "
      />
      <span>{{ option }}</span>
    </div>
  </div>
</template>
