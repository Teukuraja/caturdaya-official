import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

import config from '@/payload.config'
import type { Media, Product, ProductCategory } from '@/payload-types'

export type ThemePreset = 'bara' | 'merah' | 'biru' | 'custom'

export type CuratedFontKey =
  | 'inter'
  | 'plus-jakarta-sans'
  | 'dm-sans'
  | 'ibm-plex-sans'
  | 'montserrat'
  | 'manrope'
  | 'space-grotesk'
  | 'poppins'
  | 'roboto'
  | 'lato'
  | 'open-sans'
  | 'work-sans'
  | 'outfit'
  | 'nunito-sans'
  | 'urbanist'
  | 'sora'
  | 'barlow'
  | 'rubik'

export type FontKey = CuratedFontKey | 'custom'

const VALID_FONT_KEYS = new Set<string>([
  'inter',
  'plus-jakarta-sans',
  'dm-sans',
  'ibm-plex-sans',
  'montserrat',
  'manrope',
  'space-grotesk',
  'poppins',
  'roboto',
  'lato',
  'open-sans',
  'work-sans',
  'outfit',
  'nunito-sans',
  'urbanist',
  'sora',
  'barlow',
  'rubik',
  'custom',
])

const CUSTOM_FONT_NAME_RE = /^[A-Za-z0-9][A-Za-z0-9\s-]{0,79}$/

export type ThemeColors = {
  preset: ThemePreset
  accent: string
  dark: string
  surface: string
}

const THEME_PRESETS: Record<Exclude<ThemePreset, 'custom'>, Omit<ThemeColors, 'preset'>> = {
  bara: { accent: '#EA580C', dark: '#1C1917', surface: '#F5F0EA' },
  merah: { accent: '#DC2626', dark: '#1C1917', surface: '#F8F7F6' },
  biru: { accent: '#1D4ED8', dark: '#0F172A', surface: '#F1F5F9' },
}

const HEX_COLOR_RE = /^#[0-9A-Fa-f]{6}$/

export type SiteContent = {
  general: {
    companyName: string
    tagline: string
    logo: string
    favicon: string
    showLogoText: boolean
    brandTitle: string
    brandSubtitle: string
    headerLogoHeight: number
    footerLogoHeight: number
    brandTitleSize: number
    brandSubtitleSize: number
    theme: ThemeColors
    headingFont: FontKey
    customHeadingFont: string
    bodyFont: FontKey
    customBodyFont: string
    footerNote: string
    navAbout: string
    navServices: string
    navProducts: string
    navProjects: string
    navPartners: string
    navContact: string
    headerButton: string
    exploreLabel: string
    sectorLabel: string
    learnMoreLabel: string
    detailLabel: string
    footerCompanyLabel: string
    footerResourcesLabel: string
    rightsNote: string
    navHome: string
    searchLabel: string
    searchPlaceholder: string
    searchPagesLabel: string
    searchResultsLabel: string
    searchEmptyText: string
    searchCloseHint: string
    searchNavigateHint: string
    searchOpenHint: string
    searchHomeText: string
    searchAboutText: string
    searchServicesText: string
    searchProjectsText: string
    searchPartnersText: string
    searchContactText: string
  }
  home: {
    heroEyebrow: string
    heroTitle: string
    heroText: string
    heroImage: string
    primaryButton: string
    secondaryButton: string
    stats: Array<{ value: string; label: string }>
    offerEyebrow: string
    offerTitle: string
    offerText: string
    industriesEyebrow: string
    industriesTitle: string
    industriesText: string
    deliverEyebrow: string
    deliverTitle: string
    deliverText: string
    deliverImage: string
    pillarsButton: string
    directionEyebrow: string
    directionTitle: string
    partnersEyebrow: string
    partnersTitle: string
    partnersText: string
    partnersButton: string
    referenceEyebrow: string
    referenceTitle: string
    referenceText: string
    referenceButton: string
    referenceFile: string
    ctaTitle: string
    ctaText: string
    ctaButton: string
    ctaImage: string
  }
  about: {
    headerImage: string
    eyebrow: string
    title: string
    image: string
    paragraphs: string[]
    visionTitle: string
    visionText: string
    missionTitle: string
    missionText: string
    whyEyebrow: string
    whyTitle: string
    whyItems: Array<{
      label: string
      image: string
      title: string
      text: string
    }>
  }
  services: {
    headerImage: string
    eyebrow: string
    title: string
    intro: string
    items: Array<{
      title: string
      summary: string
      text: string
      image: string
    }>
    gallery: Array<{
      image: string
      caption: string
    }>
  }
  industries: {
    headerImage: string
    eyebrow: string
    title: string
    intro: string
    items: Array<{
      title: string
      text: string
      image: string
    }>
  }
  partners: {
    headerImage: string
    eyebrow: string
    title: string
    intro: string
    items: Array<{
      name: string
      product: string
      logo: string
      text: string
      url: string
    }>
  }
  contact: {
    eyebrow: string
    title: string
    intro: string
    email: string
    phone: string
    emailLabel: string
    phoneLabel: string
    mapButton: string
    channelsLabel: string
    locationsEyebrow: string
    locationsTitle: string
    locations: Array<{
      area: string
      name: string
      address: string
      mapUrl: string
    }>
    topics: Array<{
      label: string
      title: string
    }>
    nameLabel: string
    emailFieldLabel: string
    companyLabel: string
    subjectLabel: string
    messageLabel: string
    sendButton: string
    sendingLabel: string
    successTitle: string
    successText: string
    againButton: string
    errorText: string
  }
  downloads: {
    eyebrow: string
    title: string
    intro: string
    allTabLabel: string
    allEyebrow: string
    allTitle: string
    downloadLabel: string
    emptyText: string
    showDownloadSectionOnHome: boolean
    items: Array<{
      category: string
      title: string
      file: string
      showOnHome: boolean
    }>
    featuredHomeDocument: {
      category: string
      title: string
      file: string
    } | null
  }
}

