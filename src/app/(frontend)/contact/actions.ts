'use server'

import { getPayload } from 'payload'
import { Resend } from 'resend'

import { contactSchema, type ContactFormInput } from '@/lib/contact-schema'
import config from '@/payload.config'

const COMPANY_NAME = 'PT Caturdaya Gema Industri'
const COMPANY_TAGLINE = 'Integrated Technical Industrial Supplies'
const DEFAULT_FROM_EMAIL = `${COMPANY_NAME} <onboarding@resend.dev>`
const LOGO_PATH = '/api/media/file/caturdaya-logo.png'
const ADMIN_SUBMISSIONS_PATH = '/admin/collections/contact-submissions'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function normalizeServerBaseUrl(raw: string | undefined): string {
  const trimmed = raw?.trim()
  if (!trimmed) return ''
  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return ''
    return parsed.origin + parsed.pathname.replace(/\/+$/, '')
  } catch {
    return ''
  }
}

function getPublicHttpsLogoUrl(serverBaseUrl: string): string | null {
  if (!serverBaseUrl) return null
  try {
    const parsed = new URL(serverBaseUrl)
    const host = parsed.hostname.toLowerCase()
    const isLocal =
      host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0' || host === '::1'
    if (parsed.protocol !== 'https:' || isLocal) return null
    return `${serverBaseUrl}${LOGO_PATH}`
  } catch {
    return null
  }
}

function buildWhatsAppUrl(phone: string): string | null {
  const digits = phone.replace(/\D/g, '')
  if (digits.length < 7) return null
  let normalized = digits
  if (normalized.startsWith('0')) {
    normalized = `62${normalized.slice(1)}`
  } else if (normalized.startsWith('8') && normalized.length >= 9 && normalized.length <= 13) {
    normalized = `62${normalized}`
  }
  return `https://wa.me/${normalized}`
}

function formatSentAtWib(date: Date): string {
  try {
    const wib = new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Jakarta',
      hour12: false,
    }).format(date)
    return `${wib} WIB`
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

type EmailTemplateParams = {
  topicLabel: string
  name: string
  email: string
  phone: string
  company: string
  subject: string
  message: string
  sentAtWib: string
  logoUrl: string | null
  whatsappUrl: string | null
  adminSubmissionsUrl: string | null
}

function buildPlainTextEmail(params: EmailTemplateParams): string {
  const lines = [
    `${COMPANY_NAME} — New Website Enquiry`,
    '================================================',
    `Topic       : ${params.topicLabel}`,
    `Name        : ${params.name}`,
    `Email       : ${params.email}`,
    `Phone       : ${params.phone || '-'}`,
    `Company     : ${params.company || '-'}`,
    `Subject     : ${params.subject}`,
    '',
    'Message:',
    params.message,
    '',
    '------------------------------------------------',
    `Reply via Email : mailto:${params.email}`,
  ]

  if (params.whatsappUrl) {
    lines.push(`Chat via WhatsApp : ${params.whatsappUrl}`)
  }

  lines.push(`Received At : ${params.sentAtWib}`)

  if (params.adminSubmissionsUrl) {
    lines.push(`View Archive in CMS : ${params.adminSubmissionsUrl}`)
  }

  return lines.join('\n')
}

