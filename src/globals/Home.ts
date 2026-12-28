import type { GlobalConfig } from 'payload'

import {
  globalAccess,
  globalHooks,
  globalLivePreview,
  mediaField,
  textareaField,
  textField,
} from './shared'

const HOME_SECTION_OPTIONS = [
  { label: 'Hero / Pembuka', value: 'hero' },
  { label: 'Produk & Lini Bisnis', value: 'products' },
  { label: 'Layanan (What We Offer)', value: 'offer' },
  { label: 'Industri & Proyek', value: 'industries' },
  { label: 'Cara Kerja (How We Deliver)', value: 'deliver' },
  { label: 'Alur Kerja (Demolition & Installation)', value: 'workflow' },
  { label: 'Tiga Keunggulan (Why Us)', value: 'pillars' },
  { label: 'Tentang Perusahaan & Statistik', value: 'about' },
  { label: 'Mitra & Prinsipal', value: 'partners' },
  { label: 'Unduh Daftar Pengalaman', value: 'reference' },
  { label: 'Visi & Misi', value: 'visionMission' },
  { label: 'Banner Ajakan Kontak (CTA)', value: 'cta' },
]

export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Halaman utama',
  admin: {
    group: 'Konten',
    livePreview: globalLivePreview('/'),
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
              name: 'businessLines',
              label: 'Lini Bisnis Utama',
              type: 'array',
              maxRows: 12,
              admin: {
                description:
                  '4 lini bisnis utama (Refractory, Grinding, Filtration and Flow, General Supply) yang tampil di Beranda dan dapat diedit atau digeser urutannya.',
              },
              fields: [
                textField('name', 'Nama lini bisnis'),
                {
                  name: 'summary',
                  label: 'Ringkasan singkat',
                  type: 'textarea',
                  required: false,
                  maxLength: 5000,
                },
              ],
            },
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
          label: 'Layanan, Produk & Industri',
          fields: [
            textField('offerEyebrow', 'Label bagian layanan'),
            textField('offerTitle', 'Judul bagian layanan'),
            textareaField('offerText', 'Teks bagian layanan'),
            {
              name: 'productsEyebrow',
              label: 'Label bagian produk',
              type: 'text',
              required: false,
              defaultValue: 'Our Products',
              maxLength: 5000,
            },
            {
              name: 'productsTitle',
              label: 'Judul bagian produk',
              type: 'text',
              required: false,
              defaultValue: "Four business lines for Indonesia's heavy industry",
              maxLength: 5000,
            },
            {
              name: 'productsText',
              label: 'Teks bagian produk',
              type: 'textarea',
              required: false,
              defaultValue:
                'Refractory materials, grinding media and liners, filtration and flow technology, and general industrial supplies.',
              maxLength: 5000,
            },
            {
              name: 'productsButton',
              label: 'Tombol katalog produk',
              type: 'text',
              required: false,
              defaultValue: 'Explore Products',
              maxLength: 5000,
            },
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
            {
              name: 'workflowDisplayMode',
              label: 'Mode Tampilan Alur Kerja (Demolition & Installation) di Beranda',
              type: 'select',
              required: false,
              defaultValue: 'full',
              options: [
                { label: 'Diagram Lengkap (Flowchart Vektor)', value: 'full' },
                { label: 'Ringkas (2 Tahap + Tombol Lihat Alur Lengkap)', value: 'summary' },
              ],
              admin: {
                description:
                  'Isi diagram mengambil langsung dari Global Services → Alur Kerja agar cukup diedit sekali. Aktifkan atau geser posisinya melalui tab "Urutan Bagian".',
              },
            },
            {
              name: 'workflowButton',
              label: 'Tombol Lihat Alur Lengkap (saat Mode Ringkas)',
              type: 'text',
              required: false,
              defaultValue: 'View Full Workflow',
              maxLength: 500,
            },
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
            {
              name: 'referenceButton',
              label: 'Tombol daftar pengalaman',
              type: 'text',
              required: true,
              maxLength: 5000,
              admin: {
                description:
                  'Berkas PDF utama & visibilitas bagian unduhan di Beranda diatur terpusat melalui menu Konten → Downloads / Dokumen (tanpa duplikasi upload PDF).',
              },
            },
            {
              name: 'referenceFile',
              label: 'Berkas daftar pengalaman (PDF)',
              type: 'upload',
              relationTo: 'media',
              required: false,
              admin: {
                hidden: true,
              },
            },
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
        {
          label: 'Urutan Bagian',
          fields: [
            {
              name: 'sectionOrder',
              label: 'Urutan & Visibilitas Bagian Beranda',
              type: 'array',
              maxRows: 20,
              admin: {
                description:
                  'Geser item (drag & drop) untuk mengubah posisi section atas–bawah di Beranda (/), atau matikan centang "Tampilkan" untuk menyembunyikan section tertentu.',
              },
              fields: [
                {
                  name: 'sectionKey',
                  label: 'Bagian halaman',
                  type: 'select',
                  required: true,
                  options: HOME_SECTION_OPTIONS,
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
