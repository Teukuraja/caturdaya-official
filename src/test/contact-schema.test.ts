import { beforeEach, describe, expect, it, vi } from 'vitest'

const { mockCreate, mockSendEmail } = vi.hoisted(() => ({
  mockCreate: vi.fn(),
  mockSendEmail: vi.fn(),
}))

vi.mock('payload', () => ({
  getPayload: vi.fn(async () => ({
    create: mockCreate,
    sendEmail: mockSendEmail,
  })),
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

describe('contact form message rules', () => {
  it('accepts a message with name, email, subject and message; company is optional', () => {
    const parsed = contactSchema.parse(valid)
    expect(parsed.company).toBe('')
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

describe('sendContactMessage server action & honeypot', () => {
  beforeEach(() => {
    mockCreate.mockReset().mockResolvedValue({ id: 1 })
    mockSendEmail.mockReset().mockResolvedValue(undefined)
    process.env.CONTACT_NOTIFY_EMAIL = 'owner@caturdaya.co.id'
  })

  it('stores submission via Local API and sends notification email when trap is empty', async () => {
    const result = await sendContactMessage({ ...valid, topic: 'General', trap: '' })

    expect(result).toEqual({ ok: true })
    expect(mockCreate).toHaveBeenCalledTimes(1)
    expect(mockCreate).toHaveBeenCalledWith({
      collection: 'contact-submissions',
      data: {
        topic: 'General',
        name: 'Budi',
        email: 'budi@example.com',
        company: '',
        subject: 'Kiln shutdown',
        message: 'Please call me.',
      },
      overrideAccess: true,
    })
    expect(mockSendEmail).toHaveBeenCalledTimes(1)
    expect(mockSendEmail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: 'owner@caturdaya.co.id',
        replyTo: 'budi@example.com',
      }),
    )
  })

  it('stores submission in DB and returns ok:true WITHOUT sending email when honeypot trap is filled', async () => {
    const result = await sendContactMessage({
      ...valid,
      topic: 'General',
      trap: 'https://spam-bot.invalid',
    })

    expect(result).toEqual({ ok: true })
    expect(mockCreate).toHaveBeenCalledTimes(1)
    expect(mockCreate).toHaveBeenCalledWith({
      collection: 'contact-submissions',
      data: {
        topic: 'General',
        name: 'Budi',
        email: 'budi@example.com',
        company: '',
        subject: 'Kiln shutdown',
        message: 'Please call me.',
      },
      overrideAccess: true,
    })
    expect(mockSendEmail).not.toHaveBeenCalled()
  })

  it('still returns ok:true and keeps DB entry when email delivery fails', async () => {
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    mockSendEmail.mockRejectedValueOnce(new Error('SMTP connection refused'))

    const result = await sendContactMessage({ ...valid, topic: 'General', trap: '' })

    expect(result).toEqual({ ok: true })
    expect(mockCreate).toHaveBeenCalledTimes(1)
    expect(mockSendEmail).toHaveBeenCalledTimes(1)
    expect(errSpy).toHaveBeenCalled()
    errSpy.mockRestore()
  })

  it('returns ok:false without touching DB when validation fails', async () => {
    const result = await sendContactMessage({ ...valid, email: 'invalid-email' })

    expect(result).toEqual({ ok: false })
    expect(mockCreate).not.toHaveBeenCalled()
    expect(mockSendEmail).not.toHaveBeenCalled()
  })
})
