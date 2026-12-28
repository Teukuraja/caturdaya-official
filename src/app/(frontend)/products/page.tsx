import { ChevronRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { Reveal } from '@/components/site/Reveal'
import {
  container,
  CtaBand,
  Eyebrow,
  PageHero,
  SectionHead,
  sectionSpace,
} from '@/components/site/parts'
import { getContent, getProductsCatalog, type ProductsPageSectionKey } from '@/lib/content'
import { cn } from '@/lib/utils'
import { ProductsClient } from './ProductsClient'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const { general, productsPage } = await getContent()
  const title = `${productsPage.title || general.navProducts} | ${general.companyName}`
  const description = productsPage.intro || general.footerNote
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

export default async function ProductsPage() {
  const [{ general, home, productsPage }, catalog] = await Promise.all([
    getContent(),
    getProductsCatalog(),
  ])

  const sections: Record<ProductsPageSectionKey, () => React.ReactNode> = {
    catalog: () => (
      <ProductsClient
        key="catalog"
        categories={catalog.categories}
        products={catalog.products}
        labels={{
          allTabLabel: productsPage.allTabLabel,
          allEyebrow: productsPage.allEyebrow,
          categoryEyebrow: productsPage.categoryEyebrow,
          allTitle: productsPage.allTitle,
          inquiryLabel: productsPage.inquiryLabel,
          brochureLabel: productsPage.brochureLabel,
          emptyTitle: productsPage.emptyTitle,
          emptyText: productsPage.emptyText,
        }}
      />
    ),

    proven: () => {
      if (productsPage.provenItems.length === 0) return null
      return (
        <section key="proven" className={cn('border-t border-border bg-background', sectionSpace)}>
          <div className={container}>
            <SectionHead
              eyebrow={productsPage.provenEyebrow}
              title={productsPage.provenTitle}
              text={productsPage.provenIntro}
            />

            <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-2">
              {productsPage.provenItems.map((item, i) => (
                <Reveal
                  key={`${item.title}-${i}`}
                  delay={i * 100}
                  className="flex h-full flex-col overflow-hidden border border-border border-t-2 border-t-ember bg-card shadow-photo"
                >
                  {item.images.length > 0 ? (
                    <div
                      className={cn(
                        'grid gap-px border-b border-border bg-border',
                        item.images.length >= 2 ? 'grid-cols-2' : 'grid-cols-1',
                      )}
                    >
                      {item.images.map((img, idx) => (
                        <div key={`${img.image}-${idx}`} className="aspect-[4/3] overflow-hidden bg-ink">
                          <img
                            src={img.image}
                            alt={img.caption || item.title}
                            loading="lazy"
                            className="size-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    {item.highlight ? <Eyebrow>{item.highlight}</Eyebrow> : null}
                    <h3 className="title-card mt-3 text-balance">{item.title}</h3>
                    <p className="copy-card mt-4 text-muted-foreground">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )
    },

    cta: () => <CtaBand key="cta" home={home} />,
  }

  return (
    <>
      {productsPage.headerImage ? (
        <PageHero
          eyebrow={productsPage.eyebrow}
          title={productsPage.title}
          intro={productsPage.intro}
          image={productsPage.headerImage}
        />
      ) : (
        <section className="relative isolate overflow-hidden bg-ink text-ink-foreground grid-lines">
          <div className={cn(container, 'rise pt-14 pb-14 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20')}>
            <nav aria-label={productsPage.title || general.navProducts}>
              <ol className="eyebrow flex flex-wrap items-center gap-2 text-ink-muted">
                <li>
                  <Link href="/" className="transition-colors hover:text-ink-foreground">
                    {general.navHome}
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-3.5 text-ink-muted/70" />
                </li>
                <li aria-current="page" className="text-ember-glow">
                  {general.navProducts}
                </li>
              </ol>
            </nav>

            <div className="mt-8">
              <Eyebrow dark>{productsPage.eyebrow}</Eyebrow>
            </div>
            <h1 className="title-page mt-5 max-w-3xl text-balance">{productsPage.title}</h1>
            {productsPage.intro ? (
              <p className="copy-intro mt-5 max-w-2xl text-ink-foreground/75">
                {productsPage.intro}
              </p>
            ) : null}
          </div>
        </section>
      )}

      {productsPage.sectionOrder
        .filter((item) => item.enabled)
        .map((item) => sections[item.sectionKey]?.() ?? null)}
    </>
  )
}
