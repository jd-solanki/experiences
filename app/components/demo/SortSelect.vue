<script setup lang="ts">
defineProps<{ drawer?: boolean }>()

const open = ref(false)
const sort = ref('Featured')

// The drawer leaves the focus on the page, where arrow keys cannot reach the options.
function focusSelected(event: Event) {
  ;(event.target as HTMLElement).querySelector<HTMLElement>('[aria-selected=true]')?.focus()
}

// A mouse press does not focus the select, so the closing drawer would return the focus elsewhere.
function focusField(event: PointerEvent) {
  ;(event.currentTarget as HTMLElement).focus()
}

const items = [
  'Featured',
  'Newest',
  'Best rated',
  'Most reviewed',
  'Price: low to high',
  'Price: high to low',
].map((label) => ({
  label,
  // A tap on the option already chosen changes no value, but must still close the drawer.
  onSelect: () => {
    open.value = false
  },
}))
</script>

<template>
  <UFormField label="Sort by">
    <USelect
      v-model="sort"
      :open="open && !drawer"
      :items="items"
      value-key="label"
      class="w-full"
      @pointerdown="focusField"
      @update:open="open = $event"
    />
  </UFormField>

  <!-- Outside the form field, or the list takes the id of the select. -->
  <UDrawer
    :open="open && drawer"
    title="Sort by"
    :content="{ onOpenAutoFocus: focusSelected }"
    :ui="{
      content: 'max-w-md mx-auto',
      // A scroll area takes the drag from the drawer. Only a short screen needs the scroll.
      container: '[@media(min-height:30rem)]:touch-none',
    }"
    @update:open="open = $event"
  >
    <template #body>
      <UListbox
        v-model="sort"
        :items="items"
        value-key="label"
        selection-behavior="replace"
        aria-label="Sort by"
        size="xl"
        :ui="{
          // Like the dropdown, the shaded row shows the focus. A ring would also show on a tap.
          root: 'ring-0 overflow-visible has-focus-visible:ring-0 has-focus-visible:outline-0',
          content: 'max-h-none overflow-visible',
          group: 'p-0',
          item: 'py-3',
        }"
      />
    </template>
  </UDrawer>
</template>
