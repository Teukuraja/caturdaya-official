'use client'

import Link from 'next/link'
import { useEffect } from 'react'

import { useSiteErrorLabels } from '@/components/site/SiteErrorContext'
import { buttonEmber, buttonOutline } from '@/components/site/parts'

export default function FrontendError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const labels = useSiteErrorLabels()

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-20">
      <div className="max-w-md text-center">
        {labels?.companyName ? <p className="eyebrow text-ember-deep">{labels.companyName}</p> : null}
        <h1 className="title-sub mt-5">{labels?.errorText ?? error.message}</h1>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => reset()} className={buttonEmber}>
            {labels?.retryLabel ?? '↻'}
          </button>
          <Link href="/" className={buttonOutline}>
            {labels?.homeLabel ?? '/'}
          </Link>
        </div>
      </div>
    </div>
  )
}
