import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const { mockCreate, mockFindGlobal, mockResendSend } = vi.hoisted(() => ({
  mockCreate: vi.fn(),
  mockFindGlobal: vi.fn(),
  mockResendSend: vi.fn(),
}))

vi.mock('payload', () => ({
  getPayload: vi.fn(async () => ({
    create: mockCreate,
    findGlobal: mockFindGlobal,
  })),
}))

vi.mock('resend', () => ({
  Resend: vi.fn().mockImplementation(function MockResend() {
    return {
      emails: {
        send: mockResendSend,
      },
    }
  }),
}))

vi.mock('@/payload.config', () => ({
  default: {},
}))

import { sendContactMessage } from '@/app/(frontend)/contact/actions'
import { contactSchema } from '@/lib/contact-schema'

const valid = {
  name: 'Budi',
  email: 'budi@example.com',
  subject: 'Kiln shutdown',
  message: 'Please call me.',
}

const originalEnv = { ...process.env }

describe('contact form message rules', () => {
  it('accepts a message with name, email, subject and message; company and phone are optional', () => {
    const parsed = contactSchema.parse(valid)
    expect(parsed.company).toBe('')
    expect(parsed.phone).toBe('')
    expect(parsed.name).toBe('Budi')
  })

  it('rejects a missing required field or an invalid email', () => {
    for (const field of ['name', 'email', 'subject', 'message'] as const) {
      expect(contactSchema.safeParse({ ...valid, [field]: '  ' }).success).toBe(false)
    }
    expect(contactSchema.safeParse({ ...valid, email: 'not-an-email' }).success).toBe(false)
  })

  it('rejects an oversized message', () => {
    expect(contactSchema.safeParse({ ...valid, message: 'a'.repeat(4001) }).success).toBe(false)
  })
})

