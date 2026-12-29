'use server'

import { getPayload } from 'payload'
import { Resend } from 'resend'

import { contactSchema, type ContactFormInput } from '@/lib/contact-schema'
import config from '@/payload.config'

const COMPANY_NAME = 'PT Caturdaya Gema Industri'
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
  const companyDisplay = escapeHtml(params.company || '-')
  const subject = escapeHtml(params.subject)
  const messageHtml = escapeHtml(params.message).replace(/\r?\n/g, '<br />')
  const sentAtWib = escapeHtml(params.sentAtWib)
  const replyHref = escapeHtml(
    `mailto:${params.email}?subject=${encodeURIComponent(`Re: ${params.subject}`)}`,
  )
  const whatsappHref = params.whatsappUrl ? escapeHtml(params.whatsappUrl) : null
  const adminHref = params.adminSubmissionsUrl ? escapeHtml(params.adminSubmissionsUrl) : null

  const rightBrandCell = params.logoUrl
    ? `<img src="${escapeHtml(params.logoUrl)}" alt="${escapeHtml(COMPANY_NAME)}" height="34" style="display:block;height:34px;width:auto;margin-left:auto;border:0;" />`
    : `<span style="display:inline-block;font-size:13px;font-weight:700;letter-spacing:0.01em;color:#0B1221;line-height:1.35;text-align:right;">${escapeHtml(COMPANY_NAME)}</span>`

  const phoneCell = params.phone
    ? `<a href="${telHref}" style="color:#0F172A;text-decoration:none;">${phoneDisplay}</a>`
    : `<span style="color:#94A3B8;">-</span>`

  const companyCell = params.company
    ? companyDisplay
    : `<span style="color:#94A3B8;">-</span>`

  const whatsappButton = whatsappHref
    ? `<td style="padding-left:10px;">
        <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:10px 18px;background-color:#FFFFFF;border:1px solid #CBD5E1;color:#0B1221;font-size:13px;font-weight:600;text-decoration:none;border-radius:6px;line-height:1.2;">Chat via WhatsApp</a>
      </td>`
    : ''

  const adminFooterLink = adminHref
    ? `<td align="right" valign="middle">
        <a href="${adminHref}" target="_blank" rel="noopener noreferrer" style="font-size:12px;font-weight:500;color:#1D4ED8;text-decoration:underline;">View in Payload CMS</a>
      </td>`
    : ''

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
  </head>
  <body style="margin:0;padding:0;background-color:#F4F6F9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Arial,Helvetica,sans-serif;color:#0F172A;-webkit-font-smoothing:antialiased;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#F4F6F9" style="background-color:#F4F6F9;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <!--[if mso]><table role="presentation" align="center" width="600" cellspacing="0" cellpadding="0" border="0"><tr><td><![endif]-->
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#FFFFFF" style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E2E8F0;border-radius:8px;overflow:hidden;border-collapse:separate;border-spacing:0;">
            <tr>
              <td height="4" bgcolor="#0B1221" style="height:4px;line-height:4px;font-size:4px;background-color:#0B1221;">&nbsp;</td>
            </tr>

            <tr>
              <td style="padding:28px 32px 20px;border-bottom:1px solid #E2E8F0;background-color:#FFFFFF;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td align="left" valign="middle" style="padding-right:16px;">
                      <span style="display:inline-block;padding:4px 10px;background-color:#EFF6FF;color:#1D4ED8;border:1px solid #BFDBFE;font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;border-radius:4px;line-height:1.2;">${topic}</span>
                      <h1 style="margin:8px 0 0;font-size:20px;font-weight:700;letter-spacing:-0.01em;color:#0F172A;line-height:1.3;">New Website Enquiry</h1>
                    </td>
                    <td align="right" valign="middle">
                      ${rightBrandCell}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:24px 32px 28px;background-color:#FFFFFF;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">
                  <tr>
                    <td style="padding:10px 16px 10px 0;width:110px;font-size:13px;font-weight:500;color:#64748B;vertical-align:top;border-bottom:1px solid #F1F5F9;">Topic</td>
                    <td style="padding:10px 0;font-size:14px;font-weight:600;color:#0F172A;vertical-align:top;border-bottom:1px solid #F1F5F9;">${topic}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 16px 10px 0;font-size:13px;font-weight:500;color:#64748B;vertical-align:top;border-bottom:1px solid #F1F5F9;">Name</td>
                    <td style="padding:10px 0;font-size:14px;font-weight:500;color:#0F172A;vertical-align:top;border-bottom:1px solid #F1F5F9;">${name}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 16px 10px 0;font-size:13px;font-weight:500;color:#64748B;vertical-align:top;border-bottom:1px solid #F1F5F9;">Email</td>
                    <td style="padding:10px 0;font-size:14px;color:#0F172A;vertical-align:top;border-bottom:1px solid #F1F5F9;">
                      <a href="mailto:${email}" style="color:#1D4ED8;text-decoration:none;font-weight:500;">${email}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:10px 16px 10px 0;font-size:13px;font-weight:500;color:#64748B;vertical-align:top;border-bottom:1px solid #F1F5F9;">Phone</td>
                    <td style="padding:10px 0;font-size:14px;color:#0F172A;vertical-align:top;border-bottom:1px solid #F1F5F9;">${phoneCell}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 16px 10px 0;font-size:13px;font-weight:500;color:#64748B;vertical-align:top;border-bottom:1px solid #F1F5F9;">Company</td>
                    <td style="padding:10px 0;font-size:14px;color:#0F172A;vertical-align:top;border-bottom:1px solid #F1F5F9;">${companyCell}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 16px 10px 0;font-size:13px;font-weight:500;color:#64748B;vertical-align:top;">Subject</td>
                    <td style="padding:10px 0;font-size:14px;font-weight:600;color:#0F172A;vertical-align:top;">${subject}</td>
                  </tr>
                </table>

                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:20px;">
                  <tr>
                    <td style="padding:16px 18px;background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:6px;">
                      <p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:#64748B;">Message</p>
                      <p style="margin:0;font-size:14px;line-height:1.65;color:#0F172A;white-space:pre-line;">${messageHtml}</p>
                    </td>
                  </tr>
                </table>

                <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top:24px;">
                  <tr>
                    <td>
                      <a href="${replyHref}" style="display:inline-block;padding:10px 18px;background-color:#0B1221;border:1px solid #0B1221;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;border-radius:6px;line-height:1.2;">Reply via Email</a>
                    </td>
                    ${whatsappButton}
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:16px 32px;background-color:#F8FAFC;border-top:1px solid #E2E8F0;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td align="left" valign="middle" style="font-size:12px;color:#64748B;">
                      Received <span style="color:#334155;font-weight:500;">${sentAtWib}</span>
                    </td>
                    ${adminFooterLink}
                  </tr>
                </table>
              </td>
            </tr>
          </table>
          <!--[if mso]></td></tr></table><![endif]-->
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
