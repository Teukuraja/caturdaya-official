import { ChevronRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { container, CtaBand, Eyebrow } from '@/components/site/parts'
import { getContent, getProductsCatalog } from '@/lib/content'
import { cn } from '@/lib/utils'
import { ProductsClient } from './ProductsClient'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const { general } = await getContent()
  const title = `${general.navProducts} | ${general.companyName}`
  const description = `Industrial product catalog from ${general.companyName} for cement, lime, and pulp and paper plants.`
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
  const [{ general, home }, catalog] = await Promise.all([getContent(), getProductsCatalog()])

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground grid-lines">
        <div className={cn(container, 'rise pt-14 pb-14 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20')}>
          <nav aria-label={general.navProducts}>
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
            <Eyebrow dark>PRODUCT CATALOG</Eyebrow>
          </div>
          <h1 className="title-page mt-5 max-w-3xl text-balance">{general.navProducts}</h1>
          <p className="copy-intro mt-5 max-w-2xl text-ink-foreground/75">
            Refractory materials, industrial equipment, and technical supplies for cement, lime, and
            pulp and paper plants.
          </p>
        </div>
      </section>

      <ProductsClient categories={catalog.categories} products={catalog.products} />

      <CtaBand home={home} />
    </>
  )
}
