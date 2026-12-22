import type { GlobalConfig } from 'payload'

import {
  globalAccess,
  globalHooks,
  globalLivePreview,
  mediaField,
  textareaField,
  textField,
} from './shared'

export const About: GlobalConfig = {
  slug: 'about',
  label: 'About',
  admin: {
    group: 'Konten',
    livePreview: globalLivePreview('/about'),
  },
  access: globalAccess,
  hooks: globalHooks,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Profil',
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
            mediaField('image', 'Foto'),
            {
              name: 'paragraphs',
              label: 'Paragraf',
              type: 'array',
              maxRows: 50,
              fields: [textareaField('text', 'Teks')],
            },
          ],
        },
        {
          label: 'Visi & Misi',
          fields: [
            textField('visionTitle', 'Judul visi'),
            textareaField('visionText', 'Teks visi'),
            textField('missionTitle', 'Judul misi'),
            textareaField('missionText', 'Teks misi'),
          ],
        },
        {
          label: 'Keunggulan',
          fields: [
            textField('whyEyebrow', 'Label bagian keunggulan'),
            textField('whyTitle', 'Judul bagian keunggulan'),
            {
              name: 'whyItems',
              label: 'Daftar keunggulan',
              type: 'array',
              maxRows: 50,
              fields: [
                textField('label', 'Keterangan'),
                mediaField('image', 'Foto'),
                textField('title', 'Judul'),
                textareaField('text', 'Teks'),
              ],
            },
          ],
        },
      ],
    },
  ],
}
