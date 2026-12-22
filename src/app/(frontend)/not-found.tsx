import Link from 'next/link'

import { buttonEmber, buttonOutline } from '@/components/site/parts'
import { getContent } from '@/lib/content'

export default async function NotFound() {
  const { general } = await getContent()

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-20">
      <div className="max-w-md text-center">
        <p className="eyebrow text-ember-deep">404</p>
        <h1 className="title-section mt-5">{general.searchEmptyText}</h1>
        <p className="copy-lead mt-4 text-muted-foreground">{general.searchHomeText}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className={buttonEmber}>
            {general.navHome}
          </Link>
          <Link href="/contact" className={buttonOutline}>
            {general.navContact}
          </Link>
        </div>
      </div>
    </div>
  )
}
