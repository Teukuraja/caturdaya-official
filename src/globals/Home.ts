import type { GlobalConfig } from 'payload'

import { globalAccess, globalHooks, mediaField, textareaField, textField } from './shared'

export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Halaman utama',
  admin: {
    group: 'Konten',
    livePreview: {
      url: ({ req }) => {
        const origin =
          req.origin && req.origin !== 'null'
            ? req.origin
            : process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
        return `${origin.replace(/\/+$/, '')}/`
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
          label: 'Pembuka & Angka',
          fields: [
            textField('heroEyebrow', 'Label pembuka'),
            textField('heroTitle', 'Judul pembuka'),
            textareaField('heroText', 'Teks pembuka'),
            mediaField('heroImage', 'Foto pembuka'),
            textField('primaryButton', 'Tombol utama'),
            textField('secondaryButton', 'Tombol kedua'),
            {
              name: 'stats',
              label: 'Angka',
              type: 'array',
              maxRows: 50,
              fields: [textField('value', 'Nilai'), textField('label', 'Keterangan')],
            },
          ],
        },
        {
          label: 'Layanan & Industri',
          fields: [
            textField('offerEyebrow', 'Label bagian layanan'),
            textField('offerTitle', 'Judul bagian layanan'),
            textareaField('offerText', 'Teks bagian layanan'),
            textField('industriesEyebrow', 'Label bagian industri'),
            textField('industriesTitle', 'Judul bagian industri'),
            textareaField('industriesText', 'Teks bagian industri'),
          ],
        },
        {
          label: 'Cara Kerja & Visi Misi',
          fields: [
            textField('deliverEyebrow', 'Label bagian cara kerja'),
            textField('deliverTitle', 'Judul bagian cara kerja'),
            textareaField('deliverText', 'Teks bagian cara kerja'),
            mediaField('deliverImage', 'Foto bagian cara kerja'),
            textField('pillarsButton', 'Tombol di bawah tiga keunggulan'),
            textField('directionEyebrow', 'Label bagian visi & misi'),
            textField('directionTitle', 'Judul bagian visi & misi'),
          ],
        },
        {
          label: 'Mitra, Pengalaman & Ajakan',
          fields: [
            textField('partnersEyebrow', 'Label bagian mitra'),
            textField('partnersTitle', 'Judul bagian mitra'),
            textareaField('partnersText', 'Teks bagian mitra'),
            textField('partnersButton', 'Tombol semua mitra'),
            textField('referenceEyebrow', 'Label bagian daftar pengalaman'),
            textField('referenceTitle', 'Judul bagian daftar pengalaman'),
            textareaField('referenceText', 'Teks bagian daftar pengalaman'),
            textField('referenceButton', 'Tombol daftar pengalaman'),
            mediaField('referenceFile', 'Berkas daftar pengalaman (PDF)'),
            textField('ctaTitle', 'Judul ajakan kontak'),
            textareaField('ctaText', 'Teks ajakan kontak'),
            textField('ctaButton', 'Tombol ajakan kontak'),
            {
              name: 'ctaImage',
              label: 'Foto latar ajakan kontak',
              type: 'upload',
              relationTo: 'media',
              required: false,
            },
          ],
        },
      ],
    },
  ],
}
