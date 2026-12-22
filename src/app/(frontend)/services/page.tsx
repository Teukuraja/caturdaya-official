import type { Metadata } from 'next'
import Link from 'next/link'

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

const MORE = ['/projects', '/partners'] as const

const title = 'What We Offer | PT Caturdaya Gema Industri'
const description =
  'Refractory demolition and installation services, and industrial product general trading from renowned principals.'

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

export default async function ServicesPage() {
  const { services, home, general } = await getContent()

  return (
    <>
      <PageHero
        eyebrow={services.eyebrow}
        title={services.title}
        intro={services.intro}
        image={services.headerImage}
      />

      {services.items.map((item, i) => (
        <section
          key={item.title}
          className={cn(
            sectionSpace,
            i % 2 === 1 ? 'border-y border-border bg-surface' : 'bg-background',
          )}
        >
          <div className={cn(container, 'grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16')}>
            <Reveal className={cn(i % 2 === 1 && 'lg:order-2')}>
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  className="aspect-[4/3] w-full object-cover shadow-photo"
                />
              ) : null}
            </Reveal>
            <Reveal delay={100}>
              <Eyebrow>{String(i + 1).padStart(2, '0')}</Eyebrow>
              <h2 className="title-sub mt-5 text-balance">{item.title}</h2>
              <p className="copy-intro mt-5 text-foreground">{item.summary}</p>
              <p className="copy-lead mt-4 text-muted-foreground">{item.text}</p>
              <Link href={MORE[i % MORE.length] ?? '/projects'} className={cn(textLink, 'mt-8')}>
                {general.learnMoreLabel} <Arrow />
              </Link>
            </Reveal>
          </div>
        </section>
      ))}

      {services.gallery.length > 0 ? (
        <section className={cn('bg-background', sectionSpace)}>
          <div className={cn(container, 'grid gap-6 md:grid-cols-2')}>
            {services.gallery.map((g, i) => (
              <Reveal key={`${g.image}-${i}`} delay={i * 100}>
                <figure>
                  {g.image ? (
                    <img
                      src={g.image}
                      alt={g.caption}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : null}
                  <figcaption className="mt-3 border-l-2 border-ember pl-3 text-sm text-muted-foreground">
                    {g.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <CtaBand home={home} />
    </>
  )
}
