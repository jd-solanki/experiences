<script setup lang="ts">
import page from './truncate-file-name.vue?raw'
import fileList from '~/components/demo/FileList.vue?raw'
import middleTruncate from '~/components/MiddleTruncate.vue?raw'
import demoCard from '~/components/DemoCard.vue?raw'
import prosCons from '~/components/ProsCons.vue?raw'

const files = {
  'app/pages/index/truncate-file-name.vue': page,
  'app/components/demo/FileList.vue': fileList,
  'app/components/MiddleTruncate.vue': middleTruncate,
  'app/components/DemoCard.vue': demoCard,
  'app/components/ProsCons.vue': prosCons,
}
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Truncate file name">
        <template #right>
          <PageCode :files="files" />
        </template>
      </UDashboardNavbar>
    </template>
    <template #body>
      <div class="grid sm:grid-cols-2 gap-6">
        <DemoCard
          best
          title="Middle truncation"
          description="Cuts the middle. The end of the name stays. Drag the list corner to resize."
          :pros="[
            'The version and the file type stay visible.',
            'Files with the same start are easy to tell apart.',
            'Hover shows the full name.',
          ]"
          :cons="['Needs a small component. CSS alone cannot cut in the middle.']"
        >
          <DemoFileList middle />
        </DemoCard>

        <DemoCard
          title="End truncation"
          description="Cuts the end with text-overflow: ellipsis. Drag the list corner to resize."
          :pros="['Pure CSS. One class: truncate.']"
          :cons="[
            'Files with the same start look the same.',
            'The version and the file type are hidden.',
            'The user must hover or open each file to find the right one.',
          ]"
        >
          <DemoFileList />
        </DemoCard>
      </div>
    </template>
  </UDashboardPanel>
</template>
