import { ChevronRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { container, Eyebrow } from '@/components/site/parts'
import { getContent } from '@/lib/content'
import { cn } from '@/lib/utils'
import { DownloadsClient } from './DownloadsClient'

export async function generateMetadata(): Promise<Metadata> {
  const { downloads, general } = await getContent()
  const title = `${downloads.title} | ${general.companyName}`
  const description = downloads.intro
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

export default async function DownloadsPage() {
  const { downloads, general } = await getContent()

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground grid-lines">
        <div className={cn(container, 'rise pt-14 pb-14 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20')}>
          <nav aria-label={downloads.eyebrow}>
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
                {downloads.title}
              </li>
            </ol>
          </nav>

          <div className="mt-8">
            <Eyebrow dark>{downloads.eyebrow}</Eyebrow>
          </div>
          <h1 className="title-page mt-5 max-w-3xl text-balance">{downloads.title}</h1>
          {downloads.intro ? (
            <p className="copy-intro mt-5 max-w-2xl text-ink-foreground/75">{downloads.intro}</p>
          ) : null}
        </div>
      </section>

      <DownloadsClient downloads={downloads} />
    </>
  )
}
