import type { GlobalConfig } from 'payload'

import {
  globalAccess,
  globalHooks,
  globalLivePreview,
  mediaField,
  textareaField,
  textField,
} from './shared'

const WORKFLOW_ICON_OPTIONS = [
  { label: 'Pabrik / Kiln Shutdown (factory)', value: 'factory' },
  { label: 'Tim & Tenaga Kerja (team)', value: 'team' },
  { label: 'Pintu Kiln Terbuka (kiln-door)', value: 'kiln-door' },
  { label: 'Jackhammer / Breaker (jackhammer)', value: 'jackhammer' },
  { label: 'Gerobak Pembersihan (wheelbarrow)', value: 'wheelbarrow' },
  { label: 'Robot Demolition (robot)', value: 'robot' },
  { label: 'Skidsteer / Excavator (skidsteer)', value: 'skidsteer' },
  { label: 'Clipboard Persiapan (clipboard)', value: 'clipboard' },
  { label: 'Panah Transfer Material (transfer)', value: 'transfer' },
  { label: 'Bata Insulasi (insulation-brick)', value: 'insulation-brick' },
  { label: 'Bata Utama / Main Brick (main-brick)', value: 'main-brick' },
  { label: 'Checklist Inspeksi Akhir (inspection)', value: 'inspection' },
  { label: 'Conveyor / Kereta Material (conveyor)', value: 'conveyor' },
]

