'use server'

import { getPayload } from 'payload'

import { contactSchema, type ContactFormInput } from '@/lib/contact-schema'
import config from '@/payload.config'

export async function sendContactMessage(input: ContactFormInput): Promise<{ ok: boolean }> {
  const parsed = contactSchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false }
  }

  const { trap, ...row } = parsed.data

  let payload
  try {
    payload = await getPayload({ config })
    await payload.create({
      collection: 'contact-submissions',
      data: row,
      overrideAccess: true,
    })
  } catch (err) {
    console.error('[contact] failed to store submission', err)
    return { ok: false }
  }

  // Honeypot filled by automated senders: stored in DB, do not send notification email.
  if (trap) {
    return { ok: true }
  }

  const notifyTo = process.env.CONTACT_NOTIFY_EMAIL?.trim()
  if (notifyTo) {
    try {
      await payload.sendEmail({
        to: notifyTo,
        replyTo: row.email,
        subject: 'New message from the website contact form',
        text: [
          `Topic: ${row.topic || '-'}`,
          `Name: ${row.name}`,
          `Email: ${row.email}`,
          `Company: ${row.company || '-'}`,
          `Subject: ${row.subject}`,
          '',
          row.message,
        ].join('\n'),
      })
    } catch (err) {
      console.error('[contact] notification email failed', err)
    }
  }

  return { ok: true }
}
