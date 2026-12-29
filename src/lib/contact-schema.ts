import { z } from 'zod'

/** What a contact form message must contain before it is stored. */
export const contactSchema = z.object({
  topic: z.string().trim().max(120).default(''),
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).default(''),
  company: z.string().trim().max(160).default(''),
  subject: z.string().trim().min(1).max(200),
  message: z.string().trim().min(1).max(4000),
  trap: z.string().max(200).default(''),
})

export type ContactFormInput = z.input<typeof contactSchema>
