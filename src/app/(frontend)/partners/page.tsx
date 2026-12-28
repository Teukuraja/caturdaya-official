import type { Metadata } from 'next'
import React from 'react'

import { Reveal } from '@/components/site/Reveal'
import {
  Arrow,
  container,
  CtaBand,
  Eyebrow,
  PageHero,
  sectionSpace,
  textLink,
} from '@/components/site/parts'
import { getContent, type PartnersSectionKey } from '@/lib/content'
import { cn } from '@/lib/utils'

export async function generateMetadata(): Promise<Metadata> {
  const { partners, general } = await getContent()
  const title = `${partners.eyebrow || general.navPartners} | ${general.companyName}`
  const description = partners.intro || partners.title || general.footerNote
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

export default async function PartnersPage() {
  const { partners, home, general } = await getContent()

  const sections: Record<PartnersSectionKey, () => React.ReactNode> = {
    partnersGrid: () => (
      <section key="partnersGrid" className={cn('bg-background', sectionSpace)}>
        <ul className={cn(container, 'grid gap-6 md:grid-cols-2')}>
          {partners.items.map((p, i) => (
            <li key={p.name}>
              <Reveal
                delay={(i % 2) * 90}
                className={cn(
                  'flex h-full flex-col border border-border bg-card',
                  !p.logo && 'border-t-2 border-t-ember',
                )}
              >
                {p.logo ? (
                  <div className="flex h-28 items-center justify-center border-b border-border bg-card px-8 py-6 sm:h-32">
                    <img
                      src={p.logo}
                      alt={p.name}
                      loading="lazy"
                      className="max-h-14 w-auto max-w-[72%] object-contain sm:max-h-16"
                    />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <Eyebrow>{p.product}</Eyebrow>
                    <span className="shrink-0 text-xs font-semibold text-muted-foreground tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className="title-card mt-4">{p.name}</h2>
                  <p className="copy-card mt-4 text-muted-foreground">{p.text}</p>
                  {p.url ? (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(textLink, 'mt-auto pt-7')}
                    >
                      {general.detailLabel} <Arrow />
                    </a>
                  ) : null}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    ),

    cta: () => <CtaBand key="cta" home={home} />,
  }

  return (
    <>
      <PageHero
        eyebrow={partners.eyebrow}
        title={partners.title}
        intro={partners.intro}
        image={partners.headerImage}
      />

      {partners.sectionOrder
        .filter((item) => item.enabled)
        .map((item) => sections[item.sectionKey]?.() ?? null)}
    </>
  )
}
