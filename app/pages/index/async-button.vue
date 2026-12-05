<script setup lang="ts">
import { promiseTimeout, refAutoReset, useAsyncState } from '@vueuse/core'

const toast = useToast()
const fakeSave = () => promiseTimeout(1500)

// A: loading inside button, then brief check mark
const doneA = refAutoReset(false, 1200)
const successColorA = ref(true)
async function saveA() {
  await fakeSave()
  doneA.value = true
}

// B: disable button, then toast
const { isLoading: busyB, executeImmediate: saveB } = useAsyncState(fakeSave, undefined, {
  immediate: false,
  onSuccess: () =>
    toast.add({
      title: 'Saved',
      description: 'Your changes are saved.',
      icon: 'i-lucide-check',
      color: 'success',
    }),
})
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Async button" />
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
            <h2 class="font-semibold">Inline feedback</h2>
            <p class="text-sm text-muted">Spinner in button, then check mark, then reset.</p>
          </template>
          <div class="flex items-center justify-between gap-4">
            <UButton
              loading-auto
              :icon="doneA ? 'i-lucide-check' : 'i-lucide-save'"
              :color="doneA && successColorA ? 'success' : 'primary'"
              :label="doneA ? 'Saved' : 'Save'"
              @click="saveA"
            />
            <USwitch
              v-model="successColorA"
              label="Success color when done"
            />
          </div>
          <template #footer>
            <ProsCons
              :pros="[
                'Feedback shows where the user clicked. The eyes do not need to move.',
                'The spinner shows that the save is in progress.',
                'The check mark shows that the save is done.',
                'The button resets by itself, so it is ready for the next save.',
                'The button is blocked while it saves, so a double click does not save twice.',
                'No extra popups. The UI stays calm.',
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
            <h2 class="font-semibold">Disable + toast</h2>
            <p class="text-sm text-muted">Button disabled while working, then toast.</p>
          </template>
          <UButton
            icon="i-lucide-save"
            label="Save"
            :disabled="busyB"
            @click="saveB()"
          />
          <template #footer>
            <ProsCons
              :pros="[
                'The button is blocked while it saves, so a double click does not save twice.',
              ]"
              :cons="[
                'A disabled button shows no progress. It can look broken.',
                'The result shows far away in a toast. The eyes must move from the button.',
                'Toasts pile up and add noise when users save often.',
                'The toast covers part of the page for some seconds.',
              ]"
            />
          </template>
        </UCard>
      </div>
    </template>
  </UDashboardPanel>
</template>
