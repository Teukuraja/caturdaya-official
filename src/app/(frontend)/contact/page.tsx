import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { Reveal } from '@/components/site/Reveal'
import {
  container,
  Eyebrow,
  PageHero,
  SectionHead,
  sectionSpace,
  textLink,
} from '@/components/site/parts'
import { getContent } from '@/lib/content'
import { cn } from '@/lib/utils'
import { ContactForm } from './ContactForm'

export async function generateMetadata(): Promise<Metadata> {
  const { contact, general } = await getContent()
  const title = `${contact.eyebrow || general.navContact} | ${general.companyName}`
  const description = `${contact.intro} ${contact.email}, ${contact.phone}`.trim()
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
    },
  }
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string | string[] }>
}) {
  const [{ contact }, params] = await Promise.all([getContent(), searchParams])
  const rawTopic = Array.isArray(params.topic) ? params.topic[0] : params.topic
  const active = contact.topics.find((t) => t.label === rawTopic) ?? contact.topics[0]

  return (
    <>
      <PageHero eyebrow={contact.eyebrow} title={contact.title} intro={contact.intro} image="" />

      {contact.topics.length > 1 ? (
        <nav aria-label={contact.eyebrow} className="border-b border-border bg-card">
          <div className={cn(container, 'flex gap-2 overflow-x-auto sm:gap-4')}>
            {contact.topics.map((t) => (
              <Link
                key={t.label}
                href={{ pathname: '/contact', query: { topic: t.label } }}
                scroll={false}
                aria-current={t === active ? 'page' : undefined}
                className={cn(
                  'eyebrow shrink-0 border-b-2 px-4 py-5 whitespace-nowrap transition-colors sm:px-6',
                  t === active
                    ? 'border-ember-deep text-ember-deep'
                    : 'border-transparent text-muted-foreground hover:text-foreground',
                )}
              >
                {t.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}

      <section className="bg-surface py-12 sm:py-16 lg:py-20">
        <div className={cn(container, 'grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-20')}>
          <div className="min-w-0">
            <Eyebrow>{active?.title ?? contact.eyebrow}</Eyebrow>
            <h2 className="title-sub mt-5 text-balance">{active?.title ?? contact.title}</h2>
            <ContactForm contact={contact} topic={active?.label ?? ''} />
          </div>

          <Reveal className="lg:pt-[5.5rem]">
            <div className="border border-border bg-card p-6 sm:p-8">
              <p className="eyebrow text-muted-foreground">{contact.channelsLabel}</p>
              <dl className="copy-card mt-6 space-y-5">
                <div>
                  <dt className="eyebrow text-foreground">{contact.emailLabel}</dt>
                  <dd className="mt-2">
                    <a
                      href={`mailto:${contact.email}`}
                      className="break-all text-ember-deep hover:text-foreground"
                    >
                      {contact.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow text-foreground">{contact.phoneLabel}</dt>
                  <dd className="mt-2">
                    <a
                      href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                      className="text-ember-deep hover:text-foreground"
                    >
                      {contact.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {contact.locations.length > 0 ? (
        <section className={cn('border-t border-border bg-background', sectionSpace)}>
          <div className={container}>
            <SectionHead eyebrow={contact.locationsEyebrow} title={contact.locationsTitle} />
            <ul
              className={cn(
                'mt-10 grid gap-5 md:grid-cols-2 lg:mt-14',
                contact.locations.length > 2 && 'lg:grid-cols-3',
              )}
            >
              {contact.locations.map((place, i) => (
                <li key={`${place.name}-${i}`}>
                  <Reveal
                    delay={i * 90}
                    className="flex h-full flex-col border border-border border-t-2 border-t-ember-deep bg-card p-6 sm:p-10"
                  >
                    <Eyebrow>{place.area}</Eyebrow>
                    <h3 className="title-card mt-4">{place.name}</h3>
                    <address className="copy-card mt-4 text-muted-foreground not-italic">
                      {place.address}
                    </address>
                    {place.mapUrl ? (
                      <div className="mt-auto pt-7">
                        <a
                          href={place.mapUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={textLink}
                        >
                          {contact.mapButton}{' '}
                          <ArrowUpRight aria-hidden className="size-3.5 shrink-0" />
                        </a>
                      </div>
                    ) : null}
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  )
}
