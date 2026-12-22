import type { GlobalConfig } from 'payload'

import { globalAccess, globalHooks, mediaField } from './shared'

export const Downloads: GlobalConfig = {
  slug: 'downloads',
  label: 'Downloads / Dokumen',
  admin: {
    group: 'Konten',
    livePreview: {
      url: ({ req }) => {
        const origin =
          req.origin && req.origin !== 'null'
            ? req.origin
            : process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
        return `${origin.replace(/\/+$/, '')}/downloads`
      },
    },
  },
  access: globalAccess,
  hooks: globalHooks,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Pembuka',
          fields: [
            {
              name: 'eyebrow',
              label: 'Label kecil',
              type: 'text',
              required: true,
              maxLength: 5000,
              defaultValue: 'RESOURCE LIBRARY',
            },
            {
              name: 'title',
              label: 'Judul',
              type: 'text',
              required: true,
              maxLength: 5000,
              defaultValue: 'Downloads & Documents',
            },
            {
              name: 'intro',
              label: 'Pengantar',
              type: 'textarea',
              required: true,
              maxLength: 5000,
              defaultValue:
                'Company profiles, reference lists, and technical brochures — all available for download.',
            },
          ],
        },
        {
          label: 'Label',
          fields: [
            {
              name: 'allTabLabel',
              label: 'Label tab semua',
              type: 'text',
              required: true,
              maxLength: 5000,
              defaultValue: 'All',
            },
            {
              name: 'allEyebrow',
              label: 'Label kecil semua dokumen',
              type: 'text',
              required: true,
              maxLength: 5000,
              defaultValue: 'ALL DOCUMENTS',
            },
            {
              name: 'allTitle',
              label: 'Judul semua dokumen',
              type: 'text',
              required: true,
              maxLength: 5000,
              defaultValue: 'Available Downloads',
            },
            {
              name: 'downloadLabel',
              label: 'Label tombol unduh',
              type: 'text',
              required: true,
              maxLength: 5000,
              defaultValue: 'Download PDF',
            },
            {
              name: 'emptyText',
              label: 'Teks jika kategori kosong',
              type: 'text',
              required: true,
              maxLength: 5000,
              defaultValue: 'No documents available in this category.',
            },
          ],
        },
        {
          label: 'Daftar Dokumen',
          fields: [
            {
              name: 'items',
              label: 'Daftar dokumen',
              type: 'array',
              maxRows: 50,
              fields: [
                {
                  name: 'category',
                  label: 'Kategori',
                  type: 'text',
                  required: true,
                  maxLength: 5000,
                },
                {
                  name: 'title',
                  label: 'Judul dokumen',
                  type: 'text',
                  required: true,
                  maxLength: 5000,
                },
                mediaField('file', 'Berkas PDF'),
              ],
            },
          ],
        },
      ],
    },
  ],
}
