import type { GlobalConfig } from 'payload'

import {
  globalAccess,
  globalHooks,
  globalLivePreview,
  mediaField,
  textareaField,
  textField,
} from './shared'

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
                mediaField('logo', 'Logo'),
                textareaField('text', 'Teks'),
                textField('url', 'Tautan website'),
              ],
            },
          ],
        },
      ],
    },
  ],
}
