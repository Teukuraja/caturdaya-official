'use client'

import { FileDown, Package } from 'lucide-react'
import Link from 'next/link'
import { useMemo, useState } from 'react'

import {
  Arrow,
  buttonEmber,
  buttonOutline,
  container,
  Eyebrow,
  sectionSpace,
} from '@/components/site/parts'
import type { ProductCategoryItem, ProductItem } from '@/lib/content'
import { cn } from '@/lib/utils'

const ALL_KEY = '__all__'

type ProductsClientLabels = {
  allTabLabel: string
  allEyebrow: string
  categoryEyebrow: string
  allTitle: string
  inquiryLabel: string
  brochureLabel: string
  emptyTitle: string
  emptyText: string
}

export function ProductsClient({
  categories,
  products,
  labels,
}: {
  categories: ProductCategoryItem[]
  products: ProductItem[]
  labels: ProductsClientLabels
}) {
  const [selected, setSelected] = useState<string>(ALL_KEY)

  const selectedCategory = useMemo(
    () => (selected === ALL_KEY ? null : categories.find((c) => c.slug === selected) ?? null),
    [categories, selected],
  )

  const filtered = useMemo(() => {
    if (selected === ALL_KEY) return products
    return products.filter((item) => item.category.slug === selected)
  }, [products, selected])

  const isAll = selected === ALL_KEY
  const gridClass =
    filtered.length <= 2
      ? 'mt-10 grid gap-6 md:grid-cols-2 lg:mt-14 lg:gap-8'
      : 'mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3'

  return (
    <>
      {/* Category filter bar */}
      <div className="border-b border-border bg-card">
        <div
          role="tablist"
          aria-label={labels.categoryEyebrow}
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
            {labels.allTabLabel}
          </button>

          {categories.map((category) => {
            const active = selected === category.slug
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(category.slug)}
                className={cn(
                  'eyebrow min-h-10 cursor-pointer border px-5 py-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember',
                  active
                    ? 'border-ember bg-ember text-ember-foreground'
                    : 'border-border bg-card text-muted-foreground hover:border-foreground hover:text-foreground',
                )}
              >
                {category.name}
              </button>
            )
          })}
        </div>
      </div>

      {/* Product listing */}
      <section className={cn('bg-surface', sectionSpace)}>
        <div className={container}>
          <div>
            <Eyebrow>{isAll ? labels.allEyebrow : labels.categoryEyebrow}</Eyebrow>
            <h2 className="title-section mt-5 max-w-3xl text-balance">
              {isAll ? labels.allTitle : selectedCategory?.name}
            </h2>
            {selectedCategory?.description ? (
              <p className="copy-lead mt-4 max-w-2xl text-muted-foreground">
                {selectedCategory.description}
              </p>
            ) : null}
          </div>

          {filtered.length === 0 ? (
            <div
              role="status"
              className="mt-10 border border-border bg-card px-6 py-14 text-center lg:mt-14"
            >
              <span className="mx-auto inline-flex size-12 items-center justify-center border border-border bg-surface text-ember-deep">
                <Package aria-hidden className="size-5" strokeWidth={1.6} />
              </span>
              <h3 className="title-card mt-5">{labels.emptyTitle}</h3>
              {labels.emptyText ? (
                <p className="copy-card mx-auto mt-3 max-w-md text-muted-foreground">
                  {labels.emptyText}
                </p>
              ) : null}
              <div className="mt-7">
                <Link href="/contact" className={buttonEmber}>
                  {labels.inquiryLabel} <Arrow />
                </Link>
              </div>
            </div>
          ) : (
            <ul className={gridClass}>
              {filtered.map((product) => (
                <li key={product.id} className="min-w-0">
                  <article className="group flex h-full flex-col border border-border border-t-2 border-t-ember bg-card">
                    <div className="aspect-[16/10] overflow-hidden border-b border-border bg-surface">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex size-full items-center justify-center text-muted-foreground/50">
                          <Package aria-hidden className="size-10" strokeWidth={1.25} />
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <Eyebrow>{product.category.name}</Eyebrow>
                      <h3 className="title-card mt-3 break-words text-balance">{product.name}</h3>
                      <p className="copy-card mt-3 text-muted-foreground">
                        {product.shortDescription}
                      </p>

                      {product.description ? (
                        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                          {product.description}
                        </p>
                      ) : null}

                      {product.specs.length > 0 ? (
                        <dl className="mt-5 space-y-2 border-t border-border pt-4">
                          {product.specs.map((spec, idx) => (
                            <div
                              key={`${spec.label}-${idx}`}
                              className="flex items-baseline justify-between gap-4 text-sm"
                            >
                              <dt className="shrink-0 text-xs font-medium tracking-[0.06em] text-muted-foreground uppercase">
                                {spec.label}
                              </dt>
                              <dd className="min-w-0 text-right font-medium break-words text-foreground">
                                {spec.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      ) : null}

                      <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
                        <Link href="/contact" className={cn(buttonEmber, 'min-h-11 px-5')}>
                          {labels.inquiryLabel} <Arrow />
                        </Link>
                        {product.brochure ? (
                          <a
                            href={product.brochure}
                            target="_blank"
                            rel="noreferrer"
                            className={cn(buttonOutline, 'min-h-11 px-5')}
                          >
                            <FileDown aria-hidden className="size-4 shrink-0" />
                            {labels.brochureLabel}
                          </a>
                        ) : null}
                      </div>
                    </div>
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
