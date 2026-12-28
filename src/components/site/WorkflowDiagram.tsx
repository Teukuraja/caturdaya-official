'use client'

import Link from 'next/link'
import { useState } from 'react'

import type { SiteContent, WorkflowIconKey } from '@/lib/content'
import { cn } from '@/lib/utils'
import { Arrow, buttonOutline, Eyebrow } from './parts'

type WorkflowPhase = SiteContent['services']['workflowPhases'][number]

function WorkflowIcon({
  name,
  className,
}: {
  name: WorkflowIconKey
  className?: string
}) {
  const base = cn('size-11 shrink-0 text-foreground transition-colors', className)

  switch (name) {
    case 'factory':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={base}>
          <path d="M8 40V16l1.5-8h3l1.5 8v10l9-6v6l9-6v6l8-5v19H8z" />
          <path d="M9.5 11.5h3" />
          <rect x="13" y="31" width="4.5" height="4" />
          <rect x="21" y="31" width="4.5" height="4" />
          <rect x="29" y="31" width="4.5" height="4" />
        </svg>
      )

    case 'team':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={base}>
          {/* Left worker */}
          <circle cx="11.5" cy="12" r="3" />
          <path d="M7.5 29v-9a2.5 2.5 0 0 1 2.5-2.5h3a2.5 2.5 0 0 1 2.5 2.5v9M9.5 27v13M13.5 27v13M11.5 31v9" />
          {/* Center worker */}
          <circle cx="24" cy="10.5" r="3.2" />
          <path d="M19.5 28.5v-9.5a2.5 2.5 0 0 1 2.5-2.5h4a2.5 2.5 0 0 1 2.5 2.5v9.5M21.5 26.5v13.5M26.5 26.5v13.5M24 30.5v9.5" />
          {/* Right worker */}
          <circle cx="36.5" cy="12" r="3" />
          <path d="M32.5 29v-9a2.5 2.5 0 0 1 2.5-2.5h3a2.5 2.5 0 0 1 2.5 2.5v9M34.5 27v13M38.5 27v13M36.5 31v9" />
        </svg>
      )

    case 'kiln-door':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={base}>
          <path d="M11 40h4V9h18v31h4" />
          <path d="M18.5 40V12.5l11 2.5V39" />
          <circle cx="26.5" cy="26.5" r="1.2" fill="currentColor" />
        </svg>
      )

    case 'jackhammer':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={base}>
          <path d="M14 11h20" />
          <rect x="13" y="9.5" width="3.5" height="3" rx="0.8" />
          <rect x="31.5" y="9.5" width="3.5" height="3" rx="0.8" />
          <path d="M19.5 11V8.5a1.5 1.5 0 0 1 1.5-1.5h6a1.5 1.5 0 0 1 1.5 1.5V11" />
          <path d="M19 11h10l1.5 10h-13L19 11z" />
          <path d="M21 14.5h6M21 17.5h6" />
          <path d="M20.5 21h7v10h-7V21z" />
          <path d="M22.5 31h3v8l-1.5 2-1.5-2v-8z" />
        </svg>
      )

    case 'wheelbarrow':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={base}>
          <path d="M6 15h6l5 14h15l5-11H14.5" />
          <path d="M17 29l4 9h3l-2.5-9" />
          <path d="M29 29l3.5 3.5" />
          <circle cx="34.5" cy="34.5" r="4.5" />
          <circle cx="34.5" cy="34.5" r="1.2" fill="currentColor" />
        </svg>
      )

    case 'robot':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={base}>
          <rect x="11" y="36" width="16" height="4" rx="1" />
          <path d="M13 36v-8a5 5 0 0 1 10 0v8" />
          <circle cx="18" cy="28" r="2" />
          <path d="M16.5 23.5l7.5-9.5a2.5 2.5 0 0 1 3.8 0.3l6.2 7.2" />
          <circle cx="26" cy="14.5" r="1.8" />
          <path d="M32 23.5l4-2.5 3 4M34 21.5l1.5 5.5" />
        </svg>
      )

    case 'skidsteer':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={base}>
          <path d="M11 26l2-11h6l3 5h8v8" />
          <rect x="14.5" y="17.5" width="4" height="4" />
          <path d="M30 22l7 6 4 6h-9l-2-6" />
          <rect x="9" y="28" width="22" height="8" rx="4" />
          <circle cx="13.5" cy="32" r="2" />
          <circle cx="26.5" cy="32" r="2" />
          <circle cx="20" cy="32" r="1.2" />
        </svg>
      )

    case 'clipboard':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={base}>
          <rect x="11" y="11" width="22" height="29" rx="1.5" />
          <path d="M17.5 11V8.5a1.5 1.5 0 0 1 1.5-1.5h6a1.5 1.5 0 0 1 1.5 1.5V11" />
          <rect x="16" y="10" width="12" height="4" rx="1" />
          <path d="M16 20h10M16 25.5h8M16 31h6" />
          <path d="M36.5 16.5l3 3-10.5 10.5-4 1 1-4 10.5-10.5z" />
        </svg>
      )

    case 'transfer':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={base}>
          <path d="M38 17H11M17 11l-6 6 6 6" />
          <path d="M10 31h27M31 25l6 6-6 6" />
        </svg>
      )

    case 'insulation-brick':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={base}>
          {/* 3 rows of outlined bricks */}
          <rect x="9" y="21" width="9" height="6" />
          <rect x="18" y="21" width="9" height="6" />
          <rect x="9" y="27" width="6" height="6" />
          <rect x="15" y="27" width="9" height="6" />
          <rect x="24" y="27" width="9" height="6" />
          <rect x="9" y="33" width="9" height="6" />
          <rect x="18" y="33" width="9" height="6" />
          <rect x="27" y="33" width="6" height="6" />
          {/* Tilted brick being placed */}
          <path d="M27.5 15l8-4 2.5 4.8-8 4-2.5-4.8z" />
        </svg>
      )

    case 'main-brick':
      return (
        <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden className={base}>
          {/* 3 rows of solid dark main refractory bricks */}
          <rect x="9" y="21" width="8" height="4.8" rx="0.4" />
          <rect x="18.5" y="21" width="8" height="4.8" rx="0.4" />
          <rect x="9" y="27.2" width="5" height="4.8" rx="0.4" />
          <rect x="15.5" y="27.2" width="8" height="4.8" rx="0.4" />
          <rect x="25" y="27.2" width="8" height="4.8" rx="0.4" />
          <rect x="9" y="33.4" width="8" height="4.8" rx="0.4" />
          <rect x="18.5" y="33.4" width="8" height="4.8" rx="0.4" />
          <rect x="28" y="33.4" width="5" height="4.8" rx="0.4" />
          {/* Tilted solid brick being laid */}
          <path d="M27.5 14.5l8.5-4 2.2 4.6-8.5 4-2.2-4.6z" />
        </svg>
      )

    case 'inspection':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={base}>
          <rect x="11" y="8" width="26" height="32" rx="1" />
          <path d="M16 15l2 2 3.5-3.5M25 15.5h7" />
          <path d="M16 21.5l2 2 3.5-3.5M25 22h7" />
          <path d="M16 28l2 2 3.5-3.5M25 28.5h7" />
          <path d="M16 34.5l2 2 3.5-3.5M25 35h7" />
        </svg>
      )

    case 'conveyor':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={base}>
          {/* Heaped material & industrial cart on conveyor rail */}
          <path d="M13 19l4-5 5 2 5-3 6 4 2 2" />
          <path d="M10 19h28l-3.5 12h-21L10 19z" />
          <circle cx="17" cy="34.5" r="2.6" />
          <circle cx="31" cy="34.5" r="2.6" />
          <path d="M8 37.5h32M12 37.5v2.5M24 37.5v2.5M36 37.5v2.5" />
        </svg>
      )
  }
}

