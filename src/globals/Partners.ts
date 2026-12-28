import type { GlobalConfig } from 'payload'

import {
  globalAccess,
  globalHooks,
  globalLivePreview,
  textareaField,
  textField,
} from './shared'

const PARTNERS_SECTION_OPTIONS = [
  { label: 'Daftar Prinsipal & Mitra', value: 'partnersGrid' },
  { label: 'Banner Ajakan Kontak (CTA)', value: 'cta' },
]

export const Partners: GlobalConfig = {
  slug: 'partners',
  label: 'Partners',
  admin: {
    group: 'Konten',
    livePreview: globalLivePreview('/partners'),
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
              name: 'headerImage',
              label: 'Foto Header Halaman',
              type: 'upload',
              relationTo: 'media',
              required: false,
            },
            textField('eyebrow', 'Label kecil'),
            textField('title', 'Judul'),
            textareaField('intro', 'Pengantar'),
          ],
        },
        {
          label: 'Daftar Mitra',
          fields: [
            {
              name: 'items',
              label: 'Daftar',
              type: 'array',
              maxRows: 50,
              fields: [
                textField('name', 'Nama'),
                textField('product', 'Produk'),
                {
                  name: 'logo',
                  label: 'Logo (opsional — kosongkan untuk menyembunyikan slot logo)',
                  type: 'upload',
                  relationTo: 'media',
                  required: false,
                },
                textareaField('text', 'Teks'),
                {
                  name: 'url',
                  label: 'Tautan website (opsional)',
                  type: 'text',
                  required: false,
                  maxLength: 5000,
                },
              ],
            },
          ],
        },
        {
          label: 'Urutan Bagian',
          fields: [
            {
              name: 'sectionOrder',
              label: 'Urutan & Visibilitas Bagian Partners',
              type: 'array',
              maxRows: 10,
              admin: {
                description:
                  'Geser item (drag & drop) untuk mengubah posisi section di halaman Partners (/partners), atau matikan centang "Tampilkan" untuk menyembunyikan section tertentu.',
              },
              fields: [
                {
                  name: 'sectionKey',
                  label: 'Bagian halaman',
                  type: 'select',
                  required: true,
                  options: PARTNERS_SECTION_OPTIONS,
                },
                {
                  name: 'enabled',
                  label: 'Tampilkan',
                  type: 'checkbox',
                  defaultValue: true,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
