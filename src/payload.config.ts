import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { en } from '@payloadcms/translations/languages/en'
import { id } from '@payloadcms/translations/languages/id'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { ContactSubmissions } from './collections/ContactSubmissions'
import { Media } from './collections/Media'
import { ProductCategories } from './collections/ProductCategories'
import { Products } from './collections/Products'
import { Users } from './collections/Users'
import { About } from './globals/About'
import { Contact } from './globals/Contact'
import { Downloads } from './globals/Downloads'
import { General } from './globals/General'
import { Home } from './globals/Home'
import { Industries } from './globals/Industries'
import { Partners } from './globals/Partners'
import { ProductsPage } from './globals/ProductsPage'
import { Services } from './globals/Services'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const smtpHost = process.env.SMTP_HOST?.trim()
const smtpPort = Number(process.env.SMTP_PORT || 587)
const defaultFromAddress = process.env.SMTP_FROM_ADDRESS?.trim() || 'no-reply@caturdaya.co.id'
const defaultFromName = process.env.SMTP_FROM_NAME?.trim() || 'PT Caturdaya Gema Industri'

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      afterNavLinks: ['./components/admin/ViewSiteLink#ViewSiteLink'],
    },
    livePreview: {
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 375, height: 667 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  i18n: {
    fallbackLanguage: 'en',
    supportedLanguages: {
      id,
      en,
    },
  },
  ...(smtpHost
    ? {
        email: nodemailerAdapter({
          defaultFromAddress,
          defaultFromName,
          skipVerify: true,
          transportOptions: {
            host: smtpHost,
            port: smtpPort,
            secure: smtpPort === 465,
            ...(process.env.SMTP_USER
              ? {
                  auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS || '',
                  },
                }
              : {}),
          },
        }),
      }
    : {}),
  collections: [Users, Media, ContactSubmissions, ProductCategories, Products],
  globals: [General, Home, About, Services, ProductsPage, Industries, Partners, Contact, Downloads],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: {
        media: true,
      },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
})
