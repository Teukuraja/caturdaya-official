import type { Metadata } from 'next'

import { Reveal } from '@/components/site/Reveal'
import {
  container,
  CtaBand,
  Eyebrow,
  PageHero,
  ReferenceSection,
  sectionSpace,
} from '@/components/site/parts'
import { getContent } from '@/lib/content'
import { cn } from '@/lib/utils'

const title = 'Our Projects | PT Caturdaya Gema Industri'
const description =
  'Refractory demolition and installation projects for cement, pulp and paper, and lime industries. Download our reference list.'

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

export default async function ProjectsPage() {
  const { industries, home, downloads } = await getContent()

  return (
    <>
      <PageHero
        eyebrow={industries.eyebrow}
        title={industries.title}
        intro={industries.intro}
        image={industries.headerImage}
      />

      <section className={cn('bg-background', sectionSpace)}>
        <div className={cn(container, 'grid gap-6 md:grid-cols-3')}>
          {industries.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 90} className="h-full">
              <article className="flex h-full flex-col border border-border bg-card">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : null}
                <div className="p-6 sm:p-8">
                  <Eyebrow>{String(i + 1).padStart(2, '0')}</Eyebrow>
                  <h2 className="title-card mt-4">{item.title}</h2>
                  <p className="copy-card mt-4 text-muted-foreground">{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ReferenceSection home={home} featuredDocument={downloads.featuredHomeDocument} />

      <CtaBand home={home} />
    </>
  )
}
