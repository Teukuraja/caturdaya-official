import Link from 'next/link'

import type { SiteContent } from '@/lib/content'
import { cn } from '@/lib/utils'
import { container } from './parts'

const heading = 'eyebrow text-ink-muted/70'
const link = 'text-sm text-ink-foreground/80 transition-colors hover:text-ember-glow'

export function SiteFooter({ content }: { content: SiteContent }) {
  const { general, contact, home, services } = content
  const COMPANY = [
    { href: '/about', label: general.navAbout },
    { href: '/products', label: general.navProducts },
    { href: '/partners', label: general.navPartners },
  ] as const
  const RESOURCES = [
    { href: '/projects', label: general.navProjects },
    { href: '/contact', label: general.navContact },
  ] as const
  const office = contact.locations[0]

  return (
    <footer className="bg-ink text-ink-foreground">
      <div
        className={cn(
          container,
          'grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1.2fr_0.8fr_1.3fr] lg:py-20',
        )}
      >
        <div className="sm:col-span-2 lg:col-span-1">
          {general.logo || general.showLogoText ? (
            <div className="flex items-center gap-3">
              {general.logo ? (
                <span className="inline-flex shrink-0 bg-ink-foreground px-3 py-2">
                  <img
                    src={general.logo}
                    alt={general.companyName}
                    loading="lazy"
                    style={{ height: `${general.footerLogoHeight}px`, width: 'auto' }}
                    className="object-contain"
                  />
                </span>
              ) : null}
              {general.showLogoText ? (
                <div className="flex min-w-0 flex-col leading-tight">
                  {general.brandTitle ? (
                    <span
                      style={{ fontSize: `${general.brandTitleSize}px` }}
                      className="font-semibold tracking-tight text-ink-foreground"
                    >
                      {general.brandTitle}
                    </span>
                  ) : null}
                  {general.brandSubtitle ? (
                    <span
                      style={{ fontSize: `${general.brandSubtitleSize}px` }}
                      className="text-ink-muted"
                    >
                      {general.brandSubtitle}
                    </span>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : (
            <p className="text-sm font-semibold text-ink-foreground">{general.companyName}</p>
          )}
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-muted">
            {general.footerNote}
          </p>
        </div>

        <nav aria-label={general.footerCompanyLabel}>
          <p className={heading}>{general.footerCompanyLabel}</p>
          <ul className="mt-6 space-y-3">
            {COMPANY.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={home.offerEyebrow}>
          <p className={heading}>{home.offerEyebrow}</p>
          <ul className="mt-6 space-y-3">
            {services.items.map((s) => (
              <li key={s.title}>
                <Link href="/services" className={link}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={general.footerResourcesLabel}>
          <p className={heading}>{general.footerResourcesLabel}</p>
          <ul className="mt-6 space-y-3">
            {RESOURCES.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/downloads" className={link}>
                {home.referenceButton}
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className={heading}>{office?.name ?? general.navContact}</p>
          <address className="mt-6 space-y-3 text-sm leading-relaxed not-italic">
            {office ? <p className="text-ink-muted">{office.address}</p> : null}
            <a className={cn(link, 'block break-all')} href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <a className={cn(link, 'block')} href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}>
              {contact.phone}
            </a>
          </address>
        </div>
      </div>
      <div className="border-t border-ink-line">
        <div
          className={cn(
            container,
            'flex flex-col gap-2 py-6 text-xs text-ink-muted/80 sm:flex-row sm:justify-between',
          )}
        >
          <p>
            © {new Date().getFullYear()} {general.companyName}. {general.rightsNote}
          </p>
          <p>{general.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
