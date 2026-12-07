<script setup lang="ts">
import type { AuthFormField } from '@nuxt/ui'

const fields: AuthFormField[] = [
  { name: 'email', type: 'email', label: 'Email', placeholder: 'you@company.com' },
  { name: 'password', type: 'password', label: 'Password', placeholder: 'At least 8 characters' },
]
</script>

<template>
  <UAuthForm
    :schema="signupSchema"
    :fields="fields"
    :submit="{ label: 'Create account' }"
  />
</template>
