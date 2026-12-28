import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { Reveal } from '@/components/site/Reveal'
import { WorkflowDiagram } from '@/components/site/WorkflowDiagram'
import {
  Arrow,
  container,
  CtaBand,
  Eyebrow,
  PageHero,
  SectionHead,
  sectionSpace,
  textLink,
} from '@/components/site/parts'
import { getContent, type ServicesSectionKey } from '@/lib/content'
import { cn } from '@/lib/utils'

const MORE = ['/projects', '/partners'] as const

export async function generateMetadata(): Promise<Metadata> {
  const { services, general } = await getContent()
  const title = `${services.eyebrow || general.navServices} | ${general.companyName}`
  const description = services.intro || services.title || general.footerNote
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

export default async function ServicesPage() {
  const { services, home, general } = await getContent()

  const sections: Record<ServicesSectionKey, () => React.ReactNode> = {
    businessLines: () => {
      if (services.businessLines.length === 0) return null
      return (
        <section key="businessLines" className={cn('bg-background', sectionSpace)}>
          <div className={container}>
            <SectionHead
              eyebrow={services.businessLinesEyebrow}
              title={services.businessLinesTitle}
              text={services.businessLinesIntro}
            />
            <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
              {services.businessLines.map((line, i) => (
                <li key={`${line.title}-${i}`}>
                  <Reveal
                    delay={i * 75}
                    className="flex h-full flex-col border border-border border-t-2 border-t-ember bg-card p-6 sm:p-7"
                  >
                    <Eyebrow>{String(i + 1).padStart(2, '0')}</Eyebrow>
                    <h3 className="title-card mt-4 text-balance">{line.title}</h3>
                    <p className="copy-card mt-3 text-muted-foreground">{line.description}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )
    },

    technicalService: () => {
      if (services.techServices.length === 0 && services.techCoverage.length === 0) return null
      return (
        <section
          key="technicalService"
          className={cn('border-y border-border bg-surface', sectionSpace)}
        >
          <div className={container}>
            <SectionHead
              eyebrow={services.techEyebrow}
              title={services.techTitle}
              text={services.techIntro}
            />

            <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-2 lg:gap-12">
              {services.techServices.length > 0 ? (
                <Reveal className="flex flex-col">
                  {services.techServicesHeading ? (
                    <Eyebrow>{services.techServicesHeading}</Eyebrow>
                  ) : null}
                  {services.techServicesIntro ? (
                    <p className="copy-card mt-3 text-muted-foreground">
                      {services.techServicesIntro}
                    </p>
                  ) : null}
                  <div className="mt-6 flex-1 overflow-hidden border border-border border-t-2 border-t-ember bg-card">
                    <table className="w-full border-collapse text-left text-sm">
                      <tbody className="divide-y divide-border">
                        {services.techServices.map((row, idx) => (
                          <tr key={`${row.service}-${idx}`} className="align-top">
                            <th
                              scope="row"
                              className="w-[34%] bg-surface/60 px-4 py-4 font-semibold text-foreground sm:px-5"
                            >
                              {row.service}
                            </th>
                            <td className="px-4 py-4 leading-relaxed text-muted-foreground sm:px-5">
                              {row.description}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Reveal>
              ) : null}

              {services.techCoverage.length > 0 ? (
                <Reveal delay={100} className="flex flex-col">
                  {services.techCoverageHeading ? (
                    <Eyebrow>{services.techCoverageHeading}</Eyebrow>
                  ) : null}
                  {services.techCoverageIntro ? (
                    <p className="copy-card mt-3 text-muted-foreground">
                      {services.techCoverageIntro}
                    </p>
                  ) : null}
                  <div className="mt-6 flex-1 overflow-hidden border border-border border-t-2 border-t-ember bg-card">
                    <table className="w-full border-collapse text-left text-sm">
                      <tbody className="divide-y divide-border">
                        {services.techCoverage.map((row, idx) => (
                          <tr key={`${row.industry}-${idx}`} className="align-top">
                            <th
                              scope="row"
                              className="w-[34%] bg-surface/60 px-4 py-4 font-semibold text-foreground sm:px-5"
                            >
                              {row.industry}
                            </th>
                            <td className="px-4 py-4 leading-relaxed text-muted-foreground sm:px-5">
                              {row.areas}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Reveal>
              ) : null}
            </div>
          </div>
        </section>
      )
    },

    workflow: () => {
      if (services.workflowPhases.length === 0) return null
      return (
        <section id="workflow" key="workflow" className={cn('bg-background', sectionSpace)}>
          <div className={container}>
            <SectionHead
              eyebrow={services.workflowEyebrow}
              title={services.workflowTitle}
              text={services.workflowIntro}
            />
            <WorkflowDiagram phases={services.workflowPhases} mode="full" />
          </div>
        </section>
      )
    },

    equipment: () => {
      if (services.equipmentGroups.length === 0) return null
      return (
        <section
          key="equipment"
          className={cn('border-y border-border bg-surface', sectionSpace)}
        >
          <div className={container}>
            <SectionHead
              eyebrow={services.equipmentEyebrow}
              title={services.equipmentTitle}
              text={services.equipmentIntro}
            />

            <div className="mt-10 space-y-10 lg:mt-14">
              {services.equipmentGroups.map((group, gIdx) => (
                <Reveal key={`${group.groupName}-${gIdx}`}>
                  <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                    <Eyebrow>{group.groupName}</Eyebrow>
                  </div>
                  <div
                    className={cn(
                      'grid gap-4',
                      group.photos.length >= 4
                        ? 'sm:grid-cols-2 lg:grid-cols-4'
                        : 'sm:grid-cols-2',
                    )}
                  >
                    {group.photos.map((photo, pIdx) => (
                      <figure
                        key={`${photo.image}-${pIdx}`}
                        className="overflow-hidden border border-border bg-card shadow-photo"
                      >
                        <div className="aspect-[4/3] overflow-hidden bg-ink">
                          <img
                            src={photo.image}
                            alt={photo.caption || group.groupName}
                            loading="lazy"
                            className="size-full object-cover"
                          />
                        </div>
                        {photo.caption ? (
                          <figcaption className="px-4 py-3 text-xs text-muted-foreground">
                            {photo.caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )
    },

    servicesList: () => {
      if (services.items.length === 0) return null
      return (
        <React.Fragment key="servicesList">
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
                  <Link
                    href={MORE[i % MORE.length] ?? '/projects'}
                    className={cn(textLink, 'mt-8')}
                  >
                    {general.learnMoreLabel} <Arrow />
                  </Link>
                </Reveal>
              </div>
            </section>
          ))}
        </React.Fragment>
      )
    },

    gallery: () => {
      if (services.gallery.length === 0) return null
      return (
        <section key="gallery" className={cn('bg-background', sectionSpace)}>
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
      )
    },

    cta: () => <CtaBand key="cta" home={home} />,
  }

  return (
    <>
      <PageHero
        eyebrow={services.eyebrow}
        title={services.title}
        intro={services.intro}
        image={services.headerImage}
      />

      {services.sectionOrder
        .filter((item) => item.enabled)
        .map((item) => sections[item.sectionKey]?.() ?? null)}
    </>
  )
}