const SERVICES_SECTION_OPTIONS = [
  { label: '4 Lini Bisnis Utama', value: 'businessLines' },
  { label: 'Technical Service Department', value: 'technicalService' },
  { label: 'Alur Kerja Demolition & Installation', value: 'workflow' },
  { label: 'Equipment Work Showcase', value: 'equipment' },
  { label: 'Sorotan Layanan (What We Offer)', value: 'servicesList' },
  { label: 'Galeri Foto Tambahan', value: 'gallery' },
  { label: 'Banner Ajakan Kontak (CTA)', value: 'cta' },
]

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
          label: '4 Lini Bisnis',
          fields: [
            {
              name: 'businessLinesEyebrow',
              label: 'Label bagian lini bisnis',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'businessLinesTitle',
              label: 'Judul bagian lini bisnis',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'businessLinesIntro',
              label: 'Pengantar lini bisnis',
              type: 'textarea',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'businessLines',
              label: 'Daftar 4 Lini Bisnis',
              type: 'array',
              maxRows: 12,
              fields: [
                textField('title', 'Nama lini bisnis'),
                textareaField('description', 'Deskripsi'),
              ],
            },
          ],
        },
        {
          label: 'Technical Service',
          fields: [
            {
              name: 'techEyebrow',
              label: 'Label Technical Service',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'techTitle',
              label: 'Judul Technical Service',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'techIntro',
              label: 'Pengantar Technical Service',
              type: 'textarea',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'techServicesHeading',
              label: 'Subjudul tabel layanan',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'techServicesIntro',
              label: 'Pengantar tabel layanan',
              type: 'textarea',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'techServices',
              label: 'Tabel Layanan Teknis (Casting, Gunning, Ramming, Brickwork)',
              type: 'array',
              maxRows: 20,
              fields: [
                textField('service', 'Nama layanan'),
                textareaField('description', 'Cakupan pekerjaan'),
              ],
            },
            {
              name: 'techCoverageHeading',
              label: 'Subjudul tabel cakupan industri',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'techCoverageIntro',
              label: 'Pengantar cakupan industri',
              type: 'textarea',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'techCoverage',
              label: 'Tabel Cakupan Industri',
              type: 'array',
              maxRows: 20,
              fields: [
                textField('industry', 'Industri'),
                textareaField('areas', 'Area / unit yang dilayani'),
              ],
            },
          ],
        },
        {
          label: 'Alur Kerja',
          fields: [
            {
              name: 'workflowEyebrow',
              label: 'Label bagian alur kerja',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'workflowTitle',
              label: 'Judul bagian alur kerja',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'workflowIntro',
              label: 'Pengantar alur kerja',
              type: 'textarea',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'workflowPhases',
              label: 'Tahapan Pekerjaan (Demolition & Installation)',
              type: 'array',
              maxRows: 10,
              fields: [
                textField('phaseTitle', 'Nama tahap'),
                {
                  name: 'durationSummary',
                  label: 'Ringkasan durasi tahap',
                  type: 'text',
                  required: false,
                  maxLength: 5000,
                },
                {
                  name: 'steps',
                  label: 'Langkah-langkah (Drag & Drop)',
                  type: 'array',
                  maxRows: 20,
                  admin: {
                    description:
                      'Langkah berurutan dengan label durasi yang sama (mis. "Day 1") akan otomatis digabung dalam satu garis rentang durasi pada diagram.',
                  },
                  fields: [
                    {
                      name: 'icon',
                      label: 'Ikon SVG',
                      type: 'select',
                      required: false,
                      defaultValue: 'factory',
                      options: WORKFLOW_ICON_OPTIONS,
                    },
                    {
                      name: 'timing',
                      label: 'Label rentang durasi (mis. Day 1, Day 2, Number of days depends on work length (M))',
                      type: 'text',
                      required: false,
                      maxLength: 5000,
                    },
                    textField('title', 'Teks langkah'),
                    {
                      name: 'hasAlternative',
                      label: 'Tandai opsi mesin alternatif (*)',
                      type: 'checkbox',
                      defaultValue: false,
                    },
                  ],
                },
                {
                  name: 'alternativePosition',
                  label: 'Posisi kotak Alternative (Desktop)',
                  type: 'select',
                  required: false,
                  defaultValue: 'above',
                  options: [
                    { label: 'Di Atas Langkah Bertanda (*)', value: 'above' },
                    { label: 'Di Samping Kanan Baris', value: 'side' },
                  ],
                },
                {
                  name: 'alternativeLabel',
                  label: 'Judul kotak opsi alternatif',
                  type: 'text',
                  required: false,
                  defaultValue: '*) Alternative',
                  maxLength: 5000,
                },
                {
                  name: 'alternativeItems',
                  label: 'Daftar Item Opsi Alternatif (Drag & Drop)',
                  type: 'array',
                  maxRows: 6,
                  fields: [
                    {
                      name: 'icon',
                      label: 'Ikon SVG',
                      type: 'select',
                      required: false,
                      defaultValue: 'robot',
                      options: WORKFLOW_ICON_OPTIONS,
                    },
                    textareaField('title', 'Deskripsi opsi alternatif'),
                  ],
                },
                {
                  name: 'alternativeText',
                  label: 'Catatan ringkas opsi alternatif (fallback opsional)',
                  type: 'textarea',
                  required: false,
                  maxLength: 5000,
                },
              ],
            },
          ],
        },
        {
          label: 'Equipment Showcase',
          fields: [
            {
              name: 'equipmentEyebrow',
              label: 'Label bagian peralatan',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'equipmentTitle',
              label: 'Judul bagian peralatan',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'equipmentIntro',
              label: 'Pengantar peralatan',
              type: 'textarea',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'equipmentGroups',
              label: 'Kelompok Foto Peralatan',
              type: 'array',
              maxRows: 10,
              fields: [
                textField('groupName', 'Nama kelompok'),
                {
                  name: 'photos',
                  label: 'Daftar foto',
                  type: 'array',
                  maxRows: 12,
                  fields: [
                    {
                      name: 'image',
                      label: 'Foto',
                      type: 'upload',
                      relationTo: 'media',
                      required: false,
                    },
                    {
                      name: 'caption',
                      label: 'Keterangan foto (alt/caption)',
                      type: 'text',
                      required: false,
                      maxLength: 5000,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Daftar Layanan',
          fields: [
            {
              name: 'items',
              label: 'Daftar (Sorotan Beranda & Layanan)',
              type: 'array',
              maxRows: 50,
              fields: [
                textField('title', 'Judul'),
                textareaField('summary', 'Ringkasan'),
                textareaField('text', 'Teks'),
                {
                  name: 'image',
                  label: 'Foto',
                  type: 'upload',
                  relationTo: 'media',
                  required: false,
                },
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
        {
          label: 'Urutan Bagian',
          fields: [
            {
              name: 'sectionOrder',
              label: 'Urutan & Visibilitas Bagian Services',
              type: 'array',
              maxRows: 20,
              admin: {
                description:
                  'Geser item (drag & drop) untuk mengubah posisi section atas–bawah di halaman Services (/services), atau matikan centang "Tampilkan" untuk menyembunyikan section tertentu.',
              },
              fields: [
                {
                  name: 'sectionKey',
                  label: 'Bagian halaman',
                  type: 'select',
                  required: true,
                  options: SERVICES_SECTION_OPTIONS,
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