type DurationSpan = {
  label: string
  startCol: number // 1-based inclusive
  endCol: number // 1-based inclusive
}

/** Group consecutive steps sharing the same timing label into duration bracket spans. */
function buildDurationSpans(phase: WorkflowPhase): DurationSpan[] {
  const spans: DurationSpan[] = []
  for (let i = 0; i < phase.steps.length; i++) {
    const label = phase.steps[i].timing.trim() || phase.durationSummary.trim()
    if (!label) continue
    const prev = spans[spans.length - 1]
    if (prev && prev.label === label && prev.endCol === i) {
      prev.endCol = i + 1
    } else {
      spans.push({ label, startCol: i + 1, endCol: i + 1 })
    }
  }
  return spans
}

function HorizontalStepArrow() {
  return (
    <svg
      viewBox="0 0 28 12"
      fill="none"
      aria-hidden
      className="pointer-events-none h-3 w-5 shrink-0 text-muted-foreground/65 xl:w-6"
    >
      <path
        d="M1 6h24M21 2l4.5 4L21 10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function DurationBracket({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center px-1 pt-2">
      <div className="relative flex w-full items-center">
        <svg viewBox="0 0 8 8" className="size-2 shrink-0 text-muted-foreground" aria-hidden>
          <path d="M7 1L1 4l6 3z" fill="currentColor" />
        </svg>
        <div className="h-px flex-1 bg-muted-foreground/60" />
        <svg viewBox="0 0 8 8" className="size-2 shrink-0 text-muted-foreground" aria-hidden>
          <path d="M1 1l6 3-6 3z" fill="currentColor" />
        </svg>
      </div>
      <p className="mt-1.5 text-center text-[11px] font-semibold leading-snug tracking-[0.02em] text-foreground xl:text-xs">
        {label}
      </p>
    </div>
  )
}

