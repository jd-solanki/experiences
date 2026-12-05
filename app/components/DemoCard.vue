<script setup lang="ts">
defineProps<{
  title: string
  description: string
  best?: boolean
  pros?: string[]
  cons?: string[]
}>()
</script>

<template>
  <UCard>
    <template #header>
      <UBadge
        :label="best ? 'Best' : 'Common'"
        :color="best ? 'success' : 'neutral'"
        variant="subtle"
        class="mb-2"
      />
      <h2 class="font-semibold">{{ title }}</h2>
      <p class="text-sm text-muted">{{ description }}</p>
    </template>

    <slot />

    <template #footer>
      <ProsCons
        :pros="pros"
        :cons="cons"
      />
    </template>
  </UCard>
</template>
