'use server'

import { getPayload } from 'payload'
import { Resend } from 'resend'

import { contactSchema, type ContactFormInput } from '@/lib/contact-schema'
import config from '@/payload.config'

const DEFAULT_FROM_EMAIL = 'PT Caturdaya Gema Industri <onboarding@resend.dev>'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatSentAt(date: Date): string {
  try {
    const wib = new Intl.DateTimeFormat('en-GB', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Jakarta',
      hour12: false,
    }).format(date)
    return `${wib} WIB (${date.toISOString()})`
  } catch {
    return date.toISOString()
  }
}

function parseRecipientList(raw: string): string[] {
  return raw
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean)
}

function buildEmailSubject(topic: string, name: string, company: string): string {
  const topicLabel = topic || 'General'
  const companySuffix = company ? ` (${company})` : ''
  return `[${topicLabel}] New Enquiry from ${name}${companySuffix}`
}

function buildPlainTextEmail(params: {
  topicLabel: string
  name: string
  email: string
  phone: string
  company: string
  subject: string
  message: string
  sentAt: string
}): string {
  return [
    'New Website Enquiry — PT Caturdaya Gema Industri',
    '================================================',
    `Topic / Tab : ${params.topicLabel}`,
    `Name        : ${params.name}`,
    `Email       : ${params.email}`,
    `Phone       : ${params.phone || '-'}`,
    `Company     : ${params.company || '-'}`,
    `Subject     : ${params.subject}`,
    `Sent At     : ${params.sentAt}`,
    '',
    'Message:',
    params.message,
  ].join('\n')
}

function buildHtmlEmail(params: {
  topicLabel: string
  name: string
  email: string
  phone: string
  company: string
  subject: string
  message: string
  sentAt: string
}): string {
  const topic = escapeHtml(params.topicLabel)
  const name = escapeHtml(params.name)
  const email = escapeHtml(params.email)
  const phone = escapeHtml(params.phone || '-')
  const company = escapeHtml(params.company || '-')
  const subject = escapeHtml(params.subject)
  const messageHtml = escapeHtml(params.message).replace(/\r?\n/g, '<br />')
  const sentAt = escapeHtml(params.sentAt)

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#f4f5f7;font-family:Inter,Arial,Helvetica,sans-serif;color:#111827;line-height:1.6;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background-color:#ffffff;border:1px solid #e5e7eb;">
      <tr>
        <td style="background-color:#0f172a;padding:20px 28px;border-bottom:3px solid #1d4ed8;">
          <p style="margin:0;font-size:11px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:#93c5fd;">
            ${topic}
          </p>
          <h1 style="margin:8px 0 0;font-size:20px;font-weight:600;color:#f8fafc;">
            New Website Enquiry
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:8px 0;width:130px;color:#6b7280;font-weight:600;vertical-align:top;border-bottom:1px solid #f1f5f9;">Topic / Tab</td>
              <td style="padding:8px 0;color:#111827;border-bottom:1px solid #f1f5f9;">${topic}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#6b7280;font-weight:600;vertical-align:top;border-bottom:1px solid #f1f5f9;">Name</td>
              <td style="padding:8px 0;color:#111827;border-bottom:1px solid #f1f5f9;">${name}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#6b7280;font-weight:600;vertical-align:top;border-bottom:1px solid #f1f5f9;">Email</td>
              <td style="padding:8px 0;color:#111827;border-bottom:1px solid #f1f5f9;">
                <a href="mailto:${email}" style="color:#1d4ed8;text-decoration:none;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#6b7280;font-weight:600;vertical-align:top;border-bottom:1px solid #f1f5f9;">Phone</td>
              <td style="padding:8px 0;color:#111827;border-bottom:1px solid #f1f5f9;">${phone}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#6b7280;font-weight:600;vertical-align:top;border-bottom:1px solid #f1f5f9;">Company</td>
              <td style="padding:8px 0;color:#111827;border-bottom:1px solid #f1f5f9;">${company}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#6b7280;font-weight:600;vertical-align:top;border-bottom:1px solid #f1f5f9;">Subject</td>
              <td style="padding:8px 0;color:#111827;border-bottom:1px solid #f1f5f9;">${subject}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#6b7280;font-weight:600;vertical-align:top;">Sent At</td>
              <td style="padding:8px 0;color:#4b5563;">${sentAt}</td>
            </tr>
          </table>

          <div style="margin-top:20px;padding:16px 18px;background-color:#f8fafc;border:1px solid #e2e8f0;border-left:3px solid #1d4ed8;">
            <p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#475569;">
              Message
            </p>
            <p style="margin:0;font-size:14px;color:#111827;white-space:pre-wrap;">${messageHtml}</p>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:14px 28px;background-color:#f8fafc;border-top:1px solid #e5e7eb;font-size:12px;color:#64748b;">
          Reply directly to this email to respond to ${name} (${email}).
        </td>
      </tr>
    </table>
  </body>
</html>`
}

export async function sendContactMessage(input: ContactFormInput): Promise<{ ok: boolean }> {
  const parsed = contactSchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false }
  }

  const { trap, phone, ...row } = parsed.data

  // Anti-spam honeypot: silently ignore automated bot submissions without error.
  if (trap.trim()) {
    return { ok: true }
  }

  // Step 1 (Primary Archive): Store submission in Payload CMS ContactSubmissions collection.
  // Preserves existing DB schema untouched; if phone is provided, include it neatly in the archived message.
  const archivedMessage = phone ? `Phone: ${phone}\n\n${row.message}` : row.message

  let payload
  try {
    payload = await getPayload({ config })
    await payload.create({
      collection: 'contact-submissions',
      data: {
        ...row,
        message: archivedMessage,
      },
      overrideAccess: true,
    })
  } catch (err) {
    console.error('[contact] failed to store submission', err)
    return { ok: false }
  }

  // Step 2 (Email Notification via Resend): Graceful fallback — never fail submission if email fails.
  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) {
    console.warn('[contact] RESEND_API_KEY is not set; skipping email notification.')
    return { ok: true }
  }

  let rawTo = process.env.CONTACT_TO_EMAIL?.trim() || process.env.CONTACT_NOTIFY_EMAIL?.trim() || ''
  if (!rawTo) {
    try {
      const contactGlobal = await payload.findGlobal({
        slug: 'contact',
        depth: 0,
        overrideAccess: true,
      })
      rawTo = typeof contactGlobal?.email === 'string' ? contactGlobal.email.trim() : ''
    } catch (err) {
      console.error('[contact] failed to load Global Contact fallback email', err)
    }
  }

  const recipients = parseRecipientList(rawTo)
  if (recipients.length === 0) {
    console.warn('[contact] no recipient email configured; skipping email notification.')
    return { ok: true }
  }

  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL
  const topicLabel = row.topic || 'General'
  const sentAt = formatSentAt(new Date())
  const emailSubject = buildEmailSubject(topicLabel, row.name, row.company)
  const emailPayload = {
    topicLabel,
    name: row.name,
    email: row.email,
    phone,
    company: row.company,
    subject: row.subject,
    message: row.message,
    sentAt,
  }

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: recipients.length === 1 ? recipients[0] : recipients,
      replyTo: row.email,
      subject: emailSubject,
      html: buildHtmlEmail(emailPayload),
      text: buildPlainTextEmail(emailPayload),
    })

    if (error) {
      console.error('[contact] Resend email API returned an error', error)
    }
  } catch (err) {
    console.error('[contact] Resend email delivery failed', err)
  }

  return { ok: true }
}
