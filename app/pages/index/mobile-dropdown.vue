<script setup lang="ts">
import { breakpointsTailwind, useBreakpoints } from '@vueuse/core'
import page from './mobile-dropdown.vue?raw'
import sortSelect from '~/components/demo/SortSelect.vue?raw'
import demoCard from '~/components/DemoCard.vue?raw'
import prosCons from '~/components/ProsCons.vue?raw'

const files = {
  'app/pages/index/mobile-dropdown.vue': page,
  'app/components/demo/SortSelect.vue': sortSelect,
  'app/components/DemoCard.vue': demoCard,
  'app/components/ProsCons.vue': prosCons,
}

// The static page is built for desktop. `ssrWidth` makes a phone start from the same HTML, then switch.
const isMobile = useBreakpoints(breakpointsTailwind, {
  ssrWidth: breakpointsTailwind.lg,
}).smaller('sm')

// The screen size sets it, and the switch can override it to preview the other one.
const drawer = ref(false)
watch(isMobile, (value) => (drawer.value = value), { immediate: true })

const configPros = computed(() =>
  drawer.value
    ? [
        'The options open at the bottom of the screen, close to the thumb.',
        'The rows are tall, so they are easy to tap.',
        'Drag down to close, like in a phone app.',
      ]
    : [
        'The options open next to the field, so the mouse moves only a little.',
        'The page stays visible behind the options.',
      ],
)
const configCons = computed(() =>
  drawer.value
    ? ['The drawer covers part of the page while it is open.']
    : ['The rows are small. This is fine for a mouse, but not for a thumb.'],
)
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Mobile dropdown">
        <template #right>
          <PageCode :files="files" />
        </template>
      </UDashboardNavbar>
    </template>
    <template #body>
      <div class="grid sm:grid-cols-2 gap-6">
        <DemoCard
          best
          title="Dropdown on desktop, drawer on mobile"
          description="A website should feel like a native app on a phone. The same field opens its options in a drawer there."
          :pros="[
            'Each device gets the pattern its users know.',
            'The field looks the same on both. Only the way the options open changes.',
          ]"
          :config-pros="configPros"
          :config-cons="configCons"
        >
          <DemoSortSelect :drawer="drawer" />

          <template #config>
            <USwitch
              v-model="drawer"
              label="Open the options in a drawer"
              description="Turns on by itself on a small screen."
              :ui="{ root: 'flex-row-reverse justify-between', wrapper: 'ms-0 me-2' }"
            />
          </template>
        </DemoCard>

        <DemoCard
          title="Dropdown everywhere"
          description="The same small dropdown opens on every device."
          :pros="['Simple to build. One component, no extra code.', 'Works well with a mouse.']"
          :cons="[
            'On a phone, the rows are small. It is easy to tap the wrong one.',
            'The options open where the field is, which can be far from the thumb.',
            'It feels like a desktop website on a phone. The user cannot drag it to close.',
          ]"
        >
          <DemoSortSelect />
        </DemoCard>
      </div>
    </template>
  </UDashboardPanel>
</template>
