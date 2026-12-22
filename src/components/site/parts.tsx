import { ArrowRight, Download } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

import type { SiteContent } from '@/lib/content'
import { cn } from '@/lib/utils'
import { Reveal } from './Reveal'
import { RollingNumber } from './RollingNumber'

export const container = 'mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12'
export const sectionSpace = 'py-16 sm:py-20 lg:py-28'

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={cn('eyebrow', dark ? 'text-ember-glow' : 'text-ember-deep')}>{children}</p>
}

/** Label, heading and optional intro: the same three lines open every section. */
export function SectionIntro({
  eyebrow,
  title,
  text,
  center = false,
}: {
  eyebrow?: string
  title: string
  text?: string
  center?: boolean
}) {
  return (
    <>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2
        className={cn(
          'title-section max-w-3xl text-balance',
          eyebrow && 'mt-5',
          center && 'mx-auto',
        )}
      >
        {title}
      </h2>
      {text ? (
        <p className={cn('copy-lead mt-4 max-w-2xl text-muted-foreground', center && 'mx-auto')}>
          {text}
        </p>
      ) : null}
    </>
  )
}

/** A section opening that fades in on its own. */
export function SectionHead({
  eyebrow,
  title,
  text,
  center = false,
}: {
  eyebrow: string
  title: string
  text?: string
  center?: boolean
}) {
  return (
    <Reveal className={cn(center && 'mx-auto text-center')}>
      <SectionIntro eyebrow={eyebrow} title={title} center={center} {...(text ? { text } : {})} />
    </Reveal>
  )
}

export const buttonBase =
  'group inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember'
export const buttonEmber = cn(buttonBase, 'bg-ember-deep text-ember-foreground hover:bg-ink')
export const buttonEmberOnDark = cn(
  buttonBase,
  'bg-ember-deep text-ember-foreground hover:bg-ember',
)
export const buttonOutline = cn(
  buttonBase,
  'border border-border bg-card text-foreground hover:border-foreground',
)
export const buttonGhostDark = cn(
  buttonBase,
  'border border-ink-foreground/40 text-ink-foreground hover:border-ink-foreground hover:bg-ink-foreground hover:text-ink',
)

/** Small lettered link with an arrow, used inside cards. */
export const textLink =
  'eyebrow group inline-flex items-center gap-2 text-ember-deep transition-colors hover:text-foreground'

export function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      className="size-3.5 shrink-0 transition-transform group-hover:translate-x-1"
    />
  )
}

/** Photo header used by every inner page. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string
  title: string
  intro?: string
  image: string
}) {
  return (
    <section className="relative isolate flex min-h-[340px] flex-col justify-end overflow-hidden bg-ink text-ink-foreground sm:min-h-[400px] lg:min-h-[460px]">
      {image ? (
        <img
          src={image}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
      ) : null}
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/60" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/20 to-transparent"
      />
      <div className={cn(container, 'rise pt-24 pb-12 sm:pb-14 lg:pb-16')}>
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <h1 className="title-page mt-5 max-w-3xl text-balance">{title}</h1>
        {intro ? <p className="copy-intro mt-5 max-w-2xl text-ink-foreground/75">{intro}</p> : null}
      </div>
    </section>
  )
}

/** Closing call-to-action shown above the footer. */
export function CtaBand({ home }: { home: SiteContent['home'] }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
      {home.ctaImage ? (
        <img
          src={home.ctaImage}
          alt=""
          loading="lazy"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
      ) : null}
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/80" />
      <div className={cn(container, 'py-20 text-center lg:py-28')}>
        <Reveal className="mx-auto max-w-2xl">
          <span aria-hidden className="mx-auto block h-px w-12 bg-ember" />
          <h2 className="title-sub mt-8 text-balance">{home.ctaTitle}</h2>
          <p className="copy-intro mt-5 text-ink-foreground/75">{home.ctaText}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Link href="/contact" className={buttonEmberOnDark}>
              {home.ctaButton}
            </Link>
            <Link href="/services" className={buttonGhostDark}>
              {home.offerEyebrow}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/** Company figures, shown the same way wherever they appear. */
export function StatGrid({ stats }: { stats: SiteContent['home']['stats'] }) {
  return (
    <dl className="grid grid-cols-2 gap-3">
      {stats.map((s) => (
        <div
          key={s.label}
          className="border border-border border-t-2 border-t-ember bg-card px-5 py-5"
        >
          <dd className="text-2xl font-medium tracking-[-0.02em] sm:text-[1.75rem]">
            <RollingNumber value={s.value} />
          </dd>
          <dt className="mt-1 text-sm leading-snug text-muted-foreground">{s.label}</dt>
        </div>
      ))}
    </dl>
  )
}

/** Reference list download, shared by the home and projects pages. */
export function ReferenceSection({
  home,
  featuredDocument,
  projectsLink = false,
}: {
  home: SiteContent['home']
  featuredDocument: SiteContent['downloads']['featuredHomeDocument']
  projectsLink?: boolean
}) {
  if (!featuredDocument?.file) {
    return null
  }

  return (
    <section className={cn('border-y border-border bg-surface', sectionSpace)}>
      <div className={container}>
        <Reveal>
          <SectionIntro
            eyebrow={home.referenceEyebrow}
            title={featuredDocument.title || home.referenceTitle}
            text={home.referenceText}
          />
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a
              href={featuredDocument.file}
              target="_blank"
              rel="noreferrer"
              className={buttonEmber}
            >
              <Download aria-hidden className="size-4" />
              {home.referenceButton}
            </a>
            {projectsLink ? (
              <Link href="/projects" className={buttonOutline}>
                {home.industriesEyebrow}
              </Link>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