function buildHtmlEmail(params: EmailTemplateParams): string {
  const topic = escapeHtml(params.topicLabel)
  const name = escapeHtml(params.name)
  const email = escapeHtml(params.email)
  const phoneDisplay = escapeHtml(params.phone || '-')
  const telHref = params.phone ? escapeHtml(`tel:${params.phone.replace(/[^0-9+]/g, '')}`) : ''
  const company = escapeHtml(params.company || '-')
  const subject = escapeHtml(params.subject)
  const messageHtml = escapeHtml(params.message).replace(/\r?\n/g, '<br />')
  const sentAtWib = escapeHtml(params.sentAtWib)
  const replyHref = escapeHtml(
    `mailto:${params.email}?subject=${encodeURIComponent(`Re: ${params.subject}`)}`,
  )
  const whatsappHref = params.whatsappUrl ? escapeHtml(params.whatsappUrl) : null
  const adminHref = params.adminSubmissionsUrl ? escapeHtml(params.adminSubmissionsUrl) : null

  const brandBlock = params.logoUrl
    ? `<table role="presentation" cellspacing="0" cellpadding="0" style="margin-bottom:16px;">
        <tr>
          <td style="background-color:#ffffff;padding:6px 12px;border-radius:2px;">
            <img src="${escapeHtml(params.logoUrl)}" alt="${escapeHtml(COMPANY_NAME)}" height="28" style="display:block;height:28px;width:auto;border:0;" />
          </td>
        </tr>
        <tr>
          <td style="padding-top:8px;font-size:12px;font-weight:600;letter-spacing:0.04em;color:#e2e8f0;">
            ${escapeHtml(COMPANY_NAME)}
          </td>
        </tr>
      </table>`
    : `<div style="margin-bottom:16px;">
        <p style="margin:0;font-size:15px;font-weight:700;letter-spacing:0.01em;color:#ffffff;">
          ${escapeHtml(COMPANY_NAME)}
        </p>
        <p style="margin:2px 0 0;font-size:11px;letter-spacing:0.06em;color:#94a3b8;">
          ${escapeHtml(COMPANY_TAGLINE)}
        </p>
      </div>`

  const phoneCell = params.phone
    ? `<a href="${telHref}" style="color:#0f172a;text-decoration:none;">${phoneDisplay}</a>`
    : `<span style="color:#94a3b8;">-</span>`

  const whatsappButton = whatsappHref
    ? `<td style="padding-left:10px;">
        <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:11px 18px;background-color:#15803d;color:#ffffff;font-size:13px;font-weight:600;text-decoration:none;border-radius:2px;">
          Chat via WhatsApp
        </a>
      </td>`
    : ''

  const adminFooterLink = adminHref
    ? `<td align="right" style="vertical-align:middle;">
        <a href="${adminHref}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:7px 12px;border:1px solid #cbd5e1;background-color:#ffffff;color:#1e293b;font-size:12px;font-weight:600;text-decoration:none;border-radius:2px;">
          Open in Payload CMS &rarr;
        </a>
      </td>`
    : ''

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px 12px;background-color:#f1f5f9;font-family:Inter,Arial,Helvetica,sans-serif;color:#0f172a;line-height:1.6;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background-color:#ffffff;border:1px solid #e2e8f0;">
      <tr>
        <td style="background-color:#0f172a;padding:24px 28px 22px;border-bottom:3px solid #1d4ed8;">
          ${brandBlock}
          <span style="display:inline-block;padding:4px 10px;background-color:#1d4ed8;color:#ffffff;font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;border-radius:2px;">
            ${topic}
          </span>
          <h1 style="margin:12px 0 0;font-size:22px;font-weight:600;letter-spacing:-0.01em;color:#f8fafc;">
            New Website Enquiry
          </h1>
        </td>
      </tr>

      <tr>
        <td style="padding:26px 28px 24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:10px 12px 10px 0;width:120px;color:#64748b;font-weight:600;vertical-align:top;border-bottom:1px solid #e2e8f0;">Topic</td>
              <td style="padding:10px 0;color:#0f172a;font-weight:600;border-bottom:1px solid #e2e8f0;">${topic}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px 10px 0;color:#64748b;font-weight:600;vertical-align:top;border-bottom:1px solid #e2e8f0;">Name</td>
              <td style="padding:10px 0;color:#0f172a;border-bottom:1px solid #e2e8f0;">${name}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px 10px 0;color:#64748b;font-weight:600;vertical-align:top;border-bottom:1px solid #e2e8f0;">Email</td>
              <td style="padding:10px 0;color:#0f172a;border-bottom:1px solid #e2e8f0;">
                <a href="mailto:${email}" style="color:#1d4ed8;text-decoration:none;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 12px 10px 0;color:#64748b;font-weight:600;vertical-align:top;border-bottom:1px solid #e2e8f0;">Phone</td>
              <td style="padding:10px 0;color:#0f172a;border-bottom:1px solid #e2e8f0;">${phoneCell}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px 10px 0;color:#64748b;font-weight:600;vertical-align:top;border-bottom:1px solid #e2e8f0;">Company</td>
              <td style="padding:10px 0;color:#0f172a;border-bottom:1px solid #e2e8f0;">${company}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px 10px 0;color:#64748b;font-weight:600;vertical-align:top;">Subject</td>
              <td style="padding:10px 0;color:#0f172a;font-weight:600;">${subject}</td>
            </tr>
          </table>

          <div style="margin-top:22px;padding:18px 20px;background-color:#f8fafc;border:1px solid #e2e8f0;border-left:3px solid #1d4ed8;">
            <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#475569;">
              Message
            </p>
            <p style="margin:0;font-size:14px;color:#0f172a;white-space:pre-wrap;">${messageHtml}</p>
          </div>

          <table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:24px;">
            <tr>
              <td>
                <a href="${replyHref}" style="display:inline-block;padding:11px 18px;background-color:#1d4ed8;color:#ffffff;font-size:13px;font-weight:600;text-decoration:none;border-radius:2px;">
                  Reply via Email
                </a>
              </td>
              ${whatsappButton}
            </tr>
          </table>
        </td>
      </tr>

      <tr>
        <td style="padding:16px 28px;background-color:#f8fafc;border-top:1px solid #e2e8f0;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
            <tr>
              <td style="font-size:12px;color:#64748b;vertical-align:middle;">
                Received: <strong style="color:#334155;">${sentAtWib}</strong>
              </td>
              ${adminFooterLink}
            </tr>
          </table>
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
  const sentAtWib = formatSentAtWib(new Date())
  const serverBaseUrl = normalizeServerBaseUrl(process.env.NEXT_PUBLIC_SERVER_URL)
  const logoUrl = getPublicHttpsLogoUrl(serverBaseUrl)
  const adminSubmissionsUrl = serverBaseUrl ? `${serverBaseUrl}${ADMIN_SUBMISSIONS_PATH}` : null
  const whatsappUrl = phone ? buildWhatsAppUrl(phone) : null
  const emailSubject = buildEmailSubject(topicLabel, row.name, row.company)

  const emailPayload: EmailTemplateParams = {
    topicLabel,
    name: row.name,
    email: row.email,
    phone,
    company: row.company,
    subject: row.subject,
    message: row.message,
    sentAtWib,
    logoUrl,
    whatsappUrl,
    adminSubmissionsUrl,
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