function PhaseFlowchartBand({
  phase,
  phaseIndex,
}: {
  phase: WorkflowPhase
  phaseIndex: number
}) {
  const [highlightAlt, setHighlightAlt] = useState(false)
  const [hoveredStep, setHoveredStep] = useState<number | null>(null)

  const spans = buildDurationSpans(phase)
  const stepCount = phase.steps.length
  const altItems =
    phase.alternativeItems.length > 0
      ? phase.alternativeItems
      : phase.alternativeText
        ? [{ icon: 'robot' as WorkflowIconKey, title: phase.alternativeText }]
        : []

  const altIndices = phase.steps
    .map((s, idx) => (s.hasAlternative ? idx + 1 : -1))
    .filter((n) => n > 0)
  const altStartCol = altIndices.length > 0 ? Math.min(...altIndices) : 1
  const altEndCol = altIndices.length > 0 ? Math.max(...altIndices) : Math.max(1, stepCount)

  const isSideAlt = phase.alternativePosition === 'side' && altItems.length > 0
  const isAboveAlt = !isSideAlt && altItems.length > 0
  const activeAltHighlight =
    highlightAlt || (hoveredStep !== null && Boolean(phase.steps[hoveredStep]?.hasAlternative))

  const altBoxContent = (
    <div
      onMouseEnter={() => setHighlightAlt(true)}
      onMouseLeave={() => setHighlightAlt(false)}
      className={cn(
        'border-2 border-dashed transition-all duration-200',
        activeAltHighlight
          ? 'border-ember bg-surface shadow-sm'
          : 'border-foreground/35 bg-surface/55 hover:border-ember hover:bg-surface',
        isSideAlt ? 'flex h-full flex-col justify-between p-4' : 'p-4 xl:px-6 xl:py-4',
      )}
    >
      <p className="eyebrow text-ember-deep">{phase.alternativeLabel || '*) Alternative'}</p>

      <div
        className={cn(
          'mt-3',
          isSideAlt
            ? 'flex flex-1 flex-col items-center justify-center gap-4 text-center'
            : altItems.length >= 2
              ? 'grid grid-cols-2 gap-6'
              : 'flex justify-center',
        )}
      >
        {altItems.map((alt, idx) => (
          <div
            key={`${alt.title}-${idx}`}
            className="flex flex-col items-center gap-2 text-center"
          >
            <WorkflowIcon
              name={alt.icon}
              className={cn(
                'size-11',
                activeAltHighlight ? 'text-ember-deep' : 'text-foreground',
              )}
            />
            <p className="max-w-[230px] text-xs leading-snug text-foreground xl:text-[13px]">
              {alt.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="border border-border bg-card shadow-photo">
      {/* DESKTOP HORIZONTAL FLOWCHART (lg+) */}
      <div className="hidden lg:flex lg:items-stretch">
        {/* Left phase rail */}
        <div className="flex w-32 shrink-0 flex-col items-center justify-center border-r border-border bg-ink px-4 py-6 text-center text-ink-foreground xl:w-36">
          <span className="eyebrow text-ember-glow">
            {String(phaseIndex + 1).padStart(2, '0')}
          </span>
          <span aria-hidden className="my-2.5 h-px w-6 bg-ember" />
          <h3 className="text-base font-semibold tracking-[-0.01em] text-ink-foreground xl:text-lg">
            {phase.phaseTitle}
          </h3>
        </div>

        {/* Right diagram area */}
        <div className="min-w-0 flex-1 p-5 xl:p-7">
          {isSideAlt ? (
            <div className="grid grid-cols-[minmax(0,1fr)_185px] items-stretch gap-4 xl:grid-cols-[minmax(0,1fr)_210px] xl:gap-5">
              {/* Steps + duration bracket */}
              <div className="flex flex-col justify-center">
                <div
                  className="grid items-start gap-1"
                  style={{ gridTemplateColumns: `repeat(${Math.max(1, stepCount)}, minmax(0, 1fr))` }}
                >
                  {phase.steps.map((step, sIdx) => {
                    const isLinked = highlightAlt && step.hasAlternative
                    const isHovered = hoveredStep === sIdx
                    return (
                      <div key={`${step.title}-${sIdx}`} className="relative flex items-start">
                        <div
                          onMouseEnter={() => setHoveredStep(sIdx)}
                          onMouseLeave={() => setHoveredStep(null)}
                          className={cn(
                            'group flex w-full flex-col items-center border px-2 py-3 text-center transition-all duration-200',
                            isHovered || isLinked
                              ? 'border-ember bg-surface -translate-y-0.5'
                              : 'border-transparent hover:border-border hover:bg-surface/60',
                          )}
                        >
                          <WorkflowIcon
                            name={step.icon}
                            className={cn(
                              'size-10 xl:size-11',
                              isHovered || isLinked ? 'text-ember-deep' : 'text-foreground',
                            )}
                          />
                          <p className="mt-2.5 text-xs leading-snug text-foreground xl:text-[13px]">
                            {step.title}
                            {step.hasAlternative ? (
                              <span className="ml-0.5 font-semibold text-ember-deep">*</span>
                            ) : null}
                          </p>
                        </div>
                        {sIdx < stepCount - 1 ? (
                          <div className="pointer-events-none absolute top-6 -right-3 z-10 xl:-right-3.5">
                            <HorizontalStepArrow />
                          </div>
                        ) : null}
                      </div>
                    )
                  })}
                </div>

                {/* Duration brackets aligned to step columns */}
                {spans.length > 0 ? (
                  <div
                    className="mt-2 grid gap-1"
                    style={{
                      gridTemplateColumns: `repeat(${Math.max(1, stepCount)}, minmax(0, 1fr))`,
                    }}
                  >
                    {spans.map((span, idx) => (
                      <div
                        key={`${span.label}-${idx}`}
                        style={{ gridColumn: `${span.startCol} / ${span.endCol + 1}` }}
                      >
                        <DurationBracket label={span.label} />
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Right-side dashed Alternative box */}
              <div>{altBoxContent}</div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Top dashed Alternative box aligned directly above * steps */}
              {isAboveAlt ? (
                <div
                  className="grid gap-1"
                  style={{
                    gridTemplateColumns: `repeat(${Math.max(1, stepCount)}, minmax(0, 1fr))`,
                  }}
                >
                  <div style={{ gridColumn: `${altStartCol} / ${altEndCol + 1}` }}>
                    {altBoxContent}
                  </div>
                </div>
              ) : null}

              {/* Main horizontal steps row */}
              <div
                className="grid items-start gap-1"
                style={{
                  gridTemplateColumns: `repeat(${Math.max(1, stepCount)}, minmax(0, 1fr))`,
                }}
              >
                {phase.steps.map((step, sIdx) => {
                  const isLinked = highlightAlt && step.hasAlternative
                  const isHovered = hoveredStep === sIdx
                  return (
                    <div key={`${step.title}-${sIdx}`} className="relative flex items-start">
                      <div
                        onMouseEnter={() => setHoveredStep(sIdx)}
                        onMouseLeave={() => setHoveredStep(null)}
                        className={cn(
                          'group flex w-full flex-col items-center border px-1.5 py-3 text-center transition-all duration-200 xl:px-2',
                          isHovered || isLinked
                            ? 'border-ember bg-surface -translate-y-0.5'
                            : 'border-transparent hover:border-border hover:bg-surface/60',
                        )}
                      >
                        <WorkflowIcon
                          name={step.icon}
                          className={cn(
                            'size-10 xl:size-11',
                            isHovered || isLinked ? 'text-ember-deep' : 'text-foreground',
                          )}
                        />
                        <p className="mt-2.5 text-[11.5px] leading-snug text-foreground xl:text-[12.5px]">
                          {step.title}
                          {step.hasAlternative ? (
                            <span className="ml-0.5 font-semibold text-ember-deep">*</span>
                          ) : null}
                        </p>
                      </div>
                      {sIdx < stepCount - 1 ? (
                        <div className="pointer-events-none absolute top-6 -right-3 z-10 xl:-right-3.5">
                          <HorizontalStepArrow />
                        </div>
                      ) : null}
                    </div>
                  )
                })}
              </div>

              {/* Duration brackets aligned precisely to step columns */}
              {spans.length > 0 ? (
                <div
                  className="grid gap-1"
                  style={{
                    gridTemplateColumns: `repeat(${Math.max(1, stepCount)}, minmax(0, 1fr))`,
                  }}
                >
                  {spans.map((span, idx) => (
                    <div
                      key={`${span.label}-${idx}`}
                      style={{ gridColumn: `${span.startCol} / ${span.endCol + 1}` }}
                    >
                      <DurationBracket label={span.label} />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>

      {/* MOBILE / TABLET VERTICAL FLOWCHART (< lg) */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between border-b border-border bg-ink px-5 py-4 text-ink-foreground">
          <div className="flex items-center gap-3">
            <span className="eyebrow text-ember-glow">
              {String(phaseIndex + 1).padStart(2, '0')}
            </span>
            <h3 className="text-base font-semibold text-ink-foreground">{phase.phaseTitle}</h3>
          </div>
          <span className="text-xs text-ink-muted tabular-nums">
            {stepCount} steps
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="space-y-5">
            {spans.length > 0
              ? spans.map((span, spanIdx) => {
                  const groupSteps = phase.steps.slice(span.startCol - 1, span.endCol)
                  return (
                    <div key={`${span.label}-${spanIdx}`} className="space-y-2.5">
                      <div className="inline-flex items-center gap-2 border border-border bg-surface px-3 py-1">
                        <span aria-hidden className="size-1.5 rounded-full bg-ember" />
                        <span className="text-xs font-semibold text-foreground">{span.label}</span>
                      </div>

                      <ol className="space-y-2">
                        {groupSteps.map((step, localIdx) => {
                          const globalIdx = span.startCol - 1 + localIdx
                          return (
                            <li key={`${step.title}-${globalIdx}`}>
                              <div className="flex items-center gap-4 border border-border bg-surface/35 px-4 py-3 transition-colors hover:border-ember hover:bg-surface">
                                <WorkflowIcon name={step.icon} className="size-9 text-foreground" />
                                <div className="min-w-0 flex-1">
                                  <span className="text-[11px] font-semibold tracking-[0.06em] text-ember-deep uppercase tabular-nums">
                                    {String(globalIdx + 1).padStart(2, '0')}
                                  </span>
                                  <p className="text-sm font-medium leading-snug text-foreground">
                                    {step.title}
                                    {step.hasAlternative ? (
                                      <span className="ml-0.5 font-semibold text-ember-deep">
                                        *
                                      </span>
                                    ) : null}
                                  </p>
                                </div>
                              </div>
                              {globalIdx < stepCount - 1 ? (
                                <div className="flex justify-center py-0.5 text-muted-foreground/60">
                                  <svg viewBox="0 0 12 16" fill="none" className="h-3.5 w-3" aria-hidden>
                                    <path
                                      d="M6 1v12M2.5 10L6 13.5 9.5 10"
                                      stroke="currentColor"
                                      strokeWidth="1.4"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </div>
                              ) : null}
                            </li>
                          )
                        })}
                      </ol>
                    </div>
                  )
                })
              : null}
          </div>

          {altItems.length > 0 ? (
            <div className="mt-6 border-2 border-dashed border-ember/65 bg-surface/65 p-4 sm:p-5">
              <p className="eyebrow text-ember-deep">
                {phase.alternativeLabel || '*) Alternative'}
              </p>
              <div className="mt-3.5 grid gap-4 sm:grid-cols-2">
                {altItems.map((alt, idx) => (
                  <div
                    key={`${alt.title}-${idx}`}
                    className="flex items-center gap-3.5 border border-border/70 bg-card px-3.5 py-3"
                  >
                    <WorkflowIcon name={alt.icon} className="size-9 text-ember-deep" />
                    <p className="text-sm leading-snug text-foreground">{alt.title}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export function WorkflowDiagram({
  phases,
  mode = 'full',
  fullWorkflowHref = '/services#workflow',
  fullWorkflowLabel,
}: {
  phases: WorkflowPhase[]
  mode?: 'full' | 'summary'
  fullWorkflowHref?: string
  fullWorkflowLabel?: string
}) {
  if (phases.length === 0) return null

  if (mode === 'summary') {
    return (
      <div className="mt-10 lg:mt-14">
        <div className="grid gap-6 lg:grid-cols-2">
          {phases.map((phase, idx) => {
            const spans = buildDurationSpans(phase)
            const altItems =
              phase.alternativeItems.length > 0
                ? phase.alternativeItems
                : phase.alternativeText
                  ? [{ icon: 'robot' as WorkflowIconKey, title: phase.alternativeText }]
                  : []

            return (
              <div
                key={`${phase.phaseTitle}-${idx}`}
                className="flex h-full flex-col border border-border border-t-2 border-t-ember bg-card p-6 shadow-photo sm:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
                  <div>
                    <Eyebrow>{String(idx + 1).padStart(2, '0')}</Eyebrow>
                    <h3 className="title-card mt-2">{phase.phaseTitle}</h3>
                  </div>
                  {phase.durationSummary ? (
                    <span className="text-xs font-medium text-muted-foreground">
                      {phase.durationSummary}
                    </span>
                  ) : null}
                </div>

                <ol className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {phase.steps.map((step, sIdx) => (
                    <li
                      key={`${step.title}-${sIdx}`}
                      className="flex items-center gap-3 border border-border bg-surface/45 px-3 py-2.5 transition-colors hover:border-ember hover:bg-surface"
                    >
                      <WorkflowIcon name={step.icon} className="size-7 text-foreground" />
                      <span className="min-w-0 text-xs font-medium leading-snug text-foreground">
                        {step.title}
                        {step.hasAlternative ? (
                          <span className="ml-0.5 font-semibold text-ember-deep">*</span>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ol>

                {spans.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {spans.map((span, sIdx) => (
                      <span
                        key={`${span.label}-${sIdx}`}
                        className="border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-muted-foreground"
                      >
                        {span.label}
                      </span>
                    ))}
                  </div>
                ) : null}

                {altItems.length > 0 ? (
                  <div className="mt-auto pt-5">
                    <div className="border border-dashed border-ember/65 bg-surface/65 p-3.5">
                      <p className="eyebrow text-ember-deep">
                        {phase.alternativeLabel || '*) Alternative'}
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground">
                        {altItems.map((alt, aIdx) => (
                          <li key={`${alt.title}-${aIdx}`} className="flex items-center gap-2.5">
                            <WorkflowIcon name={alt.icon} className="size-6 text-ember-deep" />
                            <span>{alt.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : null}
              </div>
            )
          })}
        </div>

        {fullWorkflowLabel ? (
          <div className="mt-8">
            <Link href={fullWorkflowHref} className={buttonOutline}>
              {fullWorkflowLabel} <Arrow />
            </Link>
          </div>
        ) : null}
      </div>
    )
  }

  return (
    <div className="mt-10 space-y-6 lg:mt-14">
      {phases.map((phase, idx) => (
        <PhaseFlowchartBand key={`${phase.phaseTitle}-${idx}`} phase={phase} phaseIndex={idx} />
      ))}
    </div>
  )
}
