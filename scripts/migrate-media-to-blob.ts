/**
 * Migrates existing `media` documents from the local `media/` folder to Vercel Blob.
 *
 * - Re-uses the existing documents (same IDs), so relations in globals stay intact.
 * - Never deletes documents or the local files in `media/`.
 * - Safe & idempotent: skips documents already present on Vercel Blob (by URL, `_objectkey`, or existing Blob store pathname).
 *
 * Run: npx tsx scripts/migrate-media-to-blob.ts
 */
import { list } from '@vercel/blob'
import dotenv from 'dotenv'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

// 1. Load env first: payload.config.ts reads BLOB_READ_WRITE_TOKEN when it is evaluated.
const root = process.cwd()
for (const file of ['.env.local', '.env']) {
  const envPath = path.resolve(root, file)
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath })
  }
}

const blobToken = process.env.BLOB_READ_WRITE_TOKEN?.trim()
if (!blobToken) {
  console.error('❌ BLOB_READ_WRITE_TOKEN kosong. Tambahkan ke .env lalu jalankan ulang.')
  process.exit(1)
}

const BLOB_HOST = 'blob.vercel-storage.com'

async function listExistingBlobPaths(token: string): Promise<Set<string>> {
  const paths = new Set<string>()
  let cursor: string | undefined
  do {
    const res = await list({ token, limit: 1000, cursor })
    for (const blob of res.blobs) {
      paths.add(blob.pathname)
      paths.add(path.posix.basename(blob.pathname))
    }
    cursor = res.hasMore ? res.cursor : undefined
  } while (cursor)
  return paths
}

function getDocFilenames(doc: Record<string, unknown>): string[] {
  const names: string[] = []
  if (typeof doc.filename === 'string' && doc.filename) {
    names.push(doc.filename)
  }
  const sizes = doc.sizes
  if (sizes && typeof sizes === 'object') {
    for (const entry of Object.values(sizes as Record<string, unknown>)) {
      if (entry && typeof entry === 'object') {
        const sizeFilename = (entry as Record<string, unknown>).filename
        if (typeof sizeFilename === 'string' && sizeFilename) {
          names.push(sizeFilename)
        }
      }
    }
  }
  return names
}

function isAlreadyOnBlob(doc: Record<string, unknown>, existingBlobPaths: Set<string>): boolean {
  const url = typeof doc.url === 'string' ? doc.url : ''
  const objectKey = doc._objectkey ?? doc._objectKey
  if (url.includes(BLOB_HOST) || (typeof objectKey === 'string' && objectKey.length > 0)) {
    return true
  }
  const filenames = getDocFilenames(doc)
  return filenames.length > 0 && filenames.every((name) => existingBlobPaths.has(name))
}

async function main(): Promise<void> {
  // Imported after env is loaded (static imports would be evaluated before dotenv).
  const { getPayload } = await import('payload')
  const { default: config } = await import('../src/payload.config')

  const [payload, existingBlobPaths] = await Promise.all([
    getPayload({ config }),
    listExistingBlobPaths(blobToken!),
  ])
  const mediaDir = path.resolve(root, 'media')

  let migrated = 0
  let skipped = 0
  let missing = 0
  let failed = 0

  try {
    const result = await payload.find({
      collection: 'media',
      limit: 100,
      pagination: false,
      depth: 0,
      overrideAccess: true,
    })

    console.log(`📦 ${result.docs.length} dokumen media ditemukan.\n`)

    for (const doc of result.docs) {
      const filename = doc.filename
      const label = `#${doc.id} ${filename ?? '(tanpa filename)'}`
      const rawDoc = doc as unknown as Record<string, unknown>

      if (isAlreadyOnBlob(rawDoc, existingBlobPaths)) {
        console.log(`⏭️ Skip ${label} (sudah di Vercel Blob)`)
        skipped += 1
        continue
      }

      const localPath = filename ? path.join(mediaDir, filename) : ''
      if (!filename || !fs.existsSync(localPath)) {
        console.log(`⚠️ File tidak ditemukan: ${label}`)
        missing += 1
        continue
      }

      // Copy local files to a temporary directory so we can upload and restore any files
      // removed by Payload's internal update cleanup in `media/`.
      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'media-migrate-'))
      const backupDir = path.join(tmpDir, 'backup')
      fs.mkdirSync(backupDir, { recursive: true })
      const uploadPath = path.join(tmpDir, filename)

      const relatedFiles = getDocFilenames(rawDoc)
      for (const name of relatedFiles) {
        const src = path.join(mediaDir, name)
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, path.join(backupDir, name))
        }
      }

      try {
        fs.copyFileSync(localPath, uploadPath)

        const updated = await payload.update({
          collection: 'media',
          id: doc.id,
          data: { alt: doc.alt ?? undefined },
          filePath: uploadPath,
          overwriteExistingFiles: true,
          overrideAccess: true,
          context: { disableRevalidate: true },
        })

        console.log(`✅ Berhasil ${label} → ${updated.url ?? '(tanpa url)'}`)
        migrated += 1
      } catch (error) {
        console.error(`❌ Gagal ${label}:`, error instanceof Error ? error.message : error)
        failed += 1
      } finally {
        for (const name of relatedFiles) {
          const backedUp = path.join(backupDir, name)
          const target = path.join(mediaDir, name)
          if (fs.existsSync(backedUp) && !fs.existsSync(target)) {
            fs.copyFileSync(backedUp, target)
          }
        }
        fs.rmSync(tmpDir, { recursive: true, force: true })
      }
    }
  } finally {
    await payload.destroy()
  }

  console.log('\n===== Ringkasan Migrasi =====')
  console.log(`✅ Berhasil     : ${migrated}`)
  console.log(`⏭️ Di-skip      : ${skipped}`)
  console.log(`⚠️ Tidak ada file: ${missing}`)
  console.log(`❌ Gagal        : ${failed}`)
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('❌ Migrasi berhenti karena error:', error)
    process.exit(1)
  })