describe('sendContactMessage server action, honeypot & Resend integration', () => {
  beforeEach(() => {
    mockCreate.mockReset().mockResolvedValue({ id: 1 })
    mockFindGlobal.mockReset().mockResolvedValue({ email: 'info@caturdaya.co.id' })
    mockResendSend.mockReset().mockResolvedValue({ data: { id: 're_123' }, error: null })
    process.env.RESEND_API_KEY = 're_test_key'
    process.env.RESEND_FROM_EMAIL = 'Website Caturdaya <noreply@caturdaya.co.id>'
    process.env.CONTACT_TO_EMAIL = 'sales@caturdaya.co.id'
    process.env.NEXT_PUBLIC_SERVER_URL = 'https://caturdaya-official.vercel.app'
    delete process.env.CONTACT_NOTIFY_EMAIL
  })

  afterEach(() => {
    process.env = { ...originalEnv }
  })

  it('archives submission in CMS and sends branded Resend email with logo, Reply-To, WhatsApp button, WIB time & CMS link', async () => {
    const result = await sendContactMessage({
      ...valid,
      topic: 'Refractory Services',
      company: 'PT Semen Nusantara',
      phone: '0812-3456-7890',
      trap: '',
    })

    expect(result).toEqual({ ok: true })
    expect(mockCreate).toHaveBeenCalledTimes(1)
    expect(mockCreate).toHaveBeenCalledWith({
      collection: 'contact-submissions',
      data: {
        topic: 'Refractory Services',
        name: 'Budi',
        email: 'budi@example.com',
        company: 'PT Semen Nusantara',
        subject: 'Kiln shutdown',
        message: 'Phone: 0812-3456-7890\n\nPlease call me.',
      },
      overrideAccess: true,
    })

    expect(mockResendSend).toHaveBeenCalledTimes(1)
    const sent = mockResendSend.mock.calls[0]?.[0] as {
      from: string
      to: string
      replyTo: string
      subject: string
      html: string
      text: string
    }

    expect(sent.from).toBe('Website Caturdaya <noreply@caturdaya.co.id>')
    expect(sent.to).toBe('sales@caturdaya.co.id')
    expect(sent.replyTo).toBe('budi@example.com')
    expect(sent.subject).toBe('[Refractory Services] New Enquiry from Budi (PT Semen Nusantara)')

    // Branded HTML checks: HTTPS logo, brand identity, buttons, WhatsApp normalization, WIB, CMS link
    expect(sent.html).toContain('PT Caturdaya Gema Industri')
    expect(sent.html).toContain(
      'https://caturdaya-official.vercel.app/api/media/file/caturdaya-logo.png',
    )
    expect(sent.html).toContain('Reply via Email')
    expect(sent.html).toContain('mailto:budi@example.com?subject=Re%3A%20Kiln%20shutdown')
    expect(sent.html).toContain('Chat via WhatsApp')
    expect(sent.html).toContain('https://wa.me/6281234567890')
    expect(sent.html).toContain('WIB')
    expect(sent.html).toContain(
      'https://caturdaya-official.vercel.app/admin/collections/contact-submissions',
    )

    // Plain text checks
    expect(sent.text).toContain('Topic       : Refractory Services')
    expect(sent.text).toContain('Chat via WhatsApp : https://wa.me/6281234567890')
    expect(sent.text).toContain(
      'View Archive in CMS : https://caturdaya-official.vercel.app/admin/collections/contact-submissions',
    )
  })

  it('uses text-only header (no broken img) on localhost, omits WhatsApp when phone is empty, and falls back to Global Contact email', async () => {
    delete process.env.CONTACT_TO_EMAIL
    process.env.NEXT_PUBLIC_SERVER_URL = 'http://localhost:3000'

    const result = await sendContactMessage({
      ...valid,
      topic: 'General',
      trap: '',
    })

    expect(result).toEqual({ ok: true })
    expect(mockFindGlobal).toHaveBeenCalledWith({
      slug: 'contact',
      depth: 0,
      overrideAccess: true,
    })

    const sent = mockResendSend.mock.calls[0]?.[0] as {
      to: string
      replyTo: string
      subject: string
      html: string
      text: string
    }

    expect(sent.to).toBe('info@caturdaya.co.id')
    expect(sent.replyTo).toBe('budi@example.com')
    expect(sent.subject).toBe('[General] New Enquiry from Budi')
    expect(sent.html).not.toContain('<img')
    expect(sent.html).toContain('PT Caturdaya Gema Industri')
    expect(sent.html).not.toContain('Chat via WhatsApp')
    expect(sent.html).toContain('http://localhost:3000/admin/collections/contact-submissions')
    expect(sent.text).not.toContain('Chat via WhatsApp')
  })

  it('escapes HTML/XSS characters in user-provided fields', async () => {
    const result = await sendContactMessage({
      topic: '<img src=x onerror=alert(1)>',
      name: '<b>Budi</b>',
      email: 'budi@example.com',
      company: '"PT" & Co',
      subject: '<script>evil()</script>',
      message: 'Line 1\n<script>alert("xss")</script>',
      trap: '',
    })

    expect(result).toEqual({ ok: true })
    const sent = mockResendSend.mock.calls[0]?.[0] as { html: string }
    expect(sent.html).not.toContain('<script>')
    expect(sent.html).not.toContain('<img src=x')
    expect(sent.html).toContain('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;')
    expect(sent.html).toContain('&lt;b&gt;Budi&lt;/b&gt;')
    expect(sent.html).toContain('&quot;PT&quot; &amp; Co')
  })

  it('silently ignores bot submissions when honeypot trap is filled without touching DB or Resend', async () => {
    const result = await sendContactMessage({
      ...valid,
      topic: 'General',
      trap: 'https://spam-bot.invalid',
    })

    expect(result).toEqual({ ok: true })
    expect(mockCreate).not.toHaveBeenCalled()
    expect(mockResendSend).not.toHaveBeenCalled()
  })

  it('gracefully succeeds and archives in DB when RESEND_API_KEY is missing', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    delete process.env.RESEND_API_KEY

    const result = await sendContactMessage({ ...valid, topic: 'General', trap: '' })

    expect(result).toEqual({ ok: true })
    expect(mockCreate).toHaveBeenCalledTimes(1)
    expect(mockResendSend).not.toHaveBeenCalled()
    expect(warnSpy).toHaveBeenCalled()
    warnSpy.mockRestore()
  })

  it('gracefully succeeds and archives in DB when Resend returns an API error or throws', async () => {
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    mockResendSend.mockResolvedValueOnce({ data: null, error: { message: 'Domain not verified' } })

    const res1 = await sendContactMessage({ ...valid, topic: 'General', trap: '' })
    expect(res1).toEqual({ ok: true })
    expect(mockCreate).toHaveBeenCalledTimes(1)
    expect(errSpy).toHaveBeenCalled()

    mockResendSend.mockRejectedValueOnce(new Error('Network timeout'))
    const res2 = await sendContactMessage({ ...valid, topic: 'General', trap: '' })
    expect(res2).toEqual({ ok: true })
    expect(mockCreate).toHaveBeenCalledTimes(2)

    errSpy.mockRestore()
  })

  it('returns ok:false without touching DB or Resend when validation fails', async () => {
    const result = await sendContactMessage({ ...valid, email: 'invalid-email' })

    expect(result).toEqual({ ok: false })
    expect(mockCreate).not.toHaveBeenCalled()
    expect(mockResendSend).not.toHaveBeenCalled()
  })
})
