<script setup lang="ts">
import page from './search-input.vue?raw'
import debouncedSearch from '~/components/demo/DebouncedSearch.vue?raw'
import instantFilter from '~/components/demo/InstantFilter.vue?raw'
import demoCard from '~/components/DemoCard.vue?raw'
import prosCons from '~/components/ProsCons.vue?raw'

const files = {
  'app/pages/index/search-input.vue': page,
  'app/components/demo/DebouncedSearch.vue': debouncedSearch,
  'app/components/demo/InstantFilter.vue': instantFilter,
  'app/components/DemoCard.vue': demoCard,
  'app/components/ProsCons.vue': prosCons,
}
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Search input">
        <template #right>
          <PageCode :files="files" />
        </template>
      </UDashboardNavbar>
    </template>
    <template #body>
      <div class="grid sm:grid-cols-2 gap-6">
        <DemoCard
          best
          title="Debounced + icon feedback"
          description="Waits 400 ms after typing. Icon: spinner, then check, then magnifier."
          :pros="[
            'The debounce waits until the user stops typing. Typing a word makes 1 API call, not 1 per key.',
            'Fewer API calls means less load on the API and the database.',
            'The spinner shows that the search is in progress.',
            'The check mark shows that the search is done.',
            'The results change once, so the list does not flicker.',
            'The query stays in the box, so the user can refine it.',
          ]"
        >
          <DemoDebouncedSearch />
        </DemoCard>

        <DemoCard
          title="Instant filter"
          description="Filters on every key. No debounce, no feedback."
          :pros="['Simple to build.']"
          :cons="[
            'Each key press calls the API, and the API calls the database. Typing a word makes many calls.',
            'Many calls waste server resources. This does not scale. It is bad practice.',
            'Responses arrive one after another, so the list flickers. An old response can arrive last and show wrong results.',
            'No progress feedback. The user does not know if the search is running or done.',
          ]"
        >
          <DemoInstantFilter />
        </DemoCard>
      </div>
    </template>
  </UDashboardPanel>
</template>
