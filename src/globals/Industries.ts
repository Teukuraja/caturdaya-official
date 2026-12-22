import type { GlobalConfig } from 'payload'

import {
  globalAccess,
  globalHooks,
  globalLivePreview,
  mediaField,
  textareaField,
  textField,
} from './shared'

export const Industries: GlobalConfig = {
  slug: 'industries',
  label: 'Projects / Industri',
  admin: {
    group: 'Konten',
    livePreview: globalLivePreview('/projects'),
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
          label: 'Daftar Industri',
          fields: [
            {
              name: 'items',
              label: 'Daftar',
              type: 'array',
              maxRows: 50,
              fields: [
                textField('title', 'Judul'),
                textareaField('text', 'Teks'),
                mediaField('image', 'Foto'),
              ],
            },
          ],
        },
      ],
    },
  ],
}
