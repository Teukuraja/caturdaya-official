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
    delete process.env.CONTACT_NOTIFY_EMAIL
  })

  afterEach(() => {
    process.env = { ...originalEnv }
  })

  it('archives submission in CMS and sends formatted Resend email with Reply-To and company in subject', async () => {
    const result = await sendContactMessage({
      ...valid,
      topic: 'Refractory Services',
      company: 'PT Semen Nusantara',
      phone: '+62-812-3456-7890',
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
        message: 'Phone: +62-812-3456-7890\n\nPlease call me.',
      },
      overrideAccess: true,
    })

    expect(mockResendSend).toHaveBeenCalledTimes(1)
    expect(mockResendSend).toHaveBeenCalledWith(
      expect.objectContaining({
        from: 'Website Caturdaya <noreply@caturdaya.co.id>',
        to: 'sales@caturdaya.co.id',
        replyTo: 'budi@example.com',
        subject: '[Refractory Services] New Enquiry from Budi (PT Semen Nusantara)',
        html: expect.stringContaining('+62-812-3456-7890'),
        text: expect.stringContaining('Topic / Tab : Refractory Services'),
      }),
    )
  })

  it('falls back to Global Contact email when CONTACT_TO_EMAIL is empty and omits company parens if blank', async () => {
    delete process.env.CONTACT_TO_EMAIL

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
    expect(mockResendSend).toHaveBeenCalledWith(
      expect.objectContaining({
        to: 'info@caturdaya.co.id',
        replyTo: 'budi@example.com',
        subject: '[General] New Enquiry from Budi',
      }),
    )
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
