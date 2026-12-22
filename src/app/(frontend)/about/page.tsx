import type { Metadata } from 'next'

import { Reveal } from '@/components/site/Reveal'
import {
  container,
  CtaBand,
  Eyebrow,
  PageHero,
  SectionHead,
  sectionSpace,
  StatGrid,
} from '@/components/site/parts'
import { getContent } from '@/lib/content'
import { cn } from '@/lib/utils'

const title = 'About Us | PT Caturdaya Gema Industri'
const description =
  'Founded in 1997 in Jakarta, PT Caturdaya Gema Industri specializes in the refractory industry for cement, lime, and pulp and paper plants.'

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

export default async function AboutPage() {
  const { about, home, general } = await getContent()

  return (
    <>
      <PageHero eyebrow={about.eyebrow} title={about.title} image={about.headerImage} />

      <section className={cn('bg-background', sectionSpace)}>
        <div
          className={cn(
            container,
            'grid gap-12 lg:grid-cols-[1fr_0.92fr] lg:items-center lg:gap-16',
          )}
        >
          <Reveal>
            <Eyebrow>{general.companyName}</Eyebrow>
            <div className="copy-lead mt-6 space-y-5 text-muted-foreground">
              {about.paragraphs.map((p, i) => (
                <p
                  key={`${p.slice(0, 40)}-${i}`}
                  className={i === 0 ? 'copy-intro text-foreground' : undefined}
                >
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-9">
              <StatGrid stats={home.stats} />
            </div>
          </Reveal>
          <Reveal delay={120}>
            {about.image ? (
              <img
                src={about.image}
                alt={about.title}
                className="aspect-[4/3] w-full object-cover shadow-photo lg:aspect-[4/5]"
              />
            ) : null}
          </Reveal>
        </div>
      </section>

      <section className={cn('border-y border-border bg-surface', sectionSpace)}>
        <div className={cn(container, 'grid gap-6 md:grid-cols-2')}>
          {[
            { t: about.visionTitle, x: about.visionText },
            { t: about.missionTitle, x: about.missionText },
          ].map((b, i) => (
            <Reveal
              key={b.t}
              delay={i * 100}
              className="border border-border border-t-2 border-t-ember bg-card p-6 sm:p-10"
            >
              <Eyebrow>{b.t}</Eyebrow>
              <p className="copy-intro mt-5 text-foreground">{b.x}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={cn('bg-background', sectionSpace)}>
        <div className={container}>
          <SectionHead eyebrow={about.whyEyebrow} title={about.whyTitle} />
          <ol className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-14">
            {about.whyItems.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={i * 90} className="h-full border border-border bg-card p-6 sm:p-8">
                  <Eyebrow>{String(i + 1).padStart(2, '0')}</Eyebrow>
                  <h3 className="title-card mt-4">{item.title}</h3>
                  <p className="copy-card mt-4 text-muted-foreground">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand home={home} />
    </>
  )
}
