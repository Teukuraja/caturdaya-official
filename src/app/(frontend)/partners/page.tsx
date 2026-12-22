import type { Metadata } from 'next'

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
import { getContent } from '@/lib/content'
import { cn } from '@/lib/utils'

const title = 'Partners & Industrial Products | PT Caturdaya Gema Industri'
const description =
  'Industrial product general trading with renowned principals: Polychem Indonesia, Longwear, Lechler and Xoptix.'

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

export default async function PartnersPage() {
  const { partners, home, general } = await getContent()

  return (
    <>
      <PageHero
        eyebrow={partners.eyebrow}
        title={partners.title}
        intro={partners.intro}
        image={partners.headerImage}
      />

      <section className={cn('bg-background', sectionSpace)}>
        <ul className={cn(container, 'grid gap-6 md:grid-cols-2')}>
          {partners.items.map((p, i) => (
            <li key={p.name}>
              <Reveal
                delay={(i % 2) * 90}
                className="flex h-full flex-col border border-border bg-card"
              >
                <div className="flex h-36 items-center justify-center border-b border-border p-8 sm:h-44">
                  {p.logo ? (
                    <img
                      src={p.logo}
                      alt={p.name}
                      loading="lazy"
                      className="max-h-full w-auto max-w-[70%] object-contain"
                    />
                  ) : (
                    <span className="text-sm font-semibold text-foreground">{p.name}</span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <Eyebrow>{p.product}</Eyebrow>
                  <h2 className="title-card mt-4">{p.name}</h2>
                  <p className="copy-card mt-4 text-muted-foreground">{p.text}</p>
                  {p.url ? (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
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

      <CtaBand home={home} />
    </>
  )
}
