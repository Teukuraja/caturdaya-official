import fs from 'node:fs'
import path from 'node:path'
import { getPayload, type GlobalSlug } from 'payload'

import config from '../payload.config'

const MEDIA_ALT_MAP: Record<string, string> = {
  'caturdaya-logo.png': 'Logo PT Caturdaya Gema Industri',
  'hero.jpg': 'Layanan pembongkaran dan pemasangan refraktori PT Caturdaya Gema Industri',
  'about.jpg': 'Profil perusahaan PT Caturdaya Gema Industri',
  'service-trading.jpg': 'Perdagangan umum produk industri PT Caturdaya Gema Industri',
  'industry-cement.jpg': 'Proyek refraktori industri semen',
  'industry-pulp.jpg': 'Proyek refraktori industri pulp dan kertas',
  'industry-lime.jpg': 'Proyek refraktori industri kapur',
  'work-1.jpg': 'Pengarahan tim lapangan PT Caturdaya Gema Industri',
  'work-2.jpg': 'Pengukuran lapisan refraktori di dalam kiln',
  'partner-polychem.png': 'Logo PT Polychem Indonesia',
  'partner-longwear.png': 'Logo Longwear Ltd.',
  'partner-lechler.png': 'Logo Lechler',
  'partner-xoptix.png': 'Logo Xoptix',
  'list-of-experience.pdf': 'Daftar Pengalaman Pemasangan Refraktori PT Caturdaya Gema Industri',
}

const GLOBAL_SLUGS: readonly GlobalSlug[] = [
  'general',
  'home',
  'about',
  'services',
  'industries',
  'partners',
  'contact',
]

function resolveSeedMediaDir(): string {
  const candidates = [
    path.resolve(process.cwd(), 'seed', 'media'),
    path.resolve(process.cwd(), 'media'),
  ]
  for (const dir of candidates) {
    if (fs.existsSync(dir)) {
      return dir
    }
  }
  throw new Error(`Seed media directory not found. Checked: ${candidates.join(', ')}`)
}

function replaceMediaPaths(value: unknown, mediaIds: Map<string, number>): unknown {
  if (typeof value === 'string') {
    if (value.startsWith('media/')) {
      const id = mediaIds.get(value)
      if (id === undefined) {
        throw new Error(`Referenced media "${value}" was not found in uploaded media map.`)
      }
      return id
    }
    return value
  }

  if (Array.isArray(value)) {
    return value.map((item) => replaceMediaPaths(item, mediaIds))
  }

  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      out[key] = replaceMediaPaths(val, mediaIds)
    }
    return out
  }

  return value
}

function normalizeGlobalData(slug: GlobalSlug, data: Record<string, unknown>): Record<string, unknown> {
  if (slug === 'about' && Array.isArray(data.paragraphs)) {
    return {
      ...data,
      paragraphs: data.paragraphs.map((entry) =>
        typeof entry === 'string' ? { text: entry } : entry,
      ),
    }
  }
  return data
}

async function runSeed(): Promise<void> {
  const payload = await getPayload({ config })

  try {
    const mediaDir = resolveSeedMediaDir()
    const contentPath = path.resolve(process.cwd(), 'seed', 'content.json')
    if (!fs.existsSync(contentPath)) {
      throw new Error(`Seed content file not found at ${contentPath}`)
    }

    const rawContent = JSON.parse(fs.readFileSync(contentPath, 'utf8')) as Record<
      string,
      Record<string, unknown>
    >

    const mediaIds = new Map<string, number>()
    let uploadedCount = 0
    let reusedCount = 0

    for (const [filename, alt] of Object.entries(MEDIA_ALT_MAP)) {
      const existing = await payload.find({
        collection: 'media',
        where: {
          filename: {
            equals: filename,
          },
        },
        limit: 1,
        overrideAccess: true,
      })

      const existingDoc = existing.docs[0]
      if (existingDoc) {
        mediaIds.set(`media/${filename}`, existingDoc.id)
        reusedCount += 1
        continue
      }

      const filePath = path.join(mediaDir, filename)
      if (!fs.existsSync(filePath)) {
        throw new Error(`Missing seed media file: ${filePath}`)
      }

      const created = await payload.create({
        collection: 'media',
        data: { alt },
        filePath,
        overrideAccess: true,
      })

      mediaIds.set(`media/${filename}`, created.id)
      uploadedCount += 1
    }

    const totalMedia = await payload.count({
      collection: 'media',
      overrideAccess: true,
    })

    console.log(
      `[seed] Media synced: ${uploadedCount} uploaded, ${reusedCount} reused (total in DB: ${totalMedia.totalDocs})`,
    )

    for (const slug of GLOBAL_SLUGS) {
      const section = rawContent[slug]
      if (!section) {
        throw new Error(`Missing section "${slug}" in ${contentPath}`)
      }

      const withMediaIds = replaceMediaPaths(section, mediaIds) as Record<string, unknown>
      const normalized = normalizeGlobalData(slug, withMediaIds)

      await payload.updateGlobal({
        slug,
        data: normalized as never,
        overrideAccess: true,
        context: {
          disableRevalidate: true,
        },
      })

      console.log(`[seed] Updated global: ${slug}`)
    }

    console.log('[seed] All 7 globals seeded successfully.')
  } finally {
    await payload.destroy()
  }
}

await runSeed()
