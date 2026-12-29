'use client'

import { useId, useState, useTransition, type FormEvent } from 'react'

import { buttonEmber, buttonOutline } from '@/components/site/parts'
import type { SiteContent } from '@/lib/content'
import { cn } from '@/lib/utils'
import { sendContactMessage } from './actions'

const EMPTY = { name: '', email: '', phone: '', company: '', subject: '', message: '', trap: '' }
const fieldLabel = 'eyebrow block text-muted-foreground'
const fieldInput =
  'mt-3 block w-full border border-border bg-card px-4 text-base text-foreground transition-colors focus-visible:border-ember-deep focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ember/40'

export function ContactForm({
  contact,
  topic,
}: {
  contact: SiteContent['contact']
  topic: string
}) {
  const [form, setForm] = useState(EMPTY)
  const [sent, setSent] = useState(false)
  const [failed, setFailed] = useState(false)
  const [isPending, startTransition] = useTransition()
  const id = useId()

  function submit(e: FormEvent) {
    e.preventDefault()
    if (isPending) return
    setFailed(false)
    startTransition(async () => {
      try {
        const result = await sendContactMessage({ ...form, topic })
        if (!result.ok) {
          setFailed(true)
          return
        }
        setSent(true)
        setForm(EMPTY)
      } catch {
        setFailed(true)
      }
    })
  }

  const set = (key: keyof typeof EMPTY) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  if (sent) {
    return (
      <div
        role="status"
        className="mt-10 border border-border border-t-2 border-t-ember bg-card p-6 sm:p-10"
      >
        <h3 className="title-card">{contact.successTitle}</h3>
        <p className="copy-card mt-4 text-muted-foreground">{contact.successText}</p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className={cn(buttonOutline, 'mt-8')}
        >
          {contact.againButton}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="relative mt-10 space-y-7">
      <div>
        <label htmlFor={`${id}-name`} className={fieldLabel}>
          {contact.nameLabel} *
        </label>
        <input
          id={`${id}-name`}
          required
          maxLength={120}
          autoComplete="name"
          value={form.name}
          onChange={set('name')}
          className={cn(fieldInput, 'h-12')}
        />
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-email`} className={fieldLabel}>
            {contact.emailFieldLabel} *
          </label>
          <input
            id={`${id}-email`}
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            value={form.email}
            onChange={set('email')}
            className={cn(fieldInput, 'h-12')}
          />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={fieldLabel}>
            {contact.phoneLabel}
          </label>
          <input
            id={`${id}-phone`}
            type="tel"
            maxLength={40}
            autoComplete="tel"
            value={form.phone}
            onChange={set('phone')}
            className={cn(fieldInput, 'h-12')}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-company`} className={fieldLabel}>
          {contact.companyLabel}
        </label>
        <input
          id={`${id}-company`}
          maxLength={160}
          autoComplete="organization"
          value={form.company}
          onChange={set('company')}
          className={cn(fieldInput, 'h-12')}
        />
      </div>

      <div>
        <label htmlFor={`${id}-subject`} className={fieldLabel}>
          {contact.subjectLabel} *
        </label>
        <input
          id={`${id}-subject`}
          required
          maxLength={200}
          value={form.subject}
          onChange={set('subject')}
          className={cn(fieldInput, 'h-12')}
        />
      </div>

      <div>
        <label htmlFor={`${id}-message`} className={fieldLabel}>
          {contact.messageLabel} *
        </label>
        <textarea
          id={`${id}-message`}
          required
          maxLength={4000}
          rows={5}
          value={form.message}
          onChange={set('message')}
          className={cn(fieldInput, 'py-3')}
        />
      </div>

      {/* Honeypot anti-spam field: hidden from humans & assistive tech; filled by automated bots. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.trap}
          onChange={set('trap')}
        />
      </div>

      {failed ? (
        <p role="alert" className="text-sm text-destructive">
          {contact.errorText}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isPending}
        className={cn(buttonEmber, 'w-full disabled:opacity-60')}
      >
        {isPending ? contact.sendingLabel : contact.sendButton}
      </button>
    </form>
  )
}
