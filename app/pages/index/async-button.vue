<script setup lang="ts">
import page from './async-button.vue?raw'
import inlineFeedback from '~/components/demo/InlineFeedback.vue?raw'
import disableToast from '~/components/demo/DisableToast.vue?raw'
import demoCard from '~/components/DemoCard.vue?raw'
import prosCons from '~/components/ProsCons.vue?raw'

const files = {
  'app/pages/index/async-button.vue': page,
  'app/components/demo/InlineFeedback.vue': inlineFeedback,
  'app/components/demo/DisableToast.vue': disableToast,
  'app/components/DemoCard.vue': demoCard,
  'app/components/ProsCons.vue': prosCons,
}
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Async button">
        <template #right>
          <PageCode :files="files" />
        </template>
      </UDashboardNavbar>
    </template>
    <template #body>
      <div class="grid sm:grid-cols-2 gap-6">
        <DemoCard
          best
          title="Inline feedback"
          description="Spinner in button, then check mark, then reset."
          :pros="[
            'Feedback shows where the user clicked. The eyes do not need to move.',
            'The spinner shows that the save is in progress.',
            'The check mark shows that the save is done.',
            'The button resets by itself, so it is ready for the next save.',
            'The button is blocked while it saves, so a double click does not save twice.',
            'No extra popups. The UI stays calm.',
          ]"
        >
          <DemoInlineFeedback />
        </DemoCard>

        <DemoCard
          title="Disable + toast"
          description="Button disabled while working, then toast."
          :pros="['The button is blocked while it saves, so a double click does not save twice.']"
          :cons="[
            'A disabled button shows no progress. It can look broken.',
            'The result shows far away in a toast. The eyes must move from the button.',
            'Toasts pile up and add noise when users save often.',
            'The toast covers part of the page for some seconds.',
          ]"
        >
          <DemoDisableToast />
        </DemoCard>
      </div>
    </template>
  </UDashboardPanel>
</template>
