import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { Reveal } from '@/components/site/Reveal'
import { WorkflowDiagram } from '@/components/site/WorkflowDiagram'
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
import { getCachedProductsCatalog, getContent, type HomeSectionKey } from '@/lib/content'
import { cn } from '@/lib/utils'

export async function generateMetadata(): Promise<Metadata> {
  const { general, home } = await getContent()
  const title = `${general.companyName} | ${general.tagline}`
  const description = home.heroText || general.footerNote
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

export default async function HomePage() {
  const [{ home, about, services, industries, partners, general, downloads }, catalog] =
    await Promise.all([getContent(), getCachedProductsCatalog()])

  const featuredProducts = catalog.products.slice(0, 6)

  const sections: Record<HomeSectionKey, () => React.ReactNode> = {
    hero: () => (
      <section
        key="hero"
        className="relative isolate flex min-h-[560px] flex-col justify-end overflow-hidden bg-ink text-ink-foreground sm:min-h-[640px] lg:min-h-[760px]"
      >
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
          <div className="rise max-w-[600px]" style={{ animationDelay: '160ms' }}>
            <p className="copy-intro mt-5 text-ink-foreground/75">{home.heroText}</p>
            {home.businessLines.length > 0 ? (
              <ul className="eyebrow mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-ink-foreground/85">
                {home.businessLines.map((line, idx) => (
                  <li key={line.name} className="inline-flex items-center gap-4">
                    {idx > 0 ? (
                      <span aria-hidden className="text-ember-glow/70">
                        |
                      </span>
                    ) : null}
                    <span>{line.name}</span>
                  </li>
                ))}
              </ul>
            ) : null}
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
    ),

    products: () => {
      const hasProducts = featuredProducts.length > 0
      const hasBusinessLines = home.businessLines.length > 0
      if (!hasProducts && !hasBusinessLines) return null

      return (
        <section key="products" className={cn('border-b border-border bg-surface', sectionSpace)}>
          <div className={container}>
            <SectionHead
              eyebrow={home.productsEyebrow || general.navProducts}
              title={home.productsTitle || general.navProducts}
              text={home.productsText}
            />

            {hasProducts ? (
              <ul
                className={cn(
                  'mt-10 grid gap-6 lg:mt-14',
                  featuredProducts.length <= 2
                    ? 'md:grid-cols-2 lg:gap-8'
                    : 'sm:grid-cols-2 lg:grid-cols-3',
                )}
              >
                {featuredProducts.map((product, i) => (
                  <li key={product.id} className="min-w-0">
                    <Reveal delay={i * 80} className="h-full">
                      <Link
                        href="/products"
                        className="group flex h-full flex-col border border-border border-t-2 border-t-ember bg-card transition-colors hover:border-foreground/30"
                      >
                        {product.image ? (
                          <div className="aspect-[16/10] overflow-hidden border-b border-border bg-ink">
                            <img
                              src={product.image}
                              alt={product.name}
                              loading="lazy"
                              className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                            />
                          </div>
                        ) : null}
                        <div className="flex flex-1 flex-col p-6 sm:p-8">
                          <Eyebrow>{product.category.name}</Eyebrow>
                          <h3 className="title-card mt-3 text-balance">{product.name}</h3>
                          <p className="copy-card mt-3 text-muted-foreground">
                            {product.shortDescription}
                          </p>
                          <span className={cn(textLink, 'mt-auto pt-7')}>
                            {general.exploreLabel} <Arrow />
                          </span>
                        </div>
                      </Link>
                    </Reveal>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
                {home.businessLines.map((line, i) => (
                  <li key={line.name} className="min-w-0">
                    <Reveal delay={i * 80} className="h-full">
                      <Link
                        href="/products"
                        className="group flex h-full flex-col border border-border border-t-2 border-t-ember bg-card p-6 transition-colors hover:border-foreground/30 sm:p-7"
                      >
                        <Eyebrow>{String(i + 1).padStart(2, '0')}</Eyebrow>
                        <h3 className="title-card mt-4 text-balance">{line.name}</h3>
                        {line.summary ? (
                          <p className="copy-card mt-3 text-muted-foreground">{line.summary}</p>
                        ) : null}
                        <span className={cn(textLink, 'mt-auto pt-7')}>
                          {general.exploreLabel} <Arrow />
                        </span>
                      </Link>
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}

            {home.productsButton ? (
              <Reveal className="mt-10">
                <Link href="/products" className={buttonOutline}>
                  {home.productsButton}
                </Link>
              </Reveal>
            ) : null}
          </div>
        </section>
      )
    },

    offer: () => (
      <section key="offer" className={cn('bg-background', sectionSpace)}>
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
    ),

    industries: () => (
      <section key="industries" className={cn('border-y border-border bg-surface', sectionSpace)}>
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
    ),

    deliver: () => (
      <section key="deliver" className="relative isolate overflow-hidden bg-ink text-ink-foreground">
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
    ),

    workflow: () => {
      if (services.workflowPhases.length === 0) return null
      return (
        <section key="workflow" className={cn('border-b border-border bg-surface', sectionSpace)}>
          <div className={container}>
            <SectionHead
              eyebrow={services.workflowEyebrow}
              title={services.workflowTitle}
              text={services.workflowIntro}
            />
            <WorkflowDiagram
              phases={services.workflowPhases}
              mode={home.workflowDisplayMode}
              fullWorkflowHref="/services#workflow"
              fullWorkflowLabel={home.workflowButton}
            />
          </div>
        </section>
      )
    },

    pillars: () => (
      <section key="pillars" className={cn('bg-background', sectionSpace)}>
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
    ),

    about: () => (
      <section key="about" className={cn('border-y border-border bg-surface', sectionSpace)}>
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
    ),

    partners: () => (
      <section key="partners" className={cn('bg-background', sectionSpace)}>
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
                      className="max-h-14 w-auto max-w-[78%] object-contain sm:max-h-16"
                    />
                  ) : (
                    <span className="text-center text-sm font-semibold text-foreground">
                      {p.name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    ),

    reference: () => (
      <ReferenceSection
        key="reference"
        home={home}
        featuredDocument={downloads.featuredHomeDocument}
        projectsLink
      />
    ),

    visionMission: () => (
      <section key="visionMission" className={cn('bg-background', sectionSpace)}>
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
    ),

    cta: () => <CtaBand key="cta" home={home} />,
  }

  return (
    <>
      {home.sectionOrder
        .filter((item) => item.enabled)
        .map((item) => sections[item.sectionKey]?.() ?? null)}
    </>
  )
}
