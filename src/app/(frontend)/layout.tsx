import type { Metadata } from 'next'
import {
  DM_Sans,
  IBM_Plex_Sans,
  Inter,
  Lato,
  Manrope,
  Montserrat,
  Plus_Jakarta_Sans,
  Poppins,
  Roboto,
  Space_Grotesk,
} from 'next/font/google'
import React from 'react'

import { SiteErrorProvider } from '@/components/site/SiteErrorContext'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'
import { Toaster } from '@/components/ui/sonner'
import { getContent, type FontKey } from '@/lib/content'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
  preload: false,
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
  preload: false,
})

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
  preload: false,
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
  preload: false,
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
  preload: false,
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
  preload: false,
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
  preload: false,
})

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-roboto',
  display: 'swap',
  preload: false,
})

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-lato',
  display: 'swap',
  preload: false,
})

const FONT_MAP: Record<FontKey, { variable: string; cssVar: string }> = {
  inter: { variable: inter.variable, cssVar: 'var(--font-inter)' },
  'plus-jakarta-sans': {
    variable: plusJakartaSans.variable,
    cssVar: 'var(--font-plus-jakarta-sans)',
  },
  'dm-sans': { variable: dmSans.variable, cssVar: 'var(--font-dm-sans)' },
  'ibm-plex-sans': { variable: ibmPlexSans.variable, cssVar: 'var(--font-ibm-plex-sans)' },
  montserrat: { variable: montserrat.variable, cssVar: 'var(--font-montserrat)' },
  manrope: { variable: manrope.variable, cssVar: 'var(--font-manrope)' },
  'space-grotesk': { variable: spaceGrotesk.variable, cssVar: 'var(--font-space-grotesk)' },
  poppins: { variable: poppins.variable, cssVar: 'var(--font-poppins)' },
  roboto: { variable: roboto.variable, cssVar: 'var(--font-roboto)' },
  lato: { variable: lato.variable, cssVar: 'var(--font-lato)' },
}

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
  const headingFont = FONT_MAP[content.general.headingFont] ?? FONT_MAP.inter
  const bodyFont = FONT_MAP[content.general.bodyFont] ?? FONT_MAP.inter
  const htmlFontClasses =
    headingFont.variable === bodyFont.variable
      ? headingFont.variable
      : `${headingFont.variable} ${bodyFont.variable}`

  const themeStyle = {
    '--font-heading-active': headingFont.cssVar,
    '--font-body-active': bodyFont.cssVar,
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
    <html lang="en" className={htmlFontClasses} style={themeStyle}>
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
