'use client'

import { geoMercator, geoPath } from 'd3-geo'
import type { Feature, FeatureCollection, Geometry } from 'geojson'
import { MapPin, X } from 'lucide-react'
import { useMemo, useState } from 'react'

import indonesiaGeoRaw from '@/data/indonesia-geo.json'
import type { SiteContent } from '@/lib/content'
import { cn } from '@/lib/utils'
import { Eyebrow, StatGrid } from './parts'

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
      // Southern Java coast (e.g. Cilacap) nudges south into Indian Ocean
      initDy = 26
    } else if (plant.latitude > 3) {
      // Northern tip of Sumatra (Aceh) nudges north
      initDy = -24
    } else if (plant.longitude < 105 && plant.latitude < -0.5) {
      // West/South Sumatra nudges southwest
      initDx = -22
      initDy = 12
    } else if (plant.longitude > 117) {
      // Sulawesi nudges northeast
      initDx = 20
      initDy = -18
    } else if (plant.longitude < 106.5 && plant.latitude < -6.5) {
      // Western Banten tip (Cemindo Bayah) nudges southwest
      initDx = -26
      initDy = 24
    } else if (plant.longitude > 111.7 && plant.latitude < -6.84) {
      // SI Tuban nudges southeast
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

  const mapPanel = (
    <div className="space-y-5">
      <div className="overflow-hidden border border-border bg-card shadow-photo">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-5 py-3">
          {mapTitle ? <p className="eyebrow text-muted-foreground">{mapTitle}</p> : <span />}
          {!useManualImage ? (
            <div
              role="group"
              aria-label="Cakupan tampilan peta Indonesia"
              className="inline-flex border border-border bg-card text-[11px] font-semibold tracking-[0.08em] uppercase"
            >
              <button
                type="button"
                onClick={() => setScope('focus')}
                aria-pressed={scope === 'focus'}
                className={cn(
                  'cursor-pointer px-3 py-1.5 transition-colors',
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
                  'cursor-pointer border-l border-border px-3 py-1.5 transition-colors',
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
          <div className="p-4 sm:p-6">
            <img
              src={mapImage}
              alt={mapTitle || 'Indonesia Cement Plants Map'}
              loading="lazy"
              className="h-auto w-full object-contain"
            />
          </div>
        ) : (
          <div className="relative bg-surface/40">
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
                {/* Subtle surrounding landmasses for geographic context */}
                {neighborPaths.map((n) => (
                  <path
                    key={n.id}
                    d={n.d}
                    className="fill-border/55 stroke-card"
                    strokeWidth={0.75}
                  />
                ))}

                {/* Official Natural Earth 50m Indonesia archipelago */}
                {indonesiaPath ? (
                  <path
                    d={indonesiaPath}
                    className="fill-muted-foreground/30 stroke-card transition-colors"
                    strokeWidth={0.95}
                  />
                ) : null}

                {/* Leader lines & anchor dots */}
                {orderedPins.map((pin) => {
                  const isActive = activeIndex === pin.index
                  const isDimmed = activeIndex !== null && !isActive
                  return (
                    <g
                      key={`pin-${pin.index}`}
                      className={cn(
                        'cursor-pointer transition-opacity duration-200',
                        isDimmed && 'opacity-50',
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
                            'transition-colors',
                            isActive ? 'stroke-ember-deep' : 'stroke-ink/60',
                          )}
                          strokeWidth={isActive ? 1.8 : 1.1}
                        />
                      ) : null}

                      {isActive ? (
                        <circle
                          cx={round(pin.dotX)}
                          cy={round(pin.dotY)}
                          r={8}
                          className="fill-ember/25"
                        />
                      ) : null}

                      <circle
                        cx={round(pin.dotX)}
                        cy={round(pin.dotY)}
                        r={isActive ? 4.2 : 3.1}
                        className={cn(
                          'stroke-card transition-all',
                          isActive ? 'fill-ember-deep' : 'fill-ink',
                        )}
                        strokeWidth={1.2}
                      />

                      <circle
                        cx={round(pin.badgeX)}
                        cy={round(pin.badgeY)}
                        r={isActive ? 13 : 10.5}
                        className={cn(
                          'stroke-card transition-all duration-150',
                          isActive ? 'fill-ember-deep' : 'fill-ink',
                        )}
                        strokeWidth={1.6}
                      />

                      <text
                        x={round(pin.badgeX)}
                        y={round(pin.badgeY + 0.5)}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="pointer-events-none fill-ink-foreground font-semibold tabular-nums"
                        fontSize={isActive ? 11.5 : 10}
                      >
                        {pin.displayNumber}
                      </text>
                    </g>
                  )
                })}
              </g>
            </svg>

            {/* Interactive detail bar (works smoothly on both desktop hover & mobile tap) */}
            <div className="border-t border-border bg-card px-5 py-3.5">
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
                      <p className="mt-1.5 text-sm leading-snug text-muted-foreground">
                        {activePlant.note}
                      </p>
                    ) : null}
                    {typeof activePlant.latitude === 'number' &&
                    typeof activePlant.longitude === 'number' ? (
                      <p className="mt-1 text-[11px] tracking-[0.04em] text-muted-foreground/80 tabular-nums">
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

      {highlight ? (
        <div className="border border-border bg-ink px-6 py-5 text-ink-foreground">
          <p className="copy-card text-ink-foreground/90">{highlight}</p>
        </div>
      ) : null}
    </div>
  )

  const listAndStatsPanel = (
    <div className="space-y-6">
      {stats.length > 0 ? <StatGrid stats={stats} /> : null}

      {plants.length > 0 ? (
        <div className="border border-border bg-card p-6 sm:p-7">
          {plantsTitle ? <Eyebrow>{plantsTitle}</Eyebrow> : null}
          <ol
            className={cn(
              'mt-5 grid gap-x-4 gap-y-1.5',
              layout === 'side' ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3',
            )}
          >
            {plants.map((plant, idx) => {
              const isActive = activeIndex === idx
              const isSelected = selectedIndex === idx
              return (
                <li key={`${plant.name}-${idx}`}>
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={() => handleTogglePlant(idx)}
                    aria-pressed={isSelected}
                    className={cn(
                      'flex w-full cursor-pointer items-baseline gap-2.5 border px-2.5 py-2 text-left text-sm transition-colors',
                      isActive
                        ? 'border-ember bg-surface text-foreground'
                        : 'border-transparent text-foreground hover:border-border hover:bg-surface/60',
                    )}
                  >
                    <span
                      className={cn(
                        'inline-flex size-5 shrink-0 items-center justify-center text-xs font-semibold tabular-nums transition-colors',
                        isActive
                          ? 'bg-ember-deep text-ember-foreground'
                          : 'bg-surface text-ember-deep',
                      )}
                    >
                      {idx + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">{plant.name}</span>
                      {plant.region ? (
                        <span className="block text-xs text-muted-foreground">{plant.region}</span>
                      ) : null}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      ) : null}
    </div>
  )

  if (layout === 'top') {
    return (
      <div className="mt-10 space-y-8 lg:mt-14">
        {listAndStatsPanel}
        {mapPanel}
      </div>
    )
  }

  if (layout === 'bottom') {
    return (
      <div className="mt-10 space-y-8 lg:mt-14">
        {mapPanel}
        {listAndStatsPanel}
      </div>
    )
  }

  return (
    <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[1.25fr_1fr] lg:items-start lg:gap-12">
      {mapPanel}
      {listAndStatsPanel}
    </div>
  )
}
