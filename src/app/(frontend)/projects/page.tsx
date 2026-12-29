import type { Metadata } from 'next'
import React from 'react'

import { Reveal } from '@/components/site/Reveal'
import { RollingNumber } from '@/components/site/RollingNumber'
import {
  container,
  CtaBand,
  Eyebrow,
  PageHero,
  ReferenceSection,
  SectionHead,
  sectionSpace,
} from '@/components/site/parts'
import { getContent, type ProjectsSectionKey } from '@/lib/content'
import { cn } from '@/lib/utils'

export async function generateMetadata(): Promise<Metadata> {
  const { industries, general } = await getContent()
  const title = `${industries.eyebrow || general.navProjects} | ${general.companyName}`
  const description = industries.intro || industries.title || general.footerNote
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

export default async function ProjectsPage() {
  const { industries, home, downloads } = await getContent()

  const sections: Record<ProjectsSectionKey, () => React.ReactNode> = {
    projectRecord: () => {
      if (industries.recordGroups.length === 0) return null
      return (
        <section key="projectRecord" className={cn('bg-background', sectionSpace)}>
          <div className={container}>
            <SectionHead
              eyebrow={industries.recordEyebrow}
              title={industries.recordTitle}
              text={industries.recordIntro}
            />

            <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-2">
              {industries.recordGroups.map((group, gIdx) => (
                <Reveal
                  key={`${group.groupName}-${gIdx}`}
                  delay={gIdx * 90}
                  className="overflow-hidden border border-border border-t-2 border-t-ember bg-card"
                >
                  <div className="border-b border-border bg-surface px-5 py-3.5">
                    <Eyebrow>{group.groupName}</Eyebrow>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-border bg-surface/50 text-xs font-semibold tracking-[0.06em] text-muted-foreground uppercase">
                          <th scope="col" className="px-4 py-3">
                            {industries.recordColClient}
                          </th>
                          <th scope="col" className="px-4 py-3">
                            {industries.recordColUnit}
                          </th>
                          <th scope="col" className="px-4 py-3">
                            {industries.recordColYear}
                          </th>
                          <th scope="col" className="px-4 py-3">
                            {industries.recordColWork}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {group.rows.map((row, rIdx) => (
                          <tr
                            key={`${row.client}-${row.unit}-${row.year}-${rIdx}`}
                            className="align-top transition-colors hover:bg-surface/40"
                          >
                            <td className="px-4 py-2.5 font-medium text-foreground">{row.client}</td>
                            <td className="px-4 py-2.5 text-muted-foreground">{row.unit}</td>
                            <td className="px-4 py-2.5 text-muted-foreground tabular-nums">
                              {row.year}
                            </td>
                            <td className="px-4 py-2.5 text-muted-foreground">{row.work}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Reveal>
              ))}
            </div>

            {industries.recordFootnote ? (
              <p className="mt-5 text-xs text-muted-foreground">{industries.recordFootnote}</p>
            ) : null}
          </div>
        </section>
      )
    },

    kilnFurnace: () => {
      if (industries.kilnCases.length === 0) return null
      return (
        <section
          key="kilnFurnace"
          className={cn('border-y border-border bg-surface', sectionSpace)}
        >
          <div className={container}>
            <SectionHead
              eyebrow={industries.kilnEyebrow}
              title={industries.kilnTitle}
              text={industries.kilnIntro}
            />

            <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-3">
              {industries.kilnCases.map((item, i) => (
                <Reveal
                  key={`${item.title}-${i}`}
                  delay={i * 90}
                  className="flex h-full flex-col overflow-hidden border border-border border-t-2 border-t-ember bg-card shadow-photo"
                >
                  {item.image ? (
                    <div className="aspect-[16/10] overflow-hidden border-b border-border bg-ink">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col p-6">
                    <div className="min-h-[1rem]">
                      {item.location || item.year ? (
                        <Eyebrow>
                          {[item.location, item.year].filter(Boolean).join(' · ')}
                        </Eyebrow>
                      ) : null}
                    </div>
                    <h3 className="title-card mt-3 text-balance lg:min-h-[2.7em]">{item.title}</h3>

                    {item.metrics.length > 0 ? (
                      <dl className="mt-5 grid grid-cols-3 gap-2 border-y border-border py-4 sm:gap-3">
                        {item.metrics.map((metric, mIdx) => (
                          <div key={`${metric.label}-${mIdx}`} className="min-w-0">
                            <dd className="whitespace-nowrap text-base font-semibold tracking-[-0.02em] text-ember-deep tabular-nums sm:text-lg xl:text-xl">
                              <RollingNumber value={metric.value} />
                            </dd>
                            <dt className="mt-0.5 text-xs leading-snug text-muted-foreground">
                              {metric.label}
                            </dt>
                          </div>
                        ))}
                      </dl>
                    ) : null}

                    <p className="copy-card mt-4 text-muted-foreground">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {industries.kilnEmergencyText ? (
              <Reveal className="mt-8 border border-border bg-ink px-6 py-5 text-ink-foreground sm:px-8">
                <p className="copy-card text-ink-foreground/90">
                  {industries.kilnEmergencyLabel ? (
                    <strong className="mr-2 font-semibold text-ember-glow">
                      {industries.kilnEmergencyLabel}:
                    </strong>
                  ) : null}
                  {industries.kilnEmergencyText}
                </p>
              </Reveal>
            ) : null}
          </div>
        </section>
      )
    },

    limeKiln: () => {
      if (industries.limeCases.length === 0) return null
      return (
        <section key="limeKiln" className={cn('bg-background', sectionSpace)}>
          <div className={container}>
            <SectionHead
              eyebrow={industries.limeEyebrow}
              title={industries.limeTitle}
              text={industries.limeIntro}
            />

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
              {industries.limeCases.map((item, i) => (
                <Reveal
                  key={`${item.title}-${i}`}
                  delay={(i % 3) * 80}
                  className="flex h-full flex-col overflow-hidden border border-border border-t-2 border-t-ember bg-card shadow-photo"
                >
                  {item.image ? (
                    <div className="aspect-[4/3] overflow-hidden border-b border-border bg-ink">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="title-card text-balance">{item.title}</h3>
                    <dl className="mt-4 divide-y divide-border border-t border-border text-sm">
                      {[
                        { label: industries.limeLabelLocation, value: item.location },
                        { label: industries.limeLabelPeriod, value: item.period },
                        { label: industries.limeLabelWork, value: item.work },
                        { label: industries.limeLabelSize, value: item.size },
                        { label: industries.limeLabelManpower, value: item.manpower },
                      ].map((row) => (
                        <div
                          key={row.label}
                          className="flex items-baseline justify-between gap-4 py-2.5"
                        >
                          <dt className="shrink-0 text-xs font-medium tracking-[0.06em] text-muted-foreground uppercase">
                            {row.label}
                          </dt>
                          <dd className="min-w-0 text-right font-medium text-foreground">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </Reveal>
              ))}
            </div>

            {industries.limeRecentItems.length > 0 ? (
              <Reveal className="mt-8 border border-border bg-surface p-6 sm:p-8">
                {industries.limeRecentTitle ? (
                  <Eyebrow>{industries.limeRecentTitle}</Eyebrow>
                ) : null}
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-foreground">
                  {industries.limeRecentItems.map((entry, idx) => (
                    <li key={`${entry}-${idx}`} className="flex items-center gap-2.5">
                      <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-ember" />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : null}
          </div>
        </section>
      )
    },

    grindingMedia: () => {
      if (
        !industries.grindingResultStat &&
        industries.grindingTableRows.length === 0 &&
        industries.grindingTeamImages.length === 0
      ) {
        return null
      }
      return (
        <section
          key="grindingMedia"
          className={cn('border-y border-border bg-surface', sectionSpace)}
        >
          <div className={container}>
            <SectionHead
              eyebrow={industries.grindingEyebrow}
              title={industries.grindingTitle}
              text={industries.grindingIntro}
            />

            <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-3">
              {/* Result card */}
              <Reveal className="flex h-full flex-col overflow-hidden border border-border border-t-2 border-t-ember bg-card shadow-photo">
                {industries.grindingResultHeading ? (
                  <div className="border-b border-border bg-surface px-5 py-3.5">
                    <Eyebrow>{industries.grindingResultHeading}</Eyebrow>
                  </div>
                ) : null}
                {industries.grindingResultImage ? (
                  <div className="aspect-[4/3] overflow-hidden border-b border-border bg-ink">
                    <img
                      src={industries.grindingResultImage}
                      alt={industries.grindingResultHeading || industries.grindingTitle}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col p-6">
                  {industries.grindingResultStat ? (
                    <p className="text-3xl font-semibold tracking-[-0.02em] text-ember-deep tabular-nums sm:text-4xl">
                      <RollingNumber value={industries.grindingResultStat} />
                    </p>
                  ) : null}
                  {industries.grindingResultText ? (
                    <p className="copy-card mt-3 text-muted-foreground">
                      {industries.grindingResultText}
                    </p>
                  ) : null}
                </div>
              </Reveal>

              {/* Installed by Our Team */}
              <Reveal
                delay={90}
                className="flex h-full flex-col overflow-hidden border border-border border-t-2 border-t-ember bg-card shadow-photo"
              >
                {industries.grindingTeamHeading ? (
                  <div className="border-b border-border bg-surface px-5 py-3.5">
                    <Eyebrow>{industries.grindingTeamHeading}</Eyebrow>
                  </div>
                ) : null}
                <div className="grid gap-px bg-border">
                  {industries.grindingTeamImages.map((img, idx) => (
                    <div key={`${img.image}-${idx}`} className="aspect-[16/10] overflow-hidden bg-ink">
                      <img
                        src={img.image}
                        alt={img.caption || industries.grindingTeamHeading}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                {industries.grindingTeamCaption ? (
                  <div className="mt-auto border-t border-border p-6">
                    <p className="copy-card text-muted-foreground">
                      {industries.grindingTeamCaption}
                    </p>
                  </div>
                ) : null}
              </Reveal>

              {/* SIG supply table + 780+ highlight */}
              <Reveal delay={180} className="flex h-full flex-col gap-6">
                {industries.grindingTableRows.length > 0 ? (
                  <div className="overflow-hidden border border-border border-t-2 border-t-ember bg-card">
                    {industries.grindingTableHeading ? (
                      <div className="border-b border-border bg-surface px-5 py-3.5">
                        <Eyebrow>{industries.grindingTableHeading}</Eyebrow>
                      </div>
                    ) : null}
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-border bg-surface/50 text-xs font-semibold tracking-[0.06em] text-muted-foreground uppercase">
                          <th scope="col" className="px-4 py-2.5">
                            {industries.grindingTableColYear}
                          </th>
                          <th scope="col" className="px-4 py-2.5">
                            {industries.grindingTableColPlant}
                          </th>
                          <th scope="col" className="px-4 py-2.5 text-right">
                            {industries.grindingTableColQty}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {industries.grindingTableRows.map((row, idx) => (
                          <tr key={`${row.year}-${row.plant}-${idx}`}>
                            <td className="px-4 py-2.5 font-medium text-foreground tabular-nums">
                              {row.year}
                            </td>
                            <td className="px-4 py-2.5 text-muted-foreground">{row.plant}</td>
                            <td className="px-4 py-2.5 text-right font-medium text-foreground tabular-nums">
                              {row.qty}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      {industries.grindingTableTotalValue ? (
                        <tfoot>
                          <tr className="bg-ink text-ink-foreground">
                            <th scope="row" colSpan={2} className="px-4 py-3 font-semibold">
                              {industries.grindingTableTotalLabel}
                            </th>
                            <td className="px-4 py-3 text-right font-semibold tabular-nums">
                              {industries.grindingTableTotalValue}
                            </td>
                          </tr>
                        </tfoot>
                      ) : null}
                    </table>
                  </div>
                ) : null}

                {industries.grindingHighlightStat ? (
                  <div className="flex flex-1 flex-col justify-center border border-border bg-ink p-6 text-ink-foreground sm:p-8">
                    <p className="text-4xl font-semibold tracking-[-0.02em] text-ember-glow tabular-nums">
                      <RollingNumber value={industries.grindingHighlightStat} />
                    </p>
                    {industries.grindingHighlightText ? (
                      <p className="copy-card mt-2 text-ink-foreground/85">
                        {industries.grindingHighlightText}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </Reveal>
            </div>
          </div>
        </section>
      )
    },

    sectors: () => {
      if (industries.items.length === 0) return null
      return (
        <section key="sectors" className={cn('bg-background', sectionSpace)}>
          <div className={cn(container, 'grid gap-6 md:grid-cols-3')}>
            {industries.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 90} className="h-full">
                <article className="flex h-full flex-col border border-border bg-card">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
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
      )
    },

    reference: () => (
      <ReferenceSection
        key="reference"
        home={home}
        featuredDocument={downloads.featuredHomeDocument}
      />
    ),

    cta: () => <CtaBand key="cta" home={home} />,
  }

  return (
    <>
      <PageHero
        eyebrow={industries.eyebrow}
        title={industries.title}
        intro={industries.intro}
        image={industries.headerImage}
      />

      {industries.sectionOrder
        .filter((item) => item.enabled)
        .map((item) => sections[item.sectionKey]?.() ?? null)}
    </>
  )
}
