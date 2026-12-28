import type { Metadata } from 'next'
import React from 'react'

import { IndonesiaTrackRecordMap } from '@/components/site/IndonesiaTrackRecordMap'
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
import { getContent, type AboutSectionKey } from '@/lib/content'
import { cn } from '@/lib/utils'

export async function generateMetadata(): Promise<Metadata> {
  const { about, general } = await getContent()
  const title = `${about.eyebrow || general.navAbout} | ${general.companyName}`
  const description = about.paragraphs[0] || about.title || general.footerNote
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

export default async function AboutPage() {
  const { about, home, general } = await getContent()

  const sections: Record<AboutSectionKey, () => React.ReactNode> = {
    overview: () => (
      <section key="overview" className={cn('bg-background', sectionSpace)}>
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
            {home.stats.length > 0 ? (
              <div className="mt-9">
                <StatGrid stats={home.stats} />
              </div>
            ) : null}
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
    ),

    visionMission: () => (
      <section key="visionMission" className={cn('border-y border-border bg-surface', sectionSpace)}>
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
    ),

    journey: () => {
      if (about.journeyItems.length === 0) return null
      return (
        <section key="journey" className={cn('bg-background', sectionSpace)}>
          <div className={container}>
            <SectionHead
              eyebrow={about.journeyEyebrow}
              title={about.journeyTitle}
              text={about.journeyIntro}
            />
            <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
              {about.journeyItems.map((item, i) => (
                <li key={`${item.year}-${i}`}>
                  <Reveal
                    delay={(i % 4) * 70}
                    className="flex h-full flex-col border border-border border-t-2 border-t-ember bg-card p-6"
                  >
                    <p className="text-2xl font-medium tracking-[-0.02em] text-ember-deep sm:text-[1.75rem]">
                      {item.year}
                    </p>
                    <p className="copy-card mt-3 text-muted-foreground">{item.milestone}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
            {about.journeyNote ? (
              <Reveal className="mt-8 border border-border bg-ink px-6 py-6 text-ink-foreground sm:px-8">
                <p className="copy-card text-ink-foreground/90">{about.journeyNote}</p>
              </Reveal>
            ) : null}
          </div>
        </section>
      )
    },

    trackRecord: () => {
      if (
        !about.trackRecordMapImage &&
        about.trackRecordStats.length === 0 &&
        about.trackRecordPlants.length === 0
      ) {
        return null
      }
      return (
        <section key="trackRecord" className={cn('border-y border-border bg-surface', sectionSpace)}>
          <div className={container}>
            <SectionHead
              eyebrow={about.trackRecordEyebrow}
              title={about.trackRecordTitle}
              text={about.trackRecordIntro}
            />
            <IndonesiaTrackRecordMap
              mapTitle={about.trackRecordMapTitle}
              mapMode={about.trackRecordMapMode}
              layout={about.trackRecordLayout}
              mapImage={about.trackRecordMapImage}
              plantsTitle={about.trackRecordPlantsTitle}
              plants={about.trackRecordPlants}
              stats={about.trackRecordStats}
              highlight={about.trackRecordHighlight}
            />
          </div>
        </section>
      )
    },

    clients: () => {
      if (about.clientGroups.length === 0) return null
      return (
        <section key="clients" className={cn('bg-background', sectionSpace)}>
          <div className={container}>
            <SectionHead
              eyebrow={about.clientsEyebrow}
              title={about.clientsTitle}
              text={about.clientsIntro}
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-14">
              {about.clientGroups.map((group, i) => (
                <Reveal
                  key={group.groupName}
                  delay={i * 90}
                  className="flex h-full flex-col border border-border border-t-2 border-t-ember bg-card p-6 sm:p-8"
                >
                  <Eyebrow>{group.groupName}</Eyebrow>
                  <ul className="mt-5 divide-y divide-border">
                    {group.clients.map((client) => (
                      <li key={client} className="copy-card py-2.5 text-foreground first:pt-0">
                        {client}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )
    },

    people: () => {
      if (about.peopleShifts.length === 0 && !about.peopleNote) return null
      return (
        <section key="people" className={cn('border-y border-border bg-surface', sectionSpace)}>
          <div className={container}>
            <SectionHead
              eyebrow={about.peopleEyebrow}
              title={about.peopleTitle}
              text={about.peopleIntro}
            />
            {about.peopleShifts.length > 0 ? (
              <div
                className={cn(
                  'mt-10 grid gap-6 lg:mt-14',
                  about.peopleShifts.length <= 2 ? 'md:grid-cols-2' : 'md:grid-cols-3',
                )}
              >
                {about.peopleShifts.map((shift, i) => (
                  <Reveal
                    key={`${shift.label}-${i}`}
                    delay={i * 100}
                    className="flex h-full flex-col overflow-hidden border border-border border-t-2 border-t-ember bg-card shadow-photo"
                  >
                    {shift.image ? (
                      <div className="aspect-[4/3] overflow-hidden bg-ink">
                        <img
                          src={shift.image}
                          alt={shift.label}
                          loading="lazy"
                          className="size-full object-cover"
                        />
                      </div>
                    ) : null}
                    <div className="p-6 sm:p-7">
                      <Eyebrow>{shift.label}</Eyebrow>
                      {shift.caption ? (
                        <p className="copy-card mt-3 text-muted-foreground">{shift.caption}</p>
                      ) : null}
                    </div>
                  </Reveal>
                ))}
              </div>
            ) : null}

            {about.peopleNote ? (
              <Reveal className="mt-8 border border-border bg-card p-6 sm:p-8">
                <p className="copy-lead text-foreground">{about.peopleNote}</p>
              </Reveal>
            ) : null}
          </div>
        </section>
      )
    },

    whyUs: () => {
      if (about.whyItems.length === 0) return null
      return (
        <section key="whyUs" className={cn('bg-background', sectionSpace)}>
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
      )
    },

    cta: () => <CtaBand key="cta" home={home} />,
  }

  return (
    <>
      <PageHero eyebrow={about.eyebrow} title={about.title} image={about.headerImage} />

      {about.sectionOrder
        .filter((item) => item.enabled)
        .map((item) => sections[item.sectionKey]?.() ?? null)}
    </>
  )
}
