'use client'

import { Search } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import type { SiteContent } from '@/lib/content'
import { cn } from '@/lib/utils'
import { buttonEmber, container } from './parts'
import { SiteSearch } from './SiteSearch'

export function SiteHeader({ content }: { content: SiteContent }) {
  const { general, contact, home, services, industries, partners, downloads } = content
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [searching, setSearching] = useState(false)

  const NAV = [
    { href: '/about', label: general.navAbout },
    { href: '/services', label: general.navServices },
    { href: '/products', label: general.navProducts },
    { href: '/projects', label: general.navProjects },
    { href: '/partners', label: general.navPartners },
    { href: '/contact', label: general.navContact },
  ] as const
  const tel = `tel:${contact.phone.replace(/[^0-9+]/g, '')}`

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const key = e.key?.toLowerCase()
      if (!key) return
      if (key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setSearching((prev) => !prev)
      } else if (key === 'escape') {
        setSearching(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      {/* Slim contact strip; it scrolls away while the menu stays. */}
      <div className="hidden bg-ink text-ink-muted lg:block">
        <div className={cn(container, 'flex h-9 items-center justify-between text-xs')}>
          <p>{general.tagline}</p>
          <ul className="flex items-center divide-x divide-ink-line">
            <li className="pr-5">
              <a href={`mailto:${contact.email}`} className="hover:text-ink-foreground">
                {contact.email}
              </a>
            </li>
            <li className="px-5">
              <a href={tel} className="hover:text-ink-foreground">
                {contact.phone}
              </a>
            </li>
            <li className="pl-5">
              {downloads.featuredHomeDocument?.file ? (
                <a
                  href={downloads.featuredHomeDocument.file}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-ink-foreground"
                >
                  {home.referenceButton}
                </a>
              ) : (
                <Link href="/downloads" className="hover:text-ink-foreground">
                  {home.referenceButton}
                </Link>
              )}
            </li>
          </ul>
        </div>
      </div>

      <header
        className={cn(
          'sticky top-0 z-50 border-b border-border bg-card text-foreground transition-shadow duration-300',
          scrolled && 'shadow-[0_6px_24px_-12px_oklch(0.216_0.006_56/25%)]',
        )}
      >
        <div
          className={cn(
            container,
            'flex min-h-16 items-center justify-between gap-6 py-2 lg:min-h-[88px]',
          )}
        >
          <Link
            href="/"
            aria-label={`${general.companyName} ${general.navHome}`}
            className="flex min-w-0 shrink-0 items-center gap-3"
          >
            {general.logo ? (
              <img
                src={general.logo}
                alt={general.companyName}
                style={{ height: `${general.headerLogoHeight}px`, width: 'auto' }}
                className="shrink-0 object-contain"
              />
            ) : !general.showLogoText ? (
              <span className="text-sm font-semibold tracking-tight text-foreground">
                {general.companyName}
              </span>
            ) : null}
            {general.showLogoText ? (
              <span className="flex min-w-0 flex-col leading-tight">
                {general.brandTitle ? (
                  <span
                    style={{ fontSize: `${general.brandTitleSize}px` }}
                    className="font-semibold tracking-tight text-foreground"
                  >
                    {general.brandTitle}
                  </span>
                ) : null}
                {general.brandSubtitle ? (
                  <span
                    style={{ fontSize: `${general.brandSubtitleSize}px` }}
                    className="text-muted-foreground"
                  >
                    {general.brandSubtitle}
                  </span>
                ) : null}
              </span>
            ) : null}
          </Link>

          <nav aria-label={general.companyName} className="hidden items-center gap-7 lg:flex xl:gap-9">
            {NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative py-2 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground',
                    active &&
                      'text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-ember',
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-1 lg:gap-4">
            <button
              type="button"
              aria-label={general.searchLabel}
              onClick={() => {
                setSearching(true)
              }}
              className="flex size-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
            >
              <Search className="size-5" strokeWidth={1.5} />
            </button>
            <Link
              href="/contact"
              className={cn(buttonEmber, 'hidden min-h-10 px-6 py-2 lg:inline-flex')}
            >
              {general.headerButton}
            </Link>
          </div>
        </div>
      </header>

      <SiteSearch
        open={searching}
        onOpenChange={setSearching}
        general={general}
        services={services}
        industries={industries}
        partners={partners}
        downloads={downloads}
      />
    </>
  )
}
