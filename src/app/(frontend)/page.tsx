import type { Metadata } from 'next'
import Link from 'next/link'

import { Reveal } from '@/components/site/Reveal'
import {
  Arrow,
  buttonEmberOnDark,
  buttonGhostDark,
  buttonOutline,
  container,
  CtaBand,
  Eyebrow,
  ReferenceSection,
  SectionHead,
  SectionIntro,
  sectionSpace,
  StatGrid,
  textLink,
} from '@/components/site/parts'
import { getContent } from '@/lib/content'
import { cn } from '@/lib/utils'

const title = 'PT Caturdaya Gema Industri | Refractory Services & Industrial Trading'
const description =
  'Refractory demolition and installation services and industrial product trading for cement, lime, and pulp and paper plants in Indonesia since 1997.'

export const metadata: Metadata = {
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

export default async function HomePage() {
  const { home, about, services, industries, partners, general, downloads } = await getContent()

  return (
    <>
      {/* 1. Opening */}
      <section className="relative isolate flex min-h-[560px] flex-col justify-end overflow-hidden bg-ink text-ink-foreground sm:min-h-[640px] lg:min-h-[760px]">
        {home.heroImage ? (
          <img
            src={home.heroImage}
            alt={general.companyName}
            fetchPriority="high"
            className="absolute inset-0 -z-20 size-full object-cover"
          />
        ) : null}
        <div aria-hidden className="absolute inset-0 -z-10 bg-ink/35" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/45 to-transparent"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-linear-to-r from-ink/70 via-ink/10 to-transparent"
        />

        <div className={cn(container, 'pt-28 pb-14 sm:pb-20 lg:pb-24')}>
          <div className="rise">
            <Eyebrow dark>{home.heroEyebrow}</Eyebrow>
          </div>
          <div className="rise" style={{ animationDelay: '80ms' }}>
            <h1 className="title-hero mt-5 max-w-[16ch] text-balance">{home.heroTitle}</h1>
          </div>
          <div className="rise max-w-[560px]" style={{ animationDelay: '160ms' }}>
            <p className="copy-intro mt-5 text-ink-foreground/75">{home.heroText}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link href="/services" className={buttonEmberOnDark}>
                {home.primaryButton}
              </Link>
              <Link href="/contact" className={buttonGhostDark}>
                {home.secondaryButton}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What we offer */}
      <section className={cn('bg-background', sectionSpace)}>
        <div className={container}>
          <SectionHead eyebrow={home.offerEyebrow} title={home.offerTitle} text={home.offerText} />

          <div className="mt-10 grid border-l border-border sm:grid-cols-2 lg:mt-14">
            {services.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 100} className="h-full">
                <Link
                  href="/services"
                  className="group relative flex h-full flex-col border-r border-b border-border bg-card transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-ember after:transition-transform after:duration-300 hover:bg-surface hover:after:scale-x-100"
                >
                  <div className="aspect-[16/7] overflow-hidden bg-ink">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h3 className="title-card">{item.title}</h3>
                    <p className="copy-card mt-3 text-muted-foreground">{item.summary}</p>
                    <span className={cn(textLink, 'mt-auto pt-7')}>
                      {general.exploreLabel} <Arrow />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <Link href="/services" className={buttonOutline}>
              {home.primaryButton}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3. Industries */}
      <section className={cn('border-y border-border bg-surface', sectionSpace)}>
        <div className={container}>
          <SectionHead
            eyebrow={home.industriesEyebrow}
            title={home.industriesTitle}
            text={home.industriesText}
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {industries.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 90}>
                <Link
                  href="/projects"
                  className="group relative isolate flex aspect-[4/3] flex-col justify-end overflow-hidden bg-ink p-6 text-ink-foreground"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : null}
                  <div
                    aria-hidden
                    className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/30 to-transparent"
                  />
                  <h3 className="title-card">{item.title}</h3>
                  <span className="eyebrow mt-3 inline-flex items-center gap-2 text-ember-glow">
                    {general.sectorLabel} <Arrow />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How we deliver */}
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        {home.deliverImage ? (
          <img
            src={home.deliverImage}
            alt=""
            loading="lazy"
            className="absolute inset-0 -z-20 size-full object-cover"
          />
        ) : null}
        <div aria-hidden className="absolute inset-0 -z-10 bg-ink/65" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-linear-to-r from-ink/85 via-ink/40 to-transparent"
        />
        <div className={cn(container, 'py-24 sm:py-28 lg:py-44')}>
          <Reveal className="max-w-3xl">
            <Eyebrow dark>{home.deliverEyebrow}</Eyebrow>
            <h2 className="title-section mt-5 text-balance">{home.deliverTitle}</h2>
            <p className="copy-intro mt-5 max-w-[640px] text-ink-foreground/75">
              {home.deliverText}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 5. Three pillars */}
      <section className={cn('bg-background', sectionSpace)}>
        <div className={container}>
          <SectionHead eyebrow={about.whyEyebrow} title={about.whyTitle} />
          <ol className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-14">
            {about.whyItems.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={i * 90} className="h-full">
                  <Link
                    href="/about"
                    className="group flex h-full flex-col border border-border bg-card transition-colors hover:border-foreground/30"
                  >
                    <div className="aspect-[16/9.5] overflow-hidden bg-ink">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt=""
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      ) : null}
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <Eyebrow>{item.label}</Eyebrow>
                      <h3 className="title-card mt-4 text-balance">{item.title}</h3>
                      <p className="copy-card mt-4 text-muted-foreground">{item.text}</p>
                      <span className={cn(textLink, 'mt-auto pt-7')}>
                        {general.learnMoreLabel} <Arrow />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal className="mt-10">
            <Link href="/about" className={buttonOutline}>
              {home.pillarsButton}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6. About */}
      <section className={cn('border-y border-border bg-surface', sectionSpace)}>
        <div className={cn(container, 'grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16')}>
          <Reveal>
            <SectionIntro
              eyebrow={about.eyebrow}
              title={about.title}
              text={about.paragraphs[0] ?? ''}
            />
            <div className="mt-8">
              <StatGrid stats={home.stats} />
            </div>
          </Reveal>
          <Reveal delay={120}>
            {about.image ? (
              <img
                src={about.image}
                alt={about.title}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover shadow-photo"
              />
            ) : null}
          </Reveal>
        </div>
      </section>

      {/* 7. Partners */}
      <section className={cn('bg-background', sectionSpace)}>
        <div className={cn(container, 'grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16')}>
          <Reveal>
            <SectionIntro
              eyebrow={home.partnersEyebrow}
              title={home.partnersTitle}
              text={home.partnersText}
            />
            <ul className="mt-8 space-y-4">
              {partners.items.map((p) => (
                <li key={p.name} className="flex gap-4">
                  <span
                    aria-hidden
                    className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-ember"
                  />
                  <p className="min-w-0">
                    <span className="font-semibold">{p.name}</span>
                    <span className="block text-sm text-muted-foreground sm:ml-3 sm:inline">
                      {p.product}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
            <Link href="/partners" className={cn(buttonOutline, 'mt-9')}>
              {home.partnersButton}
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <ul className="grid grid-cols-2 border-t border-l border-border shadow-photo">
              {partners.items.map((p) => (
                <li
                  key={p.name}
                  className="flex h-32 items-center justify-center border-r border-b border-border bg-card p-6 sm:h-40 sm:p-8"
                >
                  {p.logo ? (
                    <img
                      src={p.logo}
                      alt={p.name}
                      loading="lazy"
                      className="max-h-full w-auto max-w-full object-contain"
                    />
                  ) : (
                    <span className="text-sm font-semibold text-foreground">{p.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 8. Reference List */}
      <ReferenceSection
        home={home}
        featuredDocument={downloads.featuredHomeDocument}
        projectsLink
      />

      {/* 9. Vision and mission */}
      <section className={cn('bg-background', sectionSpace)}>
        <div className={container}>
          <SectionHead eyebrow={home.directionEyebrow} title={home.directionTitle} center />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12">
            {[
              { title: about.visionTitle, text: about.visionText },
              { title: about.missionTitle, text: about.missionText },
            ].map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 90}
                className="flex h-full flex-col items-center border border-border bg-card px-6 py-10 text-center sm:px-10 sm:py-12"
              >
                <h3 className="title-card">{item.title}</h3>
                <p className="copy-card mt-4 max-w-md text-muted-foreground">{item.text}</p>
                <div className="mt-auto pt-8">
                  <Link href="/about" className={cn(buttonOutline, 'min-h-10 px-6 py-2')}>
                    {general.learnMoreLabel}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CTA Band */}
      <CtaBand home={home} />
    </>
  )
}
