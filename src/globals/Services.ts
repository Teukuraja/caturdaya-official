import type { GlobalConfig } from 'payload'

import {
  globalAccess,
  globalHooks,
  globalLivePreview,
  mediaField,
  textareaField,
  textField,
} from './shared'

export const Services: GlobalConfig = {
  slug: 'services',
  label: 'Services',
  admin: {
    group: 'Konten',
    livePreview: globalLivePreview('/services'),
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
          label: 'Daftar Layanan',
          fields: [
            {
              name: 'items',
              label: 'Daftar',
              type: 'array',
              maxRows: 50,
              fields: [
                textField('title', 'Judul'),
                textareaField('summary', 'Ringkasan'),
                textareaField('text', 'Teks'),
                mediaField('image', 'Foto'),
              ],
            },
          ],
        },
        {
          label: 'Galeri',
          fields: [
            {
              name: 'gallery',
              label: 'Galeri',
              type: 'array',
              maxRows: 50,
              fields: [mediaField('image', 'Foto'), textField('caption', 'Keterangan foto')],
            },
          ],
        },
      ],
    },
  ],
}
