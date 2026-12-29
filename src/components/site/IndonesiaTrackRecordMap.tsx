'use client'

import { geoMercator, geoPath } from 'd3-geo'
import type { Feature, FeatureCollection, Geometry } from 'geojson'
import { MapPin, X } from 'lucide-react'
import { useMemo, useState } from 'react'

import indonesiaGeoRaw from '@/data/indonesia-geo.json'
import type { SiteContent } from '@/lib/content'
import { cn } from '@/lib/utils'
import { Eyebrow } from './parts'
import { RollingNumber } from './RollingNumber'

type Plant = SiteContent['about']['trackRecordPlants'][number]
type TrackRecordStat = SiteContent['about']['trackRecordStats'][number]

const GEO_COLLECTION = indonesiaGeoRaw as unknown as FeatureCollection<
  Geometry,
  { name?: string }
>

const INDONESIA_FEATURE = GEO_COLLECTION.features.find(
  (f) => String(f.id) === '360',
) as Feature<Geometry, { name?: string }> | undefined

const NEIGHBOR_FEATURES = GEO_COLLECTION.features.filter((f) => String(f.id) !== '360')

const SVG_W = 920
const SVG_H = 490
const PAD = 28

/** Deterministic 2-decimal rounding to avoid server/client floating-point hydration drift. */
const round = (n: number): number => Math.round(n * 100) / 100 || 0

type ProjectedPin = {
  index: number
  displayNumber: number
  plant: Plant
  dotX: number
  dotY: number
  badgeX: number
  badgeY: number
  hasLeader: boolean
}

function formatCoord(lat: number, lng: number): string {
  const latDir = lat >= 0 ? 'N' : 'S'
  const lngDir = lng >= 0 ? 'E' : 'W'
  return `${Math.abs(lat).toFixed(2)}°${latDir}, ${Math.abs(lng).toFixed(2)}°${lngDir}`
}

/** Deterministic collision-free badge placement around exact geographic coordinates. */
function computePinLayout(
  plants: Plant[],
  project: (coords: [number, number]) => [number, number] | null,
): ProjectedPin[] {
  const items: ProjectedPin[] = []

  for (let i = 0; i < plants.length; i++) {
    const plant = plants[i]
    if (
      typeof plant.latitude !== 'number' ||
      typeof plant.longitude !== 'number' ||
      Number.isNaN(plant.latitude) ||
      Number.isNaN(plant.longitude)
    ) {
      continue
    }
    const pt = project([plant.longitude, plant.latitude])
    if (!pt) continue

    // Initial directional nudge so Java's north/south coast pins separate cleanly into open water
    let initDx = 0
    let initDy = -22
    if (plant.latitude < -7.2) {
      initDy = 26
    } else if (plant.latitude > 3) {
      initDy = -24
    } else if (plant.longitude < 105 && plant.latitude < -0.5) {
      initDx = -22
      initDy = 12
    } else if (plant.longitude > 117) {
      initDx = 20
      initDy = -18
    } else if (plant.longitude < 106.5 && plant.latitude < -6.5) {
      initDx = -26
      initDy = 24
    } else if (plant.longitude > 111.7 && plant.latitude < -6.84) {
      initDx = 16
      initDy = 24
    }

    const dotX = round(pt[0])
    const dotY = round(pt[1])

    items.push({
      index: i,
      displayNumber: i + 1,
      plant,
      dotX,
      dotY,
      badgeX: round(dotX + initDx),
      badgeY: round(dotY + initDy),
      hasLeader: true,
    })
  }

  // Iterative pairwise repulsion + mild spring back toward anchor
  const MIN_DIST = 28
  for (let iter = 0; iter < 90; iter++) {
    for (let a = 0; a < items.length; a++) {
      for (let b = a + 1; b < items.length; b++) {
        const pa = items[a]
        const pb = items[b]
        let dx = pb.badgeX - pa.badgeX
        let dy = pb.badgeY - pa.badgeY
        let dist = Math.hypot(dx, dy)
        if (dist < 0.01) {
          dx = a % 2 === 0 ? 1 : -1
          dy = -1
          dist = Math.SQRT2
        }
        if (dist < MIN_DIST) {
          const push = (MIN_DIST - dist) * 0.55
          const ux = dx / dist
          const uy = dy / dist
          pa.badgeX -= ux * push
          pa.badgeY -= uy * push
          pb.badgeX += ux * push
          pb.badgeY += uy * push
        }
      }
    }

    // Keep badges tethered reasonably near their dot and inside SVG bounds
    for (const p of items) {
      const dx = p.badgeX - p.dotX
      const dy = p.badgeY - p.dotY
      const dist = Math.hypot(dx, dy)
      if (dist > 54) {
        p.badgeX = p.dotX + (dx / dist) * 54
        p.badgeY = p.dotY + (dy / dist) * 54
      }
      p.badgeX = round(Math.max(PAD, Math.min(SVG_W - PAD, p.badgeX)))
      p.badgeY = round(Math.max(PAD, Math.min(SVG_H - PAD, p.badgeY)))
    }
  }

  for (const p of items) {
    p.dotX = round(p.dotX)
    p.dotY = round(p.dotY)
    p.badgeX = round(p.badgeX)
    p.badgeY = round(p.badgeY)
    p.hasLeader = Math.hypot(p.badgeX - p.dotX, p.badgeY - p.dotY) > 13
  }

  return items
}

