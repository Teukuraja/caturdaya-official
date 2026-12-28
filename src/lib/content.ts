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

export type HomeSectionKey =
  | 'hero'
  | 'products'
  | 'offer'
  | 'industries'
  | 'deliver'
  | 'workflow'
  | 'pillars'
  | 'about'
  | 'partners'
  | 'reference'
  | 'visionMission'
  | 'cta'

export type WorkflowIconKey =
  | 'factory'
  | 'team'
  | 'kiln-door'
  | 'jackhammer'
  | 'wheelbarrow'
  | 'robot'
  | 'skidsteer'
  | 'clipboard'
  | 'transfer'
  | 'insulation-brick'
  | 'main-brick'
  | 'inspection'
  | 'conveyor'

const VALID_WORKFLOW_ICONS = new Set<string>([
  'factory',
  'team',
  'kiln-door',
  'jackhammer',
  'wheelbarrow',
  'robot',
  'skidsteer',
  'clipboard',
  'transfer',
  'insulation-brick',
  'main-brick',
  'inspection',
  'conveyor',
])

function resolveWorkflowIcon(
  value: string | null | undefined,
  fallback: WorkflowIconKey = 'factory',
): WorkflowIconKey {
  return value && VALID_WORKFLOW_ICONS.has(value) ? (value as WorkflowIconKey) : fallback
}

export type AboutSectionKey =
  | 'overview'
  | 'visionMission'
  | 'journey'
  | 'trackRecord'
  | 'clients'
  | 'people'
  | 'whyUs'
  | 'cta'

export type ServicesSectionKey =
  | 'businessLines'
  | 'technicalService'
  | 'workflow'
  | 'equipment'
  | 'servicesList'
  | 'gallery'
  | 'cta'

export type PartnersSectionKey = 'partnersGrid' | 'cta'

export type ProductsPageSectionKey = 'catalog' | 'proven' | 'cta'

export type ProjectsSectionKey =
  | 'projectRecord'
  | 'kilnFurnace'
  | 'limeKiln'
  | 'grindingMedia'
  | 'sectors'
  | 'reference'
  | 'cta'

export type SectionOrderItem<K extends string> = {
  sectionKey: K
  enabled: boolean
}

const DEFAULT_HOME_SECTION_ORDER: readonly HomeSectionKey[] = [
  'hero',
  'products',
  'offer',
  'industries',
  'deliver',
  'workflow',
  'pillars',
  'about',
  'partners',
  'reference',
  'visionMission',
  'cta',
]

const DEFAULT_ABOUT_SECTION_ORDER: readonly AboutSectionKey[] = [
  'overview',
  'visionMission',
  'journey',
  'trackRecord',
  'clients',
  'people',
  'whyUs',
  'cta',
]

const DEFAULT_SERVICES_SECTION_ORDER: readonly ServicesSectionKey[] = [
  'businessLines',
  'technicalService',
  'workflow',
  'equipment',
  'servicesList',
  'gallery',
  'cta',
]

const DEFAULT_PARTNERS_SECTION_ORDER: readonly PartnersSectionKey[] = ['partnersGrid', 'cta']

const DEFAULT_PRODUCTS_PAGE_SECTION_ORDER: readonly ProductsPageSectionKey[] = [
  'catalog',
  'proven',
  'cta',
]

const DEFAULT_PROJECTS_SECTION_ORDER: readonly ProjectsSectionKey[] = [
  'projectRecord',
  'kilnFurnace',
  'limeKiln',
  'grindingMedia',
  'sectors',
  'reference',
  'cta',
]

