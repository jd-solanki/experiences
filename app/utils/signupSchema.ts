import * as z from 'zod'

export const signupSchema = z.object({
  email: z.email('Enter a valid email address'),
  password: z.string('Use at least 8 characters').min(8, 'Use at least 8 characters'),
})
