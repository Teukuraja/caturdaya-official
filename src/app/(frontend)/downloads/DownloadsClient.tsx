'use client'

import { Download, FileText } from 'lucide-react'
import { useMemo, useState } from 'react'

import { buttonEmber, container, Eyebrow, sectionSpace } from '@/components/site/parts'
import type { SiteContent } from '@/lib/content'
import { cn } from '@/lib/utils'

const ALL_KEY = '__all__'

export function DownloadsClient({ downloads }: { downloads: SiteContent['downloads'] }) {
  const [selected, setSelected] = useState<string>(ALL_KEY)

  const categories = useMemo(() => {
    const seen = new Set<string>()
    const list: string[] = []
    for (const item of downloads.items) {
      const cat = item.category.trim()
      if (cat && !seen.has(cat)) {
        seen.add(cat)
        list.push(cat)
      }
    }
    return list
  }, [downloads.items])

  const filtered = useMemo(() => {
    if (selected === ALL_KEY) return downloads.items
    return downloads.items.filter((item) => item.category.trim() === selected)
  }, [downloads.items, selected])

  const isAll = selected === ALL_KEY
  const sectionEyebrow = isAll ? downloads.allEyebrow : downloads.eyebrow
  const sectionTitle = isAll ? downloads.allTitle : selected

  return (
    <>
      {/* Category filter bar */}
      <div className="border-b border-border bg-card">
        <div
          role="tablist"
          aria-label={downloads.eyebrow}
          className={cn(container, 'flex flex-wrap items-center gap-2.5 py-5')}
        >
          <button
            type="button"
            role="tab"
            aria-selected={isAll}
            onClick={() => setSelected(ALL_KEY)}
            className={cn(
              'eyebrow min-h-10 cursor-pointer border px-5 py-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember',
              isAll
                ? 'border-ember bg-ember text-ember-foreground'
                : 'border-border bg-card text-muted-foreground hover:border-foreground hover:text-foreground',
            )}
          >
            {downloads.allTabLabel}
          </button>

          {categories.map((category) => {
            const active = selected === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(category)}
                className={cn(
                  'eyebrow min-h-10 cursor-pointer border px-5 py-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember',
                  active
                    ? 'border-ember bg-ember text-ember-foreground'
                    : 'border-border bg-card text-muted-foreground hover:border-foreground hover:text-foreground',
                )}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      {/* Document listing */}
      <section className={cn('bg-surface', sectionSpace)}>
        <div className={container}>
          <div>
            <Eyebrow>{sectionEyebrow}</Eyebrow>
            <h2 className="title-section mt-5 max-w-3xl text-balance">{sectionTitle}</h2>
          </div>

          {filtered.length === 0 ? (
            <p
              role="status"
              className="copy-lead mt-10 border border-border bg-card px-6 py-12 text-center text-muted-foreground lg:mt-14"
            >
              {downloads.emptyText}
            </p>
          ) : (
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
              {filtered.map((item, i) => (
                <li key={`${item.category}-${item.title}-${i}`} className="min-w-0">
                  <article className="flex h-full flex-col border border-border border-t-2 border-t-ember bg-card p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex size-11 shrink-0 items-center justify-center border border-border bg-surface text-ember-deep">
                        <FileText aria-hidden className="size-5" strokeWidth={1.6} />
                      </span>
                      <span className="eyebrow min-w-0 truncate text-ember-deep">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="title-card mt-6 break-words text-balance">{item.title}</h3>

                    {item.file ? (
                      <div className="mt-auto pt-8">
                        <a
                          href={item.file}
                          target="_blank"
                          rel="noreferrer"
                          className={cn(buttonEmber, 'w-full')}
                        >
                          <Download aria-hidden className="size-4 shrink-0" />
                          {downloads.downloadLabel}
                        </a>
                      </div>
                    ) : null}
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}