function resolveSectionOrder<K extends string>(
  raw: Array<{ sectionKey?: string | null; enabled?: boolean | null }> | null | undefined,
  defaults: readonly K[],
): Array<SectionOrderItem<K>> {
  const validSet = new Set<string>(defaults)
  const parsed: Array<SectionOrderItem<K>> = []
  const seen = new Set<string>()
  for (const entry of raw ?? []) {
    if (entry.sectionKey && validSet.has(entry.sectionKey) && !seen.has(entry.sectionKey)) {
      seen.add(entry.sectionKey)
      parsed.push({
        sectionKey: entry.sectionKey as K,
        enabled: entry.enabled ?? true,
      })
    }
  }
  if (parsed.length === 0) {
    return defaults.map((sectionKey) => ({ sectionKey, enabled: true }))
  }
  return parsed
}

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
    businessLines: Array<{ name: string; summary: string }>
    stats: Array<{ value: string; label: string }>
    offerEyebrow: string
    offerTitle: string
    offerText: string
    productsEyebrow: string
    productsTitle: string
    productsText: string
    productsButton: string
    industriesEyebrow: string
    industriesTitle: string
    industriesText: string
    deliverEyebrow: string
    deliverTitle: string
    deliverText: string
    deliverImage: string
    workflowDisplayMode: 'full' | 'summary'
    workflowButton: string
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
    sectionOrder: Array<SectionOrderItem<HomeSectionKey>>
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
    journeyEyebrow: string
    journeyTitle: string
    journeyIntro: string
    journeyItems: Array<{ year: string; milestone: string }>
    journeyNote: string
    trackRecordEyebrow: string
    trackRecordTitle: string
    trackRecordIntro: string
    trackRecordStats: Array<{ value: string; label: string }>
    trackRecordMapTitle: string
    trackRecordMapMode: 'svg' | 'image'
    trackRecordLayout: 'side' | 'bottom' | 'top'
    trackRecordMapImage: string
    trackRecordPlantsTitle: string
    trackRecordPlants: Array<{
      number: number
      name: string
      region: string
      note: string
      latitude: number | null
      longitude: number | null
    }>
    trackRecordHighlight: string
    clientsEyebrow: string
    clientsTitle: string
    clientsIntro: string
    clientGroups: Array<{ groupName: string; clients: string[] }>
    peopleEyebrow: string
    peopleTitle: string
    peopleIntro: string
    peopleShifts: Array<{ label: string; image: string; caption: string }>
    peopleNote: string
    whyEyebrow: string
    whyTitle: string
    whyItems: Array<{
      label: string
      image: string
      title: string
      text: string
    }>
    sectionOrder: Array<SectionOrderItem<AboutSectionKey>>
  }
  services: {
    headerImage: string
    eyebrow: string
    title: string
    intro: string
    businessLinesEyebrow: string
    businessLinesTitle: string
    businessLinesIntro: string
    businessLines: Array<{
      title: string
      description: string
    }>
    techEyebrow: string
    techTitle: string
    techIntro: string
    techServicesHeading: string
    techServicesIntro: string
    techServices: Array<{
      service: string
      description: string
    }>
    techCoverageHeading: string
    techCoverageIntro: string
    techCoverage: Array<{
      industry: string
      areas: string
    }>
    workflowEyebrow: string
    workflowTitle: string
    workflowIntro: string
    workflowPhases: Array<{
      phaseTitle: string
      durationSummary: string
      steps: Array<{
        icon: WorkflowIconKey
        timing: string
        title: string
        hasAlternative: boolean
      }>
      alternativePosition: 'above' | 'side'
      alternativeLabel: string
      alternativeItems: Array<{
        icon: WorkflowIconKey
        title: string
      }>
      alternativeText: string
    }>
    equipmentEyebrow: string
    equipmentTitle: string
    equipmentIntro: string
    equipmentGroups: Array<{
      groupName: string
      photos: Array<{
        image: string
        caption: string
      }>
    }>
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
    sectionOrder: Array<SectionOrderItem<ServicesSectionKey>>
  }
  productsPage: {
    headerImage: string
    eyebrow: string
    title: string
    intro: string
    allTabLabel: string
    allEyebrow: string
    categoryEyebrow: string
    allTitle: string
    inquiryLabel: string
    brochureLabel: string
    emptyTitle: string
    emptyText: string
    provenEyebrow: string
    provenTitle: string
    provenIntro: string
    provenItems: Array<{
      title: string
      highlight: string
      description: string
      images: Array<{
        image: string
        caption: string
      }>
    }>
    sectionOrder: Array<SectionOrderItem<ProductsPageSectionKey>>
  }
  industries: {
    headerImage: string
    eyebrow: string
    title: string
    intro: string
    recordEyebrow: string
    recordTitle: string
    recordIntro: string
    recordColClient: string
    recordColUnit: string
    recordColYear: string
    recordColWork: string
    recordGroups: Array<{
      groupName: string
      rows: Array<{
        client: string
        unit: string
        year: string
        work: string
      }>
    }>
    recordFootnote: string
    kilnEyebrow: string
    kilnTitle: string
    kilnIntro: string
    kilnCases: Array<{
      title: string
      location: string
      year: string
      image: string
      metrics: Array<{ value: string; label: string }>
      description: string
    }>
    kilnEmergencyLabel: string
    kilnEmergencyText: string
    limeEyebrow: string
    limeTitle: string
    limeIntro: string
    limeLabelLocation: string
    limeLabelPeriod: string
    limeLabelWork: string
    limeLabelSize: string
    limeLabelManpower: string
    limeCases: Array<{
      title: string
      image: string
      location: string
      period: string
      work: string
      size: string
      manpower: string
    }>
    limeRecentTitle: string
    limeRecentItems: string[]
    grindingEyebrow: string
    grindingTitle: string
    grindingIntro: string
    grindingResultHeading: string
    grindingResultImage: string
    grindingResultStat: string
    grindingResultText: string
    grindingTeamHeading: string
    grindingTeamImages: Array<{
      image: string
      caption: string
    }>
    grindingTeamCaption: string
    grindingTableHeading: string
    grindingTableColYear: string
    grindingTableColPlant: string
    grindingTableColQty: string
    grindingTableRows: Array<{
      year: string
      plant: string
      qty: string
    }>
    grindingTableTotalLabel: string
    grindingTableTotalValue: string
    grindingHighlightStat: string
    grindingHighlightText: string
    items: Array<{
      title: string
      text: string
      image: string
    }>
    sectionOrder: Array<SectionOrderItem<ProjectsSectionKey>>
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
    sectionOrder: Array<SectionOrderItem<PartnersSectionKey>>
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

  const [
    general,
    home,
    about,
    services,
    productsPage,
    industries,
    partners,
    contact,
    downloads,
  ] = await Promise.all([
    payload.findGlobal({ slug: 'general', depth: 1, overrideAccess: true }),
    payload.findGlobal({ slug: 'home', depth: 1, overrideAccess: true }),
    payload.findGlobal({ slug: 'about', depth: 1, overrideAccess: true }),
    payload.findGlobal({ slug: 'services', depth: 1, overrideAccess: true }),
    payload.findGlobal({ slug: 'products-page', depth: 1, overrideAccess: true }),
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
      businessLines: (home.businessLines ?? [])
        .map((item) => ({
          name: str(item.name),
          summary: str(item.summary),
        }))
        .filter((item) => item.name),
      stats: (home.stats ?? []).map((item) => ({
        value: str(item.value),
        label: str(item.label),
      })),
      offerEyebrow: str(home.offerEyebrow),
      offerTitle: str(home.offerTitle),
      offerText: str(home.offerText),
      productsEyebrow: str(home.productsEyebrow),
      productsTitle: str(home.productsTitle),
      productsText: str(home.productsText),
      productsButton: str(home.productsButton),
      industriesEyebrow: str(home.industriesEyebrow),
      industriesTitle: str(home.industriesTitle),
      industriesText: str(home.industriesText),
      deliverEyebrow: str(home.deliverEyebrow),
      deliverTitle: str(home.deliverTitle),
      deliverText: str(home.deliverText),
      deliverImage: mediaUrl(home.deliverImage),
      workflowDisplayMode: home.workflowDisplayMode === 'summary' ? 'summary' : 'full',
      workflowButton: str(home.workflowButton) || 'View Full Workflow',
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
      sectionOrder: resolveSectionOrder(home.sectionOrder, DEFAULT_HOME_SECTION_ORDER),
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
      journeyEyebrow: str(about.journeyEyebrow),
      journeyTitle: str(about.journeyTitle),
      journeyIntro: str(about.journeyIntro),
      journeyItems: (about.journeyItems ?? [])
        .map((item) => ({
          year: str(item.year),
          milestone: str(item.milestone),
        }))
        .filter((item) => item.year || item.milestone),
      journeyNote: str(about.journeyNote),
      trackRecordEyebrow: str(about.trackRecordEyebrow),
      trackRecordTitle: str(about.trackRecordTitle),
      trackRecordIntro: str(about.trackRecordIntro),
      trackRecordStats: (about.trackRecordStats ?? [])
        .map((item) => ({
          value: str(item.value),
          label: str(item.label),
        }))
        .filter((item) => item.value || item.label),
      trackRecordMapTitle: str(about.trackRecordMapTitle),
      trackRecordMapMode: about.trackRecordMapMode === 'image' ? 'image' : 'svg',
      trackRecordLayout:
        about.trackRecordLayout === 'top' || about.trackRecordLayout === 'bottom'
          ? about.trackRecordLayout
          : 'side',
      trackRecordMapImage: mediaUrl(about.trackRecordMapImage),
      trackRecordPlantsTitle: str(about.trackRecordPlantsTitle),
      trackRecordPlants: (about.trackRecordPlants ?? [])
        .map((item, idx) => ({
          number: typeof item.number === 'number' && !Number.isNaN(item.number) ? item.number : idx + 1,
          name: str(item.name),
          region: str(item.region),
          note: str(item.note),
          latitude:
            typeof item.latitude === 'number' && !Number.isNaN(item.latitude) ? item.latitude : null,
          longitude:
            typeof item.longitude === 'number' && !Number.isNaN(item.longitude)
              ? item.longitude
              : null,
        }))
        .filter((item) => item.name),
      trackRecordHighlight: str(about.trackRecordHighlight),
      clientsEyebrow: str(about.clientsEyebrow),
      clientsTitle: str(about.clientsTitle),
      clientsIntro: str(about.clientsIntro),
      clientGroups: (about.clientGroups ?? [])
        .map((group) => ({
          groupName: str(group.groupName),
          clients: (group.clients ?? []).map((c) => str(c.name)).filter(Boolean),
        }))
        .filter((g) => g.groupName && g.clients.length > 0),
      peopleEyebrow: str(about.peopleEyebrow),
      peopleTitle: str(about.peopleTitle),
      peopleIntro: str(about.peopleIntro),
      peopleShifts: (about.peopleShifts ?? [])
        .map((shift) => ({
          label: str(shift.label),
          image: mediaUrl(shift.image),
          caption: str(shift.caption),
        }))
        .filter((s) => s.label || s.image),
      peopleNote: str(about.peopleNote),
      whyEyebrow: str(about.whyEyebrow),
      whyTitle: str(about.whyTitle),
      whyItems: (about.whyItems ?? []).map((item) => ({
        label: str(item.label),
        image: mediaUrl(item.image),
        title: str(item.title),
        text: str(item.text),
      })),
      sectionOrder: resolveSectionOrder(about.sectionOrder, DEFAULT_ABOUT_SECTION_ORDER),
    },
    services: {
      headerImage: mediaUrl(services.headerImage) || servicesGallery[0]?.image || heroImage,
      eyebrow: str(services.eyebrow),
      title: str(services.title),
      intro: str(services.intro),
      businessLinesEyebrow: str(services.businessLinesEyebrow),
      businessLinesTitle: str(services.businessLinesTitle),
      businessLinesIntro: str(services.businessLinesIntro),
      businessLines: (services.businessLines ?? [])
        .map((line) => ({
          title: str(line.title),
          description: str(line.description),
        }))
        .filter((line) => line.title),
      techEyebrow: str(services.techEyebrow),
      techTitle: str(services.techTitle),
      techIntro: str(services.techIntro),
      techServicesHeading: str(services.techServicesHeading),
      techServicesIntro: str(services.techServicesIntro),
      techServices: (services.techServices ?? [])
        .map((row) => ({
          service: str(row.service),
          description: str(row.description),
        }))
        .filter((row) => row.service),
      techCoverageHeading: str(services.techCoverageHeading),
      techCoverageIntro: str(services.techCoverageIntro),
      techCoverage: (services.techCoverage ?? [])
        .map((row) => ({
          industry: str(row.industry),
          areas: str(row.areas),
        }))
        .filter((row) => row.industry),
      workflowEyebrow: str(services.workflowEyebrow),
      workflowTitle: str(services.workflowTitle),
      workflowIntro: str(services.workflowIntro),
      workflowPhases: (services.workflowPhases ?? [])
        .map((phase) => ({
          phaseTitle: str(phase.phaseTitle),
          durationSummary: str(phase.durationSummary),
          steps: (phase.steps ?? [])
            .map((step) => ({
              icon: resolveWorkflowIcon(step.icon, 'factory'),
              timing: str(step.timing),
              title: str(step.title),
              hasAlternative: Boolean(step.hasAlternative),
            }))
            .filter((step) => step.title),
          alternativePosition: (phase.alternativePosition === 'side' ? 'side' : 'above') as
            | 'above'
            | 'side',
          alternativeLabel: str(phase.alternativeLabel),
          alternativeItems: (phase.alternativeItems ?? [])
            .map((alt) => ({
              icon: resolveWorkflowIcon(alt.icon, 'robot'),
              title: str(alt.title),
            }))
            .filter((alt) => alt.title),
          alternativeText: str(phase.alternativeText),
        }))
        .filter((phase) => phase.phaseTitle),
      equipmentEyebrow: str(services.equipmentEyebrow),
      equipmentTitle: str(services.equipmentTitle),
      equipmentIntro: str(services.equipmentIntro),
      equipmentGroups: (services.equipmentGroups ?? [])
        .map((group) => ({
          groupName: str(group.groupName),
          photos: (group.photos ?? [])
            .map((photo) => ({
              image: mediaUrl(photo.image),
              caption: str(photo.caption),
            }))
            .filter((photo) => photo.image),
        }))
        .filter((group) => group.groupName && group.photos.length > 0),
      items: servicesItems,
      gallery: servicesGallery,
      sectionOrder: resolveSectionOrder(services.sectionOrder, DEFAULT_SERVICES_SECTION_ORDER),
    },
    productsPage: {
      headerImage: mediaUrl(productsPage.headerImage),
      eyebrow: str(productsPage.eyebrow) || str(general.navProducts),
      title: str(productsPage.title) || str(general.navProducts),
      intro: str(productsPage.intro),
      allTabLabel: str(productsPage.allTabLabel) || 'All',
      allEyebrow: str(productsPage.allEyebrow) || 'All Products',
      categoryEyebrow: str(productsPage.categoryEyebrow) || 'Product Line',
      allTitle: str(productsPage.allTitle) || 'All Industrial Products',
      inquiryLabel: str(productsPage.inquiryLabel) || 'Inquiry',
      brochureLabel: str(productsPage.brochureLabel) || 'Brochure PDF',
      emptyTitle: str(productsPage.emptyTitle) || 'No products available yet',
      emptyText: str(productsPage.emptyText),
      provenEyebrow: str(productsPage.provenEyebrow),
      provenTitle: str(productsPage.provenTitle),
      provenIntro: str(productsPage.provenIntro),
      provenItems: (productsPage.provenItems ?? [])
        .map((item) => ({
          title: str(item.title),
          highlight: str(item.highlight),
          description: str(item.description),
          images: (item.images ?? [])
            .map((img) => ({
              image: mediaUrl(img.image),
              caption: str(img.caption),
            }))
            .filter((img) => img.image),
        }))
        .filter((item) => item.title),
      sectionOrder: resolveSectionOrder(
        productsPage.sectionOrder,
        DEFAULT_PRODUCTS_PAGE_SECTION_ORDER,
      ),
    },
    industries: {
      headerImage: mediaUrl(industries.headerImage) || industriesItems[0]?.image || heroImage,
      eyebrow: str(industries.eyebrow),
      title: str(industries.title),
      intro: str(industries.intro),
      recordEyebrow: str(industries.recordEyebrow),
      recordTitle: str(industries.recordTitle),
      recordIntro: str(industries.recordIntro),
      recordColClient: str(industries.recordColClient) || 'Client',
      recordColUnit: str(industries.recordColUnit) || 'Unit',
      recordColYear: str(industries.recordColYear) || 'Year',
      recordColWork: str(industries.recordColWork) || 'Work',
      recordGroups: (industries.recordGroups ?? [])
        .map((group) => ({
          groupName: str(group.groupName),
          rows: (group.rows ?? [])
            .map((row) => ({
              client: str(row.client),
              unit: str(row.unit),
              year: str(row.year),
              work: str(row.work),
            }))
            .filter((row) => row.client || row.work),
        }))
        .filter((group) => group.groupName && group.rows.length > 0),
      recordFootnote: str(industries.recordFootnote),
      kilnEyebrow: str(industries.kilnEyebrow),
      kilnTitle: str(industries.kilnTitle),
      kilnIntro: str(industries.kilnIntro),
      kilnCases: (industries.kilnCases ?? [])
        .map((c) => ({
          title: str(c.title),
          location: str(c.location),
          year: str(c.year),
          image: mediaUrl(c.image),
          metrics: (c.metrics ?? [])
            .map((m) => ({ value: str(m.value), label: str(m.label) }))
            .filter((m) => m.value || m.label),
          description: str(c.description),
        }))
        .filter((c) => c.title),
      kilnEmergencyLabel: str(industries.kilnEmergencyLabel),
      kilnEmergencyText: str(industries.kilnEmergencyText),
      limeEyebrow: str(industries.limeEyebrow),
      limeTitle: str(industries.limeTitle),
      limeIntro: str(industries.limeIntro),
      limeLabelLocation: str(industries.limeLabelLocation) || 'Location',
      limeLabelPeriod: str(industries.limeLabelPeriod) || 'Period',
      limeLabelWork: str(industries.limeLabelWork) || 'Work',
      limeLabelSize: str(industries.limeLabelSize) || 'Size',
      limeLabelManpower: str(industries.limeLabelManpower) || 'Manpower',
      limeCases: (industries.limeCases ?? [])
        .map((c) => ({
          title: str(c.title),
          image: mediaUrl(c.image),
          location: str(c.location),
          period: str(c.period),
          work: str(c.work),
          size: str(c.size),
          manpower: str(c.manpower),
        }))
        .filter((c) => c.title),
      limeRecentTitle: str(industries.limeRecentTitle),
      limeRecentItems: (industries.limeRecentItems ?? [])
        .map((item) => str(item.text))
        .filter(Boolean),
      grindingEyebrow: str(industries.grindingEyebrow),
      grindingTitle: str(industries.grindingTitle),
      grindingIntro: str(industries.grindingIntro),
      grindingResultHeading: str(industries.grindingResultHeading),
      grindingResultImage: mediaUrl(industries.grindingResultImage),
      grindingResultStat: str(industries.grindingResultStat),
      grindingResultText: str(industries.grindingResultText),
      grindingTeamHeading: str(industries.grindingTeamHeading),
      grindingTeamImages: (industries.grindingTeamImages ?? [])
        .map((img) => ({
          image: mediaUrl(img.image),
          caption: str(img.caption),
        }))
        .filter((img) => img.image),
      grindingTeamCaption: str(industries.grindingTeamCaption),
      grindingTableHeading: str(industries.grindingTableHeading),
      grindingTableColYear: str(industries.grindingTableColYear) || 'Year',
      grindingTableColPlant: str(industries.grindingTableColPlant) || 'Plant',
      grindingTableColQty: str(industries.grindingTableColQty) || 'Qty (t)',
      grindingTableRows: (industries.grindingTableRows ?? [])
        .map((row) => ({
          year: str(row.year),
          plant: str(row.plant),
          qty: str(row.qty),
        }))
        .filter((row) => row.plant),
      grindingTableTotalLabel: str(industries.grindingTableTotalLabel) || 'Total',
      grindingTableTotalValue: str(industries.grindingTableTotalValue),
      grindingHighlightStat: str(industries.grindingHighlightStat),
      grindingHighlightText: str(industries.grindingHighlightText),
      items: industriesItems,
      sectionOrder: resolveSectionOrder(industries.sectionOrder, DEFAULT_PROJECTS_SECTION_ORDER),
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
      sectionOrder: resolveSectionOrder(partners.sectionOrder, DEFAULT_PARTNERS_SECTION_ORDER),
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

export const getCachedProductsCatalog = unstable_cache(getProductsCatalog, ['products-catalog'], {
  tags: ['site-content'],
})
