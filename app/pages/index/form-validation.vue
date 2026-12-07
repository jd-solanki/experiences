<script setup lang="ts">
import page from './form-validation.vue?raw'
import blurValidation from '~/components/demo/BlurValidation.vue?raw'
import keystrokeValidation from '~/components/demo/KeystrokeValidation.vue?raw'
// oxlint-disable-next-line import/default -- the linter reads the .ts module, not Vite's ?raw string
import schema from '~/utils/signupSchema.ts?raw'
import demoCard from '~/components/DemoCard.vue?raw'
import prosCons from '~/components/ProsCons.vue?raw'

const files = {
  'app/pages/index/form-validation.vue': page,
  'app/components/demo/BlurValidation.vue': blurValidation,
  'app/components/demo/KeystrokeValidation.vue': keystrokeValidation,
  'app/utils/signupSchema.ts': schema,
  'app/components/DemoCard.vue': demoCard,
  'app/components/ProsCons.vue': prosCons,
}
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Form validation">
        <template #right>
          <PageCode :files="files" />
        </template>
      </UDashboardNavbar>
    </template>
    <template #body>
      <div class="grid sm:grid-cols-2 gap-6">
        <DemoCard
          best
          title="Validate on blur"
          description="Nuxt UI AuthForm with a schema. No error while you type. The field checks when you leave it. After that, it checks on each key."
          :pros="[
            'The user can finish typing in peace. No red text for a half-typed email.',
            'An error shows only for a value the user thinks is done.',
            'After an error, the field checks on each key, so the error goes away the moment the value is fixed.',
            'No custom code. Pass the schema and the fields.',
          ]"
        >
          <DemoBlurValidation />
        </DemoCard>

        <DemoCard
          title="Validate on every key"
          description="Built by hand. The field checks on each key, from the first letter."
          :pros="['The user sees the rule at once.']"
          :cons="[
            'An error shows after the first letter, before the user can finish.',
            'The user feels blamed for a mistake they did not make.',
            'The error text flashes on and off as the user types. This pulls focus away from the task.',
          ]"
        >
          <DemoKeystrokeValidation />
        </DemoCard>
      </div>
    </template>
  </UDashboardPanel>
</template>