function mediaUrl(media: number | Media | null | undefined): string {
  if (!media || typeof media === 'number') return ''
  return typeof media.url === 'string' ? media.url : ''
}

function str(value: string | null | undefined): string {
  return value ?? ''
}

function num(value: number | null | undefined, fallback: number, min: number, max: number): number {
  if (typeof value !== 'number' || Number.isNaN(value)) return fallback
  return Math.min(max, Math.max(min, value))
}

function safeHex(value: string | null | undefined, fallback: string): string {
  const trimmed = value?.trim()
  return trimmed && HEX_COLOR_RE.test(trimmed) ? trimmed : fallback
}

function resolveFont(value: string | null | undefined): FontKey {
  if (value && VALID_FONT_KEYS.has(value)) {
    return value as FontKey
  }
  return 'inter'
}

function sanitizeCustomFontName(value: string | null | undefined): string {
  if (!value) return ''
  const cleaned = value
    .replace(/['"]/g, '')
    .replace(/\+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ')
  return CUSTOM_FONT_NAME_RE.test(cleaned) ? cleaned : ''
}

function resolveTheme(general: {
  themePreset?: string | null
  customAccentColor?: string | null
  customDarkColor?: string | null
  customSurfaceColor?: string | null
}): ThemeColors {
  const preset = general.themePreset
  if (preset === 'bara' || preset === 'merah' || preset === 'biru') {
    return { preset, ...THEME_PRESETS[preset] }
  }
  if (preset === 'custom') {
    return {
      preset: 'custom',
      accent: safeHex(general.customAccentColor, THEME_PRESETS.bara.accent),
      dark: safeHex(general.customDarkColor, THEME_PRESETS.bara.dark),
      surface: safeHex(general.customSurfaceColor, THEME_PRESETS.bara.surface),
    }
  }
  return { preset: 'bara', ...THEME_PRESETS.bara }
}

async function fetchSiteContent(): Promise<SiteContent> {
  const payload = await getPayload({ config })

  const [general, home, about, services, industries, partners, contact, downloads] =
    await Promise.all([
      payload.findGlobal({ slug: 'general', depth: 1, overrideAccess: true }),
      payload.findGlobal({ slug: 'home', depth: 1, overrideAccess: true }),
      payload.findGlobal({ slug: 'about', depth: 1, overrideAccess: true }),
      payload.findGlobal({ slug: 'services', depth: 1, overrideAccess: true }),
      payload.findGlobal({ slug: 'industries', depth: 1, overrideAccess: true }),
      payload.findGlobal({ slug: 'partners', depth: 1, overrideAccess: true }),
      payload.findGlobal({ slug: 'contact', depth: 1, overrideAccess: true }),
      payload.findGlobal({ slug: 'downloads', depth: 1, overrideAccess: true }),
    ])

  const heroImage = mediaUrl(home.heroImage)
  const servicesItems = (services.items ?? []).map((item) => ({
    title: str(item.title),
    summary: str(item.summary),
    text: str(item.text),
    image: mediaUrl(item.image),
  }))
  const servicesGallery = (services.gallery ?? []).map((item) => ({
    image: mediaUrl(item.image),
    caption: str(item.caption),
  }))
  const industriesItems = (industries.items ?? []).map((item) => ({
    title: str(item.title),
    text: str(item.text),
    image: mediaUrl(item.image),
  }))
  const showDownloadSectionOnHome = downloads.showDownloadSectionOnHome ?? true
  const downloadItems = (downloads.items ?? []).map((item) => ({
    category: str(item.category),
    title: str(item.title),
    file: mediaUrl(item.file),
    showOnHome: Boolean(item.showOnHome),
  }))
  const primaryHomeDoc = showDownloadSectionOnHome
    ? (downloadItems.find((item) => item.showOnHome && Boolean(item.file)) ?? null)
    : null
  const featuredHomeDocument = primaryHomeDoc
    ? {
        category: primaryHomeDoc.category,
        title: primaryHomeDoc.title,
        file: primaryHomeDoc.file,
      }
    : null

  return {
    general: {
      companyName: str(general.companyName),
      tagline: str(general.tagline),
      logo: mediaUrl(general.logo),
      favicon: mediaUrl(general.favicon) || '/favicon.png',
      showLogoText: Boolean(general.showLogoText),
      brandTitle: str(general.brandTitle) || str(general.companyName),
      brandSubtitle: str(general.brandSubtitle) || str(general.tagline),
      headerLogoHeight: num(general.headerLogoHeight, 40, 20, 80),
      footerLogoHeight: num(general.footerLogoHeight, 40, 20, 80),
      brandTitleSize: num(general.brandTitleSize, 16, 12, 28),
      brandSubtitleSize: num(general.brandSubtitleSize, 11, 9, 16),
      theme: resolveTheme(general),
      headingFont: resolveFont(general.headingFont),
      customHeadingFont: sanitizeCustomFontName(general.customHeadingFont),
      bodyFont: resolveFont(general.bodyFont),
      customBodyFont: sanitizeCustomFontName(general.customBodyFont),
      footerNote: str(general.footerNote),
      navAbout: str(general.navAbout),
      navServices: str(general.navServices),
      navProducts: str(general.navProducts) || 'Products',
      navProjects: str(general.navProjects),
      navPartners: str(general.navPartners),
      navContact: str(general.navContact),
      headerButton: str(general.headerButton),
      exploreLabel: str(general.exploreLabel),
      sectorLabel: str(general.sectorLabel),
      learnMoreLabel: str(general.learnMoreLabel),
      detailLabel: str(general.detailLabel),
      footerCompanyLabel: str(general.footerCompanyLabel),
      footerResourcesLabel: str(general.footerResourcesLabel),
      rightsNote: str(general.rightsNote),
      navHome: str(general.navHome),
      searchLabel: str(general.searchLabel),
      searchPlaceholder: str(general.searchPlaceholder),
      searchPagesLabel: str(general.searchPagesLabel),
      searchResultsLabel: str(general.searchResultsLabel),
      searchEmptyText: str(general.searchEmptyText),
      searchCloseHint: str(general.searchCloseHint),
      searchNavigateHint: str(general.searchNavigateHint),
      searchOpenHint: str(general.searchOpenHint),
      searchHomeText: str(general.searchHomeText),
      searchAboutText: str(general.searchAboutText),
      searchServicesText: str(general.searchServicesText),
      searchProjectsText: str(general.searchProjectsText),
      searchPartnersText: str(general.searchPartnersText),
      searchContactText: str(general.searchContactText),
    },
    home: {
      heroEyebrow: str(home.heroEyebrow),
      heroTitle: str(home.heroTitle),
      heroText: str(home.heroText),
      heroImage,
      primaryButton: str(home.primaryButton),
      secondaryButton: str(home.secondaryButton),
      stats: (home.stats ?? []).map((item) => ({
        value: str(item.value),
        label: str(item.label),
      })),
      offerEyebrow: str(home.offerEyebrow),
      offerTitle: str(home.offerTitle),
      offerText: str(home.offerText),
      industriesEyebrow: str(home.industriesEyebrow),
      industriesTitle: str(home.industriesTitle),
      industriesText: str(home.industriesText),
      deliverEyebrow: str(home.deliverEyebrow),
      deliverTitle: str(home.deliverTitle),
      deliverText: str(home.deliverText),
      deliverImage: mediaUrl(home.deliverImage),
      pillarsButton: str(home.pillarsButton),
      directionEyebrow: str(home.directionEyebrow),
      directionTitle: str(home.directionTitle),
      partnersEyebrow: str(home.partnersEyebrow),
      partnersTitle: str(home.partnersTitle),
      partnersText: str(home.partnersText),
      partnersButton: str(home.partnersButton),
      referenceEyebrow: str(home.referenceEyebrow),
      referenceTitle: str(home.referenceTitle),
      referenceText: str(home.referenceText),
      referenceButton: str(home.referenceButton),
      referenceFile: featuredHomeDocument?.file ?? '',
      ctaTitle: str(home.ctaTitle),
      ctaText: str(home.ctaText),
      ctaButton: str(home.ctaButton),
      ctaImage: mediaUrl(home.ctaImage) || heroImage,
    },
    about: {
      headerImage: mediaUrl(about.headerImage) || heroImage,
      eyebrow: str(about.eyebrow),
      title: str(about.title),
      image: mediaUrl(about.image),
      paragraphs: (about.paragraphs ?? []).map((item) => str(item.text)).filter(Boolean),
      visionTitle: str(about.visionTitle),
      visionText: str(about.visionText),
      missionTitle: str(about.missionTitle),
      missionText: str(about.missionText),
      whyEyebrow: str(about.whyEyebrow),
      whyTitle: str(about.whyTitle),
      whyItems: (about.whyItems ?? []).map((item) => ({
        label: str(item.label),
        image: mediaUrl(item.image),
        title: str(item.title),
        text: str(item.text),
      })),
    },
    services: {
      headerImage: mediaUrl(services.headerImage) || servicesGallery[0]?.image || heroImage,
      eyebrow: str(services.eyebrow),
      title: str(services.title),
      intro: str(services.intro),
      items: servicesItems,
      gallery: servicesGallery,
    },
    industries: {
      headerImage: mediaUrl(industries.headerImage) || industriesItems[0]?.image || heroImage,
      eyebrow: str(industries.eyebrow),
      title: str(industries.title),
      intro: str(industries.intro),
      items: industriesItems,
    },
    partners: {
      headerImage: mediaUrl(partners.headerImage) || servicesItems[1]?.image || heroImage,
      eyebrow: str(partners.eyebrow),
      title: str(partners.title),
      intro: str(partners.intro),
      items: (partners.items ?? []).map((item) => ({
        name: str(item.name),
        product: str(item.product),
        logo: mediaUrl(item.logo),
        text: str(item.text),
        url: str(item.url),
      })),
    },
    contact: {
      eyebrow: str(contact.eyebrow),
      title: str(contact.title),
      intro: str(contact.intro),
      email: str(contact.email),
      phone: str(contact.phone),
      emailLabel: str(contact.emailLabel),
      phoneLabel: str(contact.phoneLabel),
      mapButton: str(contact.mapButton),
      channelsLabel: str(contact.channelsLabel),
      locationsEyebrow: str(contact.locationsEyebrow),
      locationsTitle: str(contact.locationsTitle),
      locations: (contact.locations ?? []).map((item) => ({
        area: str(item.area),
        name: str(item.name),
        address: str(item.address),
        mapUrl: str(item.mapUrl),
      })),
      topics: (contact.topics ?? []).map((item) => ({
        label: str(item.label),
        title: str(item.title),
      })),
      nameLabel: str(contact.nameLabel),
      emailFieldLabel: str(contact.emailFieldLabel),
      companyLabel: str(contact.companyLabel),
      subjectLabel: str(contact.subjectLabel),
      messageLabel: str(contact.messageLabel),
      sendButton: str(contact.sendButton),
      sendingLabel: str(contact.sendingLabel),
      successTitle: str(contact.successTitle),
      successText: str(contact.successText),
      againButton: str(contact.againButton),
      errorText: str(contact.errorText),
    },
    downloads: {
      eyebrow: str(downloads.eyebrow),
      title: str(downloads.title),
      intro: str(downloads.intro),
      allTabLabel: str(downloads.allTabLabel),
      allEyebrow: str(downloads.allEyebrow),
      allTitle: str(downloads.allTitle),
      downloadLabel: str(downloads.downloadLabel),
      emptyText: str(downloads.emptyText),
      showDownloadSectionOnHome,
      items: downloadItems,
      featuredHomeDocument,
    },
  }
}

export const getContent = unstable_cache(fetchSiteContent, ['site-content'], {
  tags: ['site-content'],
})

export type ProductCategoryItem = {
  id: number
  name: string
  slug: string
  description: string
  order: number
}

export type ProductSpec = {
  label: string
  value: string
}

export type ProductItem = {
  id: number
  name: string
  slug: string
  category: {
    id: number
    name: string
    slug: string
  }
  shortDescription: string
  description: string
  image: string
  specs: ProductSpec[]
  brochure: string
  order: number
}

export type ProductsCatalog = {
  categories: ProductCategoryItem[]
  products: ProductItem[]
}

export async function getProductsCatalog(): Promise<ProductsCatalog> {
  const payload = await getPayload({ config })

  const [categoriesRes, productsRes] = await Promise.all([
    payload.find({
      collection: 'product-categories',
      where: { active: { equals: true } },
      sort: 'order',
      limit: 100,
      overrideAccess: true,
    }),
    payload.find({
      collection: 'products',
      where: { published: { equals: true } },
      depth: 1,
      sort: 'order',
      limit: 200,
      overrideAccess: true,
    }),
  ])

  const categories: ProductCategoryItem[] = categoriesRes.docs
    .map((cat: ProductCategory) => ({
      id: cat.id,
      name: str(cat.name),
      slug: str(cat.slug),
      description: str(cat.description),
      order: typeof cat.order === 'number' && !Number.isNaN(cat.order) ? cat.order : 0,
    }))
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name))

  const activeCategoryById = new Map<number, ProductCategoryItem>(categories.map((c) => [c.id, c]))

  const products: ProductItem[] = productsRes.docs
    .map((prod: Product): ProductItem | null => {
      const rawCat = prod.category
      const catId = typeof rawCat === 'number' ? rawCat : rawCat?.id
      const activeCat = typeof catId === 'number' ? activeCategoryById.get(catId) : undefined
      if (!activeCat) return null

      return {
        id: prod.id,
        name: str(prod.name),
        slug: str(prod.slug),
        category: {
          id: activeCat.id,
          name: activeCat.name,
          slug: activeCat.slug,
        },
        shortDescription: str(prod.shortDescription),
        description: str(prod.description),
        image: mediaUrl(prod.image),
        specs: (prod.specs ?? [])
          .map((s) => ({ label: str(s.label).trim(), value: str(s.value).trim() }))
          .filter((s) => s.label && s.value),
        brochure: mediaUrl(prod.brochure),
        order: typeof prod.order === 'number' && !Number.isNaN(prod.order) ? prod.order : 0,
      }
    })
    .filter((item): item is ProductItem => item !== null)
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name))

  return { categories, products }
}
