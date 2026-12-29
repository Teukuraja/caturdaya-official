'use client'

import * as DialogPrimitive from '@radix-ui/react-dialog'
import { ArrowRight, CornerDownLeft, Search } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'

import { DialogOverlay, DialogPortal, DialogTitle } from '@/components/ui/dialog'
import type { SiteContent } from '@/lib/content'
import { cn } from '@/lib/utils'

type Path =
  | '/'
  | '/about'
  | '/services'
  | '/products'
  | '/projects'
  | '/partners'
  | '/contact'
  | '/downloads'
type Entry = { to: Path; title: string; text: string }

const hintKey =
  'inline-flex h-6 min-w-8 items-center justify-center border border-ink-foreground/30 bg-ink-foreground/10 px-1.5 text-[11px] font-semibold text-ink-foreground'

/** Search window over the whole site: lists the pages, and finds services, industries and partners by keyword. */
export function SiteSearch({
  open,
  onOpenChange,
  general,
  services,
  industries,
  partners,
  downloads,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  general: SiteContent['general']
  services: SiteContent['services']
  industries: SiteContent['industries']
  partners: SiteContent['partners']
  downloads: SiteContent['downloads']
}) {
  const router = useRouter()
  const id = useId()
  const list = useRef<HTMLUListElement>(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  const pages = useMemo<Entry[]>(
    () => [
      { to: '/', title: general.navHome, text: general.searchHomeText },
      { to: '/about', title: general.navAbout, text: general.searchAboutText },
      { to: '/services', title: general.navServices, text: general.searchServicesText },
      {
        to: '/products',
        title: general.navProducts,
        text: `${general.navProducts} — Refractory, grinding media, filtration and general supply.`,
      },
      { to: '/projects', title: general.navProjects, text: general.searchProjectsText },
      { to: '/partners', title: general.navPartners, text: general.searchPartnersText },
      { to: '/contact', title: general.navContact, text: general.searchContactText },
      { to: '/downloads', title: downloads.title, text: downloads.intro },
    ],
    [general, downloads],
  )

  const words = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query])

  const results = useMemo<Entry[]>(() => {
    if (words.length === 0) return pages
    const topics: Entry[] = [
      ...services.items.map((s) => ({ to: '/services' as const, title: s.title, text: s.summary })),
      ...industries.items.map((s) => ({ to: '/projects' as const, title: s.title, text: s.text })),
      ...partners.items.map((s) => ({ to: '/partners' as const, title: s.name, text: s.product })),
      ...downloads.items.map((d) => ({
        to: '/downloads' as const,
        title: d.title,
        text: d.category,
      })),
    ]
    return [...pages, ...topics].filter((entry) => {
      const hay = `${entry.title} ${entry.text}`.toLowerCase()
      return words.every((w) => hay.includes(w))
    })
  }, [words, pages, services, industries, partners, downloads])

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      setQuery('')
      setActive(0)
    }
    onOpenChange(nextOpen)
  }

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [active])

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (!e.key) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (results.length === 0) return
      const step = e.key === 'ArrowDown' ? 1 : -1
      setActive((i) => (i + step + results.length) % results.length)
    } else if (e.key === 'Enter') {
      const entry = results[active]
      if (!entry) return
      e.preventDefault()
      handleOpenChange(false)
      router.push(entry.to)
    }
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
      <DialogPortal>
        <DialogOverlay className="z-[60] bg-ink/75 backdrop-blur-sm" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 top-[8vh] z-[60] mx-auto w-[calc(100%-2rem)] max-w-[640px] outline-hidden data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 sm:top-[12vh]"
        >
          <DialogTitle className="sr-only">{general.searchLabel}</DialogTitle>
          <div className="overflow-hidden bg-card shadow-[0_30px_80px_-20px_oklch(0.216_0.006_56/60%)]">
            <div className="flex items-center gap-4 border-b border-border px-5 sm:px-7">
              <Search aria-hidden className="size-4 shrink-0 text-ember-deep" strokeWidth={1.75} />
              <input
                role="combobox"
                aria-expanded
                aria-controls={`${id}-list`}
                aria-activedescendant={results[active] ? `${id}-${active}` : undefined}
                aria-label={general.searchLabel}
                autoComplete="off"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActive(0)
                }}
                onKeyDown={onKeyDown}
                placeholder={general.searchPlaceholder}
                className="h-16 min-w-0 flex-1 bg-transparent text-lg text-foreground outline-hidden placeholder:text-muted-foreground sm:h-[72px] sm:text-xl"
              />
            </div>
            <p className="eyebrow border-b border-border bg-surface px-5 py-3 text-muted-foreground sm:px-7">
              {words.length === 0 ? general.searchPagesLabel : general.searchResultsLabel}
            </p>
            {results.length === 0 ? (
              <p role="status" className="px-5 py-10 text-center text-muted-foreground sm:px-7">
                {general.searchEmptyText}
              </p>
            ) : (
              <ul
                ref={list}
                id={`${id}-list`}
                role="listbox"
                aria-label={general.searchLabel}
                className="max-h-[min(58vh,420px)] divide-y divide-border overflow-y-auto"
              >
                {results.map((entry, i) => (
                  <li key={`${entry.to}-${entry.title}-${i}`} role="presentation">
                    <Link
                      id={`${id}-${i}`}
                      role="option"
                      aria-selected={i === active}
                      href={entry.to}
                      onClick={() => handleOpenChange(false)}
                      onMouseMove={() => setActive(i)}
                      className={cn(
                        'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-l-2 px-5 py-4 transition-colors sm:px-7',
                        i === active ? 'border-l-ember-deep bg-surface' : 'border-l-transparent',
                      )}
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-semibold text-foreground">
                          {entry.title}
                        </span>
                        <span className="mt-1.5 block text-sm text-muted-foreground">
                          {entry.text}
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden
                        className={cn(
                          'size-4 shrink-0',
                          i === active ? 'text-foreground' : 'text-border',
                        )}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="eyebrow mt-5 hidden items-center justify-center gap-7 text-ink-foreground/70 sm:flex">
            <DialogPrimitive.Close className="eyebrow flex items-center gap-2.5 hover:text-ink-foreground">
              <kbd className={hintKey}>ESC</kbd> {general.searchCloseHint}
            </DialogPrimitive.Close>
            <span className="flex items-center gap-2.5">
              <kbd className={hintKey}>↑↓</kbd> {general.searchNavigateHint}
            </span>
            <span className="flex items-center gap-2.5">
              <kbd className={hintKey}>
                <CornerDownLeft aria-hidden className="size-3" />
              </kbd>{' '}
              {general.searchOpenHint}
            </span>
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </DialogPrimitive.Root>
  )
}
