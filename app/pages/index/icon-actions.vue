<script setup lang="ts">
import page from './icon-actions.vue?raw'
import replyActions from '~/components/demo/ReplyActions.vue?raw'
import demoCard from '~/components/DemoCard.vue?raw'
import prosCons from '~/components/ProsCons.vue?raw'

const files = {
  'app/pages/index/icon-actions.vue': page,
  'app/components/demo/ReplyActions.vue': replyActions,
  'app/components/DemoCard.vue': demoCard,
  'app/components/ProsCons.vue': prosCons,
}
</script>

<template>
  <UDashboardPanel>
    <template #header>
      <UDashboardNavbar title="Icon actions">
        <template #right>
          <PageCode :files="files" />
        </template>
      </UDashboardNavbar>
    </template>
    <template #body>
      <div class="grid sm:grid-cols-2 gap-6">
        <DemoCard
          best
          title="Muted icons"
          description="The icons are muted. The icon under the mouse gets its full color."
          :pros="[
            'Only one icon is dark, so the user sees which one takes the click.',
            'No box around the icon, so the icons can sit close together.',
            'The muted icons stay quiet. The eyes go to the text first.',
          ]"
          :cons="[
            'An icon that is too light looks disabled. Keep the contrast at 3:1 or more.',
            'The click area is smaller. Give the icons more space on touch screens.',
          ]"
        >
          <DemoReplyActions muted />
        </DemoCard>

        <DemoCard
          title="Hover background"
          description="The icons always have their full color. A gray box shows behind the icon under the mouse."
          :pros="['The box shows where the click area ends.']"
          :cons="[
            'Each icon needs extra space for a box that is hidden most of the time.',
            'Without the box, the space between the icons looks too big.',
            'The icons are as dark as the text, so they pull the eyes away from it.',
            'The box sticks out past the left edge of the text.',
          ]"
        >
          <DemoReplyActions />
        </DemoCard>
      </div>
    </template>
  </UDashboardPanel>
</template>
