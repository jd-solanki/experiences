<script setup lang="ts">
defineProps<{ muted?: boolean }>()

const actions = [
  { label: 'Copy the reply', icon: 'i-lucide-copy' },
  { label: 'Save', icon: 'i-lucide-bookmark' },
  { label: 'Share', icon: 'i-lucide-share-2' },
  { label: 'Try again', icon: 'i-lucide-refresh-cw' },
  { label: 'Details', icon: 'i-lucide-info' },
]
</script>

<template>
  <div class="space-y-2">
    <p class="text-sm">Start a new chat to see the empty state.</p>
    <!-- The negative margin is the button padding, so the first icon lines up with the text. -->
    <div
      class="flex"
      :class="muted ? '-ms-1' : '-ms-1.5 gap-1'"
    >
      <UTooltip
        v-for="action in actions"
        :key="action.label"
        :text="action.label"
      >
        <UButton
          :icon="action.icon"
          :aria-label="action.label"
          color="neutral"
          :variant="muted ? 'link' : 'ghost'"
          :size="muted ? 'xs' : 'sm'"
        />
      </UTooltip>
    </div>
  </div>
</template>
