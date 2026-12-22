import type { GlobalConfig } from 'payload'

import { globalAccess, globalHooks, globalLivePreview, mediaField } from './shared'

export const Downloads: GlobalConfig = {
  slug: 'downloads',
  label: 'Downloads / Dokumen',
  admin: {
    group: 'Konten',
    livePreview: globalLivePreview('/downloads'),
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
              name: 'showDownloadSectionOnHome',
              label: 'Tampilkan tombol download di Beranda',
              type: 'checkbox',
              defaultValue: true,
              admin: {
                description:
                  'Aktifkan untuk menampilkan bagian & tombol unduh dokumen utama di Beranda (/). Jika dimatikan, bagian download di Beranda disembunyikan dan tautan "Download the List" di top bar mengarah ke /downloads.',
              },
            },
            {
              name: 'items',
              label: 'Daftar dokumen',
              type: 'array',
              maxRows: 50,
              admin: {
                description:
                  'Seluruh dokumen dalam daftar ini tampil lengkap di halaman /downloads. Hanya 1 dokumen utama (urutan pertama yang dicentang) yang ditampilkan di Beranda (/).',
              },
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
                {
                  name: 'showOnHome',
                  label: 'Tampilkan sebagai dokumen utama di Beranda',
                  type: 'checkbox',
                  defaultValue: false,
                  admin: {
                    description:
                      'Hanya 1 dokumen utama (item pertama yang dicentang) yang tampil di Beranda dan tautan top bar. Semua dokumen lainnya tetap muncul lengkap di /downloads.',
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
