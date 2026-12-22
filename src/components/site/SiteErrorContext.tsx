'use client'

import { createContext, useContext, type ReactNode } from 'react'

export type SiteErrorLabels = {
  companyName: string
  errorText: string
  homeLabel: string
  contactLabel: string
  retryLabel: string
}

const SiteErrorContext = createContext<SiteErrorLabels | null>(null)

export function SiteErrorProvider({
  labels,
  children,
}: {
  labels: SiteErrorLabels
  children: ReactNode
}) {
  return <SiteErrorContext.Provider value={labels}>{children}</SiteErrorContext.Provider>
}

export function useSiteErrorLabels(): SiteErrorLabels | null {
  return useContext(SiteErrorContext)
}
