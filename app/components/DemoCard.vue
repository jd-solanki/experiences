<script setup lang="ts">
import theme from '#build/ui/card'

defineProps<{
  title: string
  description: string
  best?: boolean
  pros?: string[]
  cons?: string[]
  configPros?: string[]
  configCons?: string[]
}>()
</script>

<template>
  <!-- Body padding moves to the sections, so the divider between config and demo spans the card like the header and footer ones. -->
  <UCard :ui="{ body: 'p-0 sm:p-0 divide-y divide-default' }">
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

    <div
      v-if="$slots.config"
      :class="theme.slots.body"
    >
      <slot name="config" />
    </div>

    <div :class="theme.slots.body">
      <slot />
    </div>

    <template #footer>
      <ProsCons
        :pros="pros"
        :cons="cons"
        :config-pros="configPros"
        :config-cons="configCons"
      />
    </template>
  </UCard>
</template>
