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

const checkMark = ref(false)

const configPros = computed(() =>
  checkMark.value
    ? [
        'The check mark shows that the save is done.',
        'The button resets by itself, so it is ready for the next save.',
        'No extra popups. The UI stays calm.',
      ]
    : [
        'The tooltip says what happened, right above the button.',
        'The button is ready at once, so the user can save again without a wait.',
        'The button keeps its label, so its width does not jump.',
        'It also fits icon-only buttons, which have no room for text.',
      ],
)
const configCons = computed(() =>
  checkMark.value
    ? [
        'The user cannot save again while the check mark shows.',
        'The label changes, so the button width jumps.',
      ]
    : [
        'The tooltip can cover content above the button for a moment.',
        'Screen readers skip a tooltip that opens by itself. It needs a hidden status message.',
      ],
)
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
          :description="
            checkMark
              ? 'Spinner in button, then check mark, then reset.'
              : 'Spinner in button, then a tooltip that says Saved.'
          "
          :pros="[
            'Feedback shows where the user clicked. The eyes do not need to move.',
            'The spinner shows that the save is in progress.',
            'The button is blocked while it saves, so a double click does not save twice.',
          ]"
          :config-pros="configPros"
          :config-cons="configCons"
        >
          <DemoInlineFeedback :check-mark="checkMark" />

          <template #config>
            <USwitch
              v-model="checkMark"
              label="Show a check mark instead of the tooltip"
              :ui="{ root: 'flex-row-reverse justify-between', wrapper: 'ms-0 me-2' }"
            />
          </template>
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
