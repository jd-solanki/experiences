<script setup lang="ts">
import { parseMarkdown } from '@nuxtjs/mdc/runtime'

// Path -> source. The first file opens first.
const props = defineProps<{ files: Record<string, string> }>()
const route = useRoute()

// Parsed in useAsyncData, so the build colors the code and the payload carries it:
// a static site has no highlight API.
const { data: ast } = await useAsyncData(`page-code:${route.path}`, () => {
  const blocks = Object.entries(props.files).map(
    ([path, code]) => `\`\`\`\`${path.split('.').pop()} [${path}]\n${code}\n\`\`\`\``,
  )
  return parseMarkdown(
    `::code-tree{default-value="${Object.keys(props.files)[0]}" expand-all}\n${blocks.join('\n\n')}\n::`,
  )
})
</script>

<template>
  <UModal
    title="Source code"
    :ui="{ content: 'max-w-[calc(100vw-4rem)] h-[calc(100dvh-4rem)]', body: 'p-0 sm:p-0' }"
  >
    <UButton
      icon="i-lucide-code"
      label="Code"
      color="neutral"
      variant="outline"
    />

    <template #body>
      <MDCRenderer
        v-if="ast"
        :body="ast.body"
        :data="ast.data"
        class="h-full"
      />
    </template>
  </UModal>
</template>
