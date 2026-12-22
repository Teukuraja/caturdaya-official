import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import React from 'react'

import { SiteErrorProvider } from '@/components/site/SiteErrorContext'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'
import { Toaster } from '@/components/ui/sonner'
import { getContent } from '@/lib/content'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const { general } = await getContent()
  return {
    title: general.companyName,
    description: general.footerNote,
    authors: [{ name: general.companyName }],
    icons: {
      icon: general.favicon || '/favicon.png',
    },
    openGraph: {
      title: general.companyName,
      description: general.footerNote,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
    },
  }
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props
  const content = await getContent()
  const { accent, dark, surface } = content.general.theme

  const themeStyle = {
    '--ink': dark,
    '--ink-soft': `color-mix(in oklch, ${dark} 88%, white)`,
    '--ember': accent,
    '--ember-deep': `color-mix(in oklch, ${accent} 82%, black)`,
    '--ember-glow': `color-mix(in oklch, ${accent} 72%, white)`,
    '--surface': surface,
    '--cream': surface,
    '--primary': accent,
    '--ring': accent,
    '--secondary': `color-mix(in oklch, ${surface} 94%, ${dark})`,
    '--muted': `color-mix(in oklch, ${surface} 94%, ${dark})`,
    '--accent': `color-mix(in oklch, ${accent} 14%, white)`,
    '--border': `color-mix(in oklch, ${dark} 12%, transparent)`,
    '--input': `color-mix(in oklch, ${dark} 28%, transparent)`,
  } as React.CSSProperties

  return (
    <html lang="en" className={inter.variable} style={themeStyle}>
      <body>
        <SiteHeader content={content} />
        <SiteErrorProvider
          labels={{
            companyName: content.general.companyName,
            errorText: content.contact.errorText,
            homeLabel: content.general.navHome,
            contactLabel: content.general.navContact,
            retryLabel: content.contact.againButton,
          }}
        >
          <main>{children}</main>
        </SiteErrorProvider>
        <SiteFooter content={content} />
        <Toaster />
      </body>
    </html>
  )
}
