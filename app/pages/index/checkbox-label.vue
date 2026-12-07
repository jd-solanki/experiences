<script setup lang="ts">
import page from './checkbox-label.vue?raw'
import linkedLabel from '~/components/demo/LinkedLabel.vue?raw'
import unlinkedLabel from '~/components/demo/UnlinkedLabel.vue?raw'
import demoCard from '~/components/DemoCard.vue?raw'
import prosCons from '~/components/ProsCons.vue?raw'

const files = {
  'app/pages/index/checkbox-label.vue': page,
  'app/components/demo/LinkedLabel.vue': linkedLabel,
  'app/components/demo/UnlinkedLabel.vue': unlinkedLabel,
  'app/components/DemoCard.vue': demoCard,
  'app/components/ProsCons.vue': prosCons,
}

const card = ref(true)

const configPros = computed(() =>
  card.value
    ? [
        'The whole padded row is one click area, with no dead gaps. It is easy to hit, also on touch screens.',
        'The border shows where the click area ends.',
      ]
    : [
        'The label fills the row width, so the empty space after the text is clickable too.',
        'Rows take less space, so long lists stay short.',
      ],
)
const configCons = computed(() =>
  card.value
    ? []
    : [
        'The small gap between the box and the text is not clickable.',
        'Nothing shows where the click area ends.',
      ],
)
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Checkbox label">
        <template #right>
          <PageCode :files="files" />
        </template>
      </UDashboardNavbar>
    </template>
    <template #body>
      <div class="grid sm:grid-cols-2 gap-6">
        <DemoCard
          best
          title="Clickable label"
          description="The label is linked to the checkbox. Click the text to tick the box."
          :pros="[
            'Users expect this. Clicking the text works the first time.',
            'Screen readers read the label with the checkbox, so the box has a name.',
          ]"
          :config-pros="configPros"
          :config-cons="configCons"
        >
          <DemoLinkedLabel :card="card" />

          <template #config>
            <USwitch
              v-model="card"
              label="Card variant: padded rows with a border"
              :ui="{ root: 'flex-row-reverse justify-between', wrapper: 'ms-0 me-2' }"
            />
          </template>
        </DemoCard>

        <DemoCard
          title="Plain text label"
          description="The text sits next to the checkbox but is not linked. Only the small box is clickable."
          :pros="['Looks the same as the linked label.']"
          :cons="[
            'Clicking the text does nothing. Users think the form is broken.',
            'The click area is only the small box. It is hard to hit, mostly on touch screens.',
            'Screen readers say only checkbox, with no name. This fails accessibility rules.',
          ]"
        >
          <DemoUnlinkedLabel />
        </DemoCard>
      </div>
    </template>
  </UDashboardPanel>
</template>
