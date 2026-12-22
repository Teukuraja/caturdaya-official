import type { Metadata } from 'next'
import {
  Barlow,
  DM_Sans,
  IBM_Plex_Sans,
  Inter,
  Lato,
  Manrope,
  Montserrat,
  Nunito_Sans,
  Open_Sans,
  Outfit,
  Plus_Jakarta_Sans,
  Poppins,
  Roboto,
  Rubik,
  Sora,
  Space_Grotesk,
  Urbanist,
  Work_Sans,
} from 'next/font/google'
import React from 'react'

import { SiteErrorProvider } from '@/components/site/SiteErrorContext'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'
import { Toaster } from '@/components/ui/sonner'
import { getContent, type CuratedFontKey, type FontKey } from '@/lib/content'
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

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-open-sans',
  display: 'swap',
  preload: false,
})

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-work-sans',
  display: 'swap',
  preload: false,
})

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
  preload: false,
})

const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-nunito-sans',
  display: 'swap',
  preload: false,
})

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-urbanist',
  display: 'swap',
  preload: false,
})

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sora',
  display: 'swap',
  preload: false,
})

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-barlow',
  display: 'swap',
  preload: false,
})

const rubik = Rubik({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-rubik',
  display: 'swap',
  preload: false,
})

const FONT_MAP: Record<CuratedFontKey, { variable: string; cssVar: string }> = {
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
  'open-sans': { variable: openSans.variable, cssVar: 'var(--font-open-sans)' },
  'work-sans': { variable: workSans.variable, cssVar: 'var(--font-work-sans)' },
  outfit: { variable: outfit.variable, cssVar: 'var(--font-outfit)' },
  'nunito-sans': { variable: nunitoSans.variable, cssVar: 'var(--font-nunito-sans)' },
  urbanist: { variable: urbanist.variable, cssVar: 'var(--font-urbanist)' },
  sora: { variable: sora.variable, cssVar: 'var(--font-sora)' },
  barlow: { variable: barlow.variable, cssVar: 'var(--font-barlow)' },
  rubik: { variable: rubik.variable, cssVar: 'var(--font-rubik)' },
}

type ResolvedFont = {
  htmlVarClass: string
  cssValue: string
  googleFontUrl: string | null
}

function resolveActiveFont(fontKey: FontKey, customFontName: string): ResolvedFont {
  if (fontKey === 'custom') {
    if (customFontName) {
      const encodedFamily = encodeURIComponent(customFontName).replace(/%20/g, '+')
      return {
        htmlVarClass: inter.variable,
        cssValue: `"${customFontName}", var(--font-inter), 'Inter', sans-serif`,
        googleFontUrl: `https://fonts.googleapis.com/css2?family=${encodedFamily}:wght@400;500;600;700&display=swap`,
      }
    }
    return {
      htmlVarClass: inter.variable,
      cssValue: "var(--font-inter), 'Inter', sans-serif",
      googleFontUrl: null,
    }
  }

  const entry = FONT_MAP[fontKey] ?? FONT_MAP.inter
  return {
    htmlVarClass: entry.variable,
    cssValue: entry.cssVar,
    googleFontUrl: null,
  }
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
  const headingResolved = resolveActiveFont(
    content.general.headingFont,
    content.general.customHeadingFont,
  )
  const bodyResolved = resolveActiveFont(content.general.bodyFont, content.general.customBodyFont)

  const htmlFontClasses = Array.from(
    new Set([headingResolved.htmlVarClass, bodyResolved.htmlVarClass]),
  ).join(' ')
  const customGoogleFontUrls = Array.from(
    new Set(
      [headingResolved.googleFontUrl, bodyResolved.googleFontUrl].filter(
        (u): u is string => Boolean(u),
      ),
    ),
  )

  const themeStyle = {
    '--font-heading-active': headingResolved.cssValue,
    '--font-body-active': bodyResolved.cssValue,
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
      {customGoogleFontUrls.length > 0 ? (
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          {customGoogleFontUrls.map((href) => (
            <link key={href} rel="stylesheet" href={href} />
          ))}
        </head>
      ) : null}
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