export function IndonesiaTrackRecordMap({
  mapTitle,
  mapMode,
  layout,
  mapImage,
  plantsTitle,
  plants,
  stats,
  highlight,
}: {
  mapTitle: string
  mapMode: 'svg' | 'image'
  layout: 'side' | 'bottom' | 'top'
  mapImage: string
  plantsTitle: string
  plants: Plant[]
  stats: TrackRecordStat[]
  highlight: string
}) {
  const hasEasternPin = useMemo(
    () => plants.some((p) => typeof p.longitude === 'number' && p.longitude > 125),
    [plants],
  )
  const [scope, setScope] = useState<'focus' | 'full'>(hasEasternPin ? 'full' : 'focus')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const activeIndex = hoveredIndex ?? selectedIndex
  const activePlant = activeIndex !== null ? plants[activeIndex] ?? null : null
  const useManualImage = mapMode === 'image' && Boolean(mapImage)

  const { indonesiaPath, neighborPaths, pins } = useMemo(() => {
    const focusExtent: GeoJSON.Feature = {
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'LineString',
        coordinates:
          scope === 'full'
            ? [
                [94.5, 6.2],
                [141.4, -11.2],
              ]
            : [
                [94.4, 6.2],
                [124.2, -10.8],
              ],
      },
    }

    const projection = geoMercator().fitExtent(
      [
        [20, 20],
        [SVG_W - 20, SVG_H - 20],
      ],
      focusExtent,
    )
    const pathGen = geoPath(projection).digits(2)

    return {
      indonesiaPath: INDONESIA_FEATURE ? (pathGen(INDONESIA_FEATURE) ?? '') : '',
      neighborPaths: NEIGHBOR_FEATURES.map((feat) => ({
        id: String(feat.id ?? feat.properties?.name ?? ''),
        d: pathGen(feat) ?? '',
      })).filter((n) => n.d),
      pins: computePinLayout(plants, (coords) => projection(coords)),
    }
  }, [plants, scope])

  const activePin = useMemo(
    () => (activeIndex !== null ? pins.find((p) => p.index === activeIndex) ?? null : null),
    [pins, activeIndex],
  )

  const orderedPins = useMemo(() => {
    if (activeIndex === null) return pins
    return [
      ...pins.filter((p) => p.index !== activeIndex),
      ...pins.filter((p) => p.index === activeIndex),
    ]
  }, [pins, activeIndex])

  const handleTogglePlant = (idx: number) => {
    setSelectedIndex((prev) => (prev === idx ? null : idx))
  }

  // Compute safe floating tooltip anchor inside the SVG frame so it never clips on edges
  const tooltipPosition = useMemo(() => {
    if (!activePin) return null
    const pctX = round((activePin.badgeX / SVG_W) * 100)
    const pctY = round((activePin.badgeY / SVG_H) * 100)
    const placeBelow = pctY < 45
    const alignClass =
      pctX < 25 ? 'left-3' : pctX > 75 ? 'right-3' : '-translate-x-1/2'
    const leftStyle = pctX >= 25 && pctX <= 75 ? `${pctX}%` : undefined
    const verticalStyle = placeBelow
      ? { top: `min(calc(${pctY}% + 18px), calc(100% - 110px))` }
      : { bottom: `min(calc(${round(100 - pctY)}% + 18px), calc(100% - 110px))` }

    return { alignClass, leftStyle, verticalStyle }
  }, [activePin])

  const topStatsBlock =
    stats.length > 0 || highlight ? (
      <div className="w-full min-w-0 space-y-4">
        {stats.length > 0 ? (
          <dl className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex min-w-0 flex-col border border-border border-t-2 border-t-ember bg-card px-5 py-5"
              >
                <dd className="text-2xl font-medium tracking-[-0.02em] sm:text-[1.75rem]">
                  <RollingNumber value={s.value} />
                </dd>
                <dt className="mt-1 text-sm leading-snug text-muted-foreground">{s.label}</dt>
              </div>
            ))}
          </dl>
        ) : null}

        {highlight ? (
          <div className="w-full min-w-0 border border-border bg-ink px-5 py-4 text-ink-foreground sm:px-7 sm:py-5">
            <p className="copy-card text-ink-foreground/90">{highlight}</p>
          </div>
        ) : null}
      </div>
    ) : null

  const mapCard = (
    <div className="flex h-full w-full min-w-0 flex-col overflow-hidden border border-border bg-card shadow-photo">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3 sm:px-5">
        {mapTitle ? <p className="eyebrow min-w-0 text-muted-foreground">{mapTitle}</p> : <span />}
        {!useManualImage ? (
          <div
            role="group"
            aria-label="Cakupan tampilan peta Indonesia"
            className="inline-flex max-w-full shrink-0 border border-border bg-card text-[10px] font-semibold tracking-[0.07em] uppercase sm:text-[11px]"
          >
            <button
              type="button"
              onClick={() => setScope('focus')}
              aria-pressed={scope === 'focus'}
              className={cn(
                'cursor-pointer px-2.5 py-1.5 transition-colors sm:px-3',
                scope === 'focus'
                  ? 'bg-ember-deep text-ember-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              Sumatra – Sulawesi
            </button>
            <button
              type="button"
              onClick={() => setScope('full')}
              aria-pressed={scope === 'full'}
              className={cn(
                'cursor-pointer border-l border-border px-2.5 py-1.5 transition-colors sm:px-3',
                scope === 'full'
                  ? 'bg-ember-deep text-ember-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              Full Indonesia
            </button>
          </div>
        ) : null}
      </div>

      {useManualImage ? (
        <div className="flex flex-1 items-center justify-center p-4 sm:p-6">
          <img
            src={mapImage}
            alt={mapTitle || 'Indonesia Cement Plants Map'}
            loading="lazy"
            className="h-auto w-full object-contain"
          />
        </div>
      ) : (
        <div className="flex flex-1 flex-col">
          {/* Clean flat theme-harmonized sea canvas */}
          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden"
            style={{
              backgroundColor: 'color-mix(in oklch, var(--ember) 7%, var(--surface))',
            }}
          >
            <svg
              viewBox={`0 0 ${SVG_W} ${SVG_H}`}
              role="img"
              aria-label={mapTitle || 'Interactive map of Indonesian cement plants'}
              className="block h-auto w-full select-none"
              onClick={() => setSelectedIndex(null)}
            >
              <defs>
                <clipPath id="indonesia-map-clip">
                  <rect x="0" y="0" width={SVG_W} height={SVG_H} />
                </clipPath>
              </defs>

              <g clipPath="url(#indonesia-map-clip)">
                {/* Subtle surrounding landmasses for geographic context (flat, theme-derived) */}
                {neighborPaths.map((n) => (
                  <path
                    key={n.id}
                    d={n.d}
                    style={{
                      fill: 'color-mix(in oklch, var(--ink) 12%, var(--card))',
                      stroke: 'var(--card)',
                    }}
                    strokeWidth={0.8}
                  />
                ))}

                {/* Official Natural Earth 50m Indonesia archipelago with crisp flat contrast */}
                {indonesiaPath ? (
                  <path
                    d={indonesiaPath}
                    style={{
                      fill: 'color-mix(in oklch, var(--ink) 32%, var(--card))',
                      stroke: 'var(--card)',
                    }}
                    strokeWidth={1.05}
                  />
                ) : null}

                {/* Leader lines, anchor dots & theme-colored numbered pins */}
                {orderedPins.map((pin) => {
                  const isActive = activeIndex === pin.index
                  const isDimmed = activeIndex !== null && !isActive
                  return (
                    <g
                      key={`pin-${pin.index}`}
                      className={cn(
                        'cursor-pointer transition-opacity duration-200',
                        isDimmed && 'opacity-45',
                      )}
                      role="button"
                      tabIndex={0}
                      aria-label={`${pin.displayNumber}. ${pin.plant.name}${pin.plant.region ? ` — ${pin.plant.region}` : ''}`}
                      aria-pressed={selectedIndex === pin.index}
                      onMouseEnter={() => setHoveredIndex(pin.index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onFocus={() => setHoveredIndex(pin.index)}
                      onBlur={() => setHoveredIndex(null)}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleTogglePlant(pin.index)
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          handleTogglePlant(pin.index)
                        }
                      }}
                    >
                      {pin.hasLeader ? (
                        <line
                          x1={round(pin.dotX)}
                          y1={round(pin.dotY)}
                          x2={round(pin.badgeX)}
                          y2={round(pin.badgeY)}
                          className={cn(
                            'transition-colors duration-150',
                            isActive ? 'stroke-ember' : 'stroke-ember-deep/70',
                          )}
                          strokeWidth={isActive ? 2 : 1.15}
                        />
                      ) : null}

                      {/* Soft active halo on exact coordinate dot */}
                      {isActive ? (
                        <circle
                          cx={round(pin.dotX)}
                          cy={round(pin.dotY)}
                          r={9}
                          className="fill-ember/25"
                        />
                      ) : null}

                      <circle
                        cx={round(pin.dotX)}
                        cy={round(pin.dotY)}
                        r={isActive ? 4.4 : 3.2}
                        className={cn(
                          'stroke-card transition-all duration-150',
                          isActive ? 'fill-ember' : 'fill-ember-deep',
                        )}
                        strokeWidth={1.3}
                      />

                      {/* Soft active outer ring around numbered pin */}
                      {isActive ? (
                        <circle
                          cx={round(pin.badgeX)}
                          cy={round(pin.badgeY)}
                          r={17}
                          className="fill-ember/20"
                        />
                      ) : null}

                      <circle
                        cx={round(pin.badgeX)}
                        cy={round(pin.badgeY)}
                        r={isActive ? 13 : 10.5}
                        className={cn(
                          'transition-all duration-150',
                          isActive
                            ? 'fill-ember stroke-card'
                            : 'fill-ember-deep stroke-card',
                        )}
                        strokeWidth={isActive ? 2.2 : 1.6}
                      />

                      <text
                        x={round(pin.badgeX)}
                        y={round(pin.badgeY + 0.5)}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="pointer-events-none fill-ember-foreground font-semibold tabular-nums"
                        fontSize={isActive ? 11.5 : 10}
                      >
                        {pin.displayNumber}
                      </text>
                    </g>
                  )
                })}
              </g>
            </svg>

            {/* Floating tooltip on hover / tap (desktop & tablet; clamped inside frame) */}
            {activePlant && activeIndex !== null && tooltipPosition ? (
              <div
                role="status"
                aria-live="polite"
                onClick={(e) => e.stopPropagation()}
                style={{
                  ...(tooltipPosition.leftStyle ? { left: tooltipPosition.leftStyle } : {}),
                  ...tooltipPosition.verticalStyle,
                }}
                className={cn(
                  'pointer-events-auto absolute z-20 hidden w-[265px] max-w-[calc(100%-1.5rem)] border border-border border-t-2 border-t-ember bg-card/95 p-3.5 shadow-lg backdrop-blur-xs transition-opacity duration-150 sm:block',
                  tooltipPosition.alignClass,
                )}
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex size-5 shrink-0 items-center justify-center bg-ember-deep text-[11px] font-semibold text-ember-foreground tabular-nums">
                        {activeIndex + 1}
                      </span>
                      <p className="truncate text-sm font-semibold text-foreground">
                        {activePlant.name}
                      </p>
                    </div>
                    {activePlant.region ? (
                      <p className="mt-1 text-[11px] font-medium tracking-[0.04em] text-ember-deep uppercase">
                        {activePlant.region}
                      </p>
                    ) : null}
                    {activePlant.note ? (
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        {activePlant.note}
                      </p>
                    ) : null}
                    {typeof activePlant.latitude === 'number' &&
                    typeof activePlant.longitude === 'number' ? (
                      <p className="mt-1.5 text-[10px] tracking-[0.04em] text-muted-foreground/80 tabular-nums">
                        {formatCoord(activePlant.latitude, activePlant.longitude)}
                      </p>
                    ) : null}
                  </div>
                  {selectedIndex !== null ? (
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(null)}
                      aria-label="Tutup tooltip pabrik"
                      className="shrink-0 cursor-pointer border border-border p-1 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                    >
                      <X className="size-3" aria-hidden />
                    </button>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>

          {/* Interactive status / detail bar (always clean on mobile 360px+ & synchronized with desktop) */}
          <div className="shrink-0 border-t border-border bg-card px-4 py-3.5 sm:px-5">
            {activePlant && activeIndex !== null ? (
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex size-6 shrink-0 items-center justify-center bg-ember-deep text-xs font-semibold text-ember-foreground tabular-nums">
                      {activeIndex + 1}
                    </span>
                    <p className="text-sm font-semibold text-foreground">{activePlant.name}</p>
                    {activePlant.region ? (
                      <span className="text-xs text-muted-foreground">
                        · {activePlant.region}
                      </span>
                    ) : null}
                  </div>
                  {activePlant.note ? (
                    <p className="mt-1.5 text-sm leading-snug text-muted-foreground sm:hidden">
                      {activePlant.note}
                    </p>
                  ) : null}
                  {typeof activePlant.latitude === 'number' &&
                  typeof activePlant.longitude === 'number' ? (
                    <p className="mt-1 text-[11px] tracking-[0.04em] text-muted-foreground/80 tabular-nums sm:hidden">
                      {formatCoord(activePlant.latitude, activePlant.longitude)}
                    </p>
                  ) : null}
                </div>
                {selectedIndex !== null ? (
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Tutup detail pabrik"
                    className="shrink-0 cursor-pointer border border-border p-1.5 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                  >
                    <X className="size-3.5" aria-hidden />
                  </button>
                ) : null}
              </div>
            ) : (
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="size-3.5 shrink-0 text-ember-deep" aria-hidden />
                <span>
                  Hover or tap any numbered pin or plant name to inspect location details.
                </span>
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )

  const plantsListCard =
    plants.length > 0 ? (
      <div className="flex h-full w-full min-w-0 flex-col border border-border bg-card p-5 sm:p-6">
        {plantsTitle ? <Eyebrow>{plantsTitle}</Eyebrow> : null}
        <ol
          className={cn(
            'mt-4 grid flex-1 content-start gap-x-3 gap-y-1.5',
            layout === 'side'
              ? 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
          )}
        >
          {plants.map((plant, idx) => {
            const isActive = activeIndex === idx
            const isSelected = selectedIndex === idx
            return (
              <li key={`${plant.name}-${idx}`} className="min-w-0">
                <button
                  type="button"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => handleTogglePlant(idx)}
                  aria-pressed={isSelected}
                  className={cn(
                    'flex w-full min-w-0 cursor-pointer items-baseline gap-2.5 border px-2.5 py-2 text-left text-sm transition-colors',
                    isActive
                      ? 'border-ember bg-surface text-foreground'
                      : 'border-transparent text-foreground hover:border-border hover:bg-surface/60',
                  )}
                >
                  <span
                    className={cn(
                      'inline-flex size-5 shrink-0 items-center justify-center text-xs font-semibold tabular-nums transition-colors',
                      isActive
                        ? 'bg-ember text-ember-foreground'
                        : 'bg-surface text-ember-deep',
                    )}
                  >
                    {idx + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block leading-snug font-medium">{plant.name}</span>
                    {plant.region ? (
                      <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                        {plant.region}
                      </span>
                    ) : null}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    ) : null

  return (
    <div className="mt-10 w-full min-w-0 space-y-6 lg:mt-14 lg:space-y-8">
      {/* Blok Atas: 4 kartu statistik full-width + highlight gelap full-width */}
      {topStatsBlock}

      {/* Blok Bawah: Peta & Daftar Pabrik selalu berdekatan, mengikuti pilihan tata letak CMS */}
      {layout === 'top' ? (
        <div className="flex w-full min-w-0 flex-col gap-6">
          {plantsListCard}
          {mapCard}
        </div>
      ) : layout === 'bottom' ? (
        <div className="flex w-full min-w-0 flex-col gap-6">
          {mapCard}
          {plantsListCard}
        </div>
      ) : (
        <div className="grid w-full min-w-0 grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className={cn('min-w-0', plantsListCard ? 'lg:col-span-7' : 'lg:col-span-12')}>
            {mapCard}
          </div>
          {plantsListCard ? <div className="min-w-0 lg:col-span-5">{plantsListCard}</div> : null}
        </div>
      )}
    </div>
  )
}
