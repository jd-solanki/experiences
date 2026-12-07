<script setup lang="ts">
const email = ref('')
const password = ref('')

// Built by hand: each key press runs the check, so a half-typed value shows an error.
function errorOf(field: keyof typeof signupSchema.shape, value: string) {
  if (!value) return
  return signupSchema.shape[field].safeParse(value).error?.issues[0]?.message
}
</script>

<template>
  <form
    class="space-y-4"
    @submit.prevent
  >
    <UFormField
      label="Email"
      :error="errorOf('email', email)"
    >
      <UInput
        v-model="email"
        type="email"
        placeholder="you@company.com"
        class="w-full"
      />
    </UFormField>

    <UFormField
      label="Password"
      :error="errorOf('password', password)"
    >
      <UInput
        v-model="password"
        type="password"
        placeholder="At least 8 characters"
        class="w-full"
      />
    </UFormField>

    <UButton
      type="submit"
      label="Create account"
      block
    />
  </form>
</template>
