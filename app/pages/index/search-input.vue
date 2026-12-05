<script setup lang="ts">
import { promiseTimeout, refAutoReset, useAsyncState, watchDebounced } from '@vueuse/core'

const fruits = [
  'Apple',
  'Apricot',
  'Banana',
  'Blueberry',
  'Cherry',
  'Grape',
  'Kiwi',
  'Lemon',
  'Mango',
  'Orange',
  'Peach',
  'Pear',
  'Pineapple',
  'Strawberry',
  'Watermelon',
]
const filterFruits = (q: string) =>
  fruits.filter((f) => f.toLowerCase().includes(q.trim().toLowerCase()))

// C: debounced async search, icon: magnifier -> spinner -> check -> magnifier
const queryC = ref('')
const doneC = refAutoReset(false, 800)
const {
  state: resultsC,
  isLoading: searchingC,
  execute: searchC,
} = useAsyncState(
  async (q: string) => {
    await promiseTimeout(800)
    return filterFruits(q)
  },
  fruits,
  {
    immediate: false,
    resetOnExecute: false,
    onSuccess: () => {
      doneC.value = true
    },
  },
)
watchDebounced(queryC, (q) => searchC(0, q), { debounce: 400 })
const iconC = computed(() => (doneC.value ? 'i-lucide-check' : 'i-lucide-search'))

// D: instant filter, no debounce, no feedback
const queryD = ref('')
const resultsD = computed(() => filterFruits(queryD.value))
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Search input" />
    </template>
    <template #body>
      <div class="grid sm:grid-cols-2 gap-6">
        <UCard>
          <template #header>
            <UBadge
              label="Best"
              color="success"
              variant="subtle"
              class="mb-2"
            />
            <h2 class="font-semibold">Debounced + icon feedback</h2>
            <p class="text-sm text-muted">
              Waits 400 ms after typing. Icon: spinner, then check, then magnifier.
            </p>
          </template>
          <div class="space-y-3">
            <UInput
              v-model="queryC"
              placeholder="Search fruits..."
              :icon="iconC"
              :loading="searchingC"
              :ui="{ leadingIcon: doneC ? 'text-success' : '' }"
              class="w-full"
            />
            <ul class="text-sm space-y-1">
              <li
                v-for="fruit in resultsC"
                :key="fruit"
              >
                {{ fruit }}
              </li>
              <li
                v-if="!resultsC.length"
                class="text-muted"
              >
                No results
              </li>
            </ul>
          </div>
          <template #footer>
            <ProsCons
              :pros="[
                'The debounce waits until the user stops typing. Typing a word makes 1 API call, not 1 per key.',
                'Fewer API calls means less load on the API and the database.',
                'The spinner shows that the search is in progress.',
                'The check mark shows that the search is done.',
                'The results change once, so the list does not flicker.',
                'The query stays in the box, so the user can refine it.',
              ]"
            />
          </template>
        </UCard>

        <UCard>
          <template #header>
            <UBadge
              label="Common"
              color="neutral"
              variant="subtle"
              class="mb-2"
            />
            <h2 class="font-semibold">Instant filter</h2>
            <p class="text-sm text-muted">Filters on every key. No debounce, no feedback.</p>
          </template>
          <div class="space-y-3">
            <UInput
              v-model="queryD"
              placeholder="Search fruits..."
              icon="i-lucide-search"
              class="w-full"
            />
            <ul class="text-sm space-y-1">
              <li
                v-for="fruit in resultsD"
                :key="fruit"
              >
                {{ fruit }}
              </li>
              <li
                v-if="!resultsD.length"
                class="text-muted"
              >
                No results
              </li>
            </ul>
          </div>
          <template #footer>
            <ProsCons
              :pros="['Simple to build.']"
              :cons="[
                'Each key press calls the API, and the API calls the database. Typing a word makes many calls.',
                'Many calls waste server resources. This does not scale. It is bad practice.',
                'Responses arrive one after another, so the list flickers. An old response can arrive last and show wrong results.',
                'No progress feedback. The user does not know if the search is running or done.',
              ]"
            />
          </template>
        </UCard>
      </div>
    </template>
  </UDashboardPanel>
</template>
