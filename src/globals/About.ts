import type { GlobalConfig } from 'payload'

import {
  globalAccess,
  globalHooks,
  globalLivePreview,
  mediaField,
  textareaField,
  textField,
} from './shared'

const ABOUT_SECTION_OPTIONS = [
  { label: 'Profil & Ringkasan (Overview)', value: 'overview' },
  { label: 'Visi & Misi', value: 'visionMission' },
  { label: 'Perjalanan Kami (Our Journey)', value: 'journey' },
  { label: 'Rekam Jejak & Peta Indonesia', value: 'trackRecord' },
  { label: 'Klien Kami (Our Clients)', value: 'clients' },
  { label: 'Tim Kami (Our People)', value: 'people' },
  { label: 'Keunggulan (Why Us)', value: 'whyUs' },
  { label: 'Banner Ajakan Kontak (CTA)', value: 'cta' },
]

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
          label: 'Perjalanan (Our Journey)',
          fields: [
            {
              name: 'journeyEyebrow',
              label: 'Label bagian perjalanan',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'journeyTitle',
              label: 'Judul bagian perjalanan',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'journeyIntro',
              label: 'Pengantar perjalanan',
              type: 'textarea',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'journeyItems',
              label: 'Timeline perjalanan',
              type: 'array',
              maxRows: 30,
              fields: [
                textField('year', 'Tahun'),
                textareaField('milestone', 'Pencapaian'),
              ],
            },
            {
              name: 'journeyNote',
              label: 'Catatan bawah timeline',
              type: 'textarea',
              required: false,
              maxLength: 5000,
            },
          ],
        },
        {
          label: 'Rekam Jejak & Peta',
          fields: [
            {
              name: 'trackRecordEyebrow',
              label: 'Label bagian rekam jejak',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'trackRecordTitle',
              label: 'Judul bagian rekam jejak',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'trackRecordIntro',
              label: 'Pengantar rekam jejak',
              type: 'textarea',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'trackRecordStats',
              label: 'Statistik rekam jejak',
              type: 'array',
              maxRows: 12,
              fields: [textField('value', 'Nilai'), textField('label', 'Keterangan')],
            },
            {
              name: 'trackRecordMapTitle',
              label: 'Judul peta Indonesia',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'trackRecordMapMode',
              label: 'Mode Tampilan Peta',
              type: 'select',
              required: false,
              defaultValue: 'svg',
              options: [
                { label: 'Peta SVG Interaktif', value: 'svg' },
                { label: 'Gambar Peta Upload Manual', value: 'image' },
              ],
              admin: {
                description:
                  'Pilih "Peta SVG Interaktif" untuk peta vektor Indonesia interaktif dengan pin sinkron, atau "Gambar Peta Upload Manual" untuk memakai gambar peta unggahan.',
              },
            },
            {
              name: 'trackRecordLayout',
              label: 'Tata Letak Daftar Pabrik terhadap Peta',
              type: 'select',
              required: false,
              defaultValue: 'side',
              options: [
                { label: 'Daftar di Samping Peta', value: 'side' },
                { label: 'Daftar di Bawah Peta', value: 'bottom' },
                { label: 'Daftar di Atas Peta', value: 'top' },
              ],
            },
            {
              name: 'trackRecordMapImage',
              label: 'Gambar Peta Upload Manual (opsional)',
              type: 'upload',
              relationTo: 'media',
              required: false,
              admin: {
                description:
                  'Digunakan apabila Mode Tampilan Peta disetel ke "Gambar Peta Upload Manual".',
              },
            },
            {
              name: 'trackRecordPlantsTitle',
              label: 'Judul daftar pabrik semen',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'trackRecordPlants',
              label: 'Daftar Pabrik Semen di Peta (Drag & Drop)',
              type: 'array',
              maxRows: 50,
              admin: {
                description:
                  'Geser urutan (drag & drop) untuk mengubah urutan & nomor pin otomatis (1, 2, 3...), atau tambah pabrik baru lengkap dengan koordinat lintang/bujur.',
              },
              fields: [
                textField('name', 'Nama pabrik'),
                {
                  name: 'region',
                  label: 'Wilayah / Provinsi',
                  type: 'text',
                  required: false,
                  maxLength: 500,
                },
                {
                  name: 'note',
                  label: 'Catatan singkat pabrik',
                  type: 'textarea',
                  required: false,
                  maxLength: 2000,
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'latitude',
                      label: 'Latitude (Lintang)',
                      type: 'number',
                      required: false,
                      admin: {
                        description: 'Contoh: -6.484 (negatif = LS, positif = LU)',
                      },
                    },
                    {
                      name: 'longitude',
                      label: 'Longitude (Bujur)',
                      type: 'number',
                      required: false,
                      admin: {
                        description: 'Contoh: 106.883 (BT)',
                      },
                    },
                  ],
                },
                {
                  name: 'number',
                  label: 'Nomor pin kustom (opsional)',
                  type: 'number',
                  required: false,
                  admin: {
                    description:
                      'Kosongkan agar nomor pin otomatis mengikuti urutan daftar (drag & drop).',
                  },
                },
              ],
            },
            {
              name: 'trackRecordHighlight',
              label: 'Catatan sorotan pangsa pasar',
              type: 'textarea',
              required: false,
              maxLength: 5000,
            },
          ],
        },
        {
          label: 'Klien (Our Clients)',
          fields: [
            {
              name: 'clientsEyebrow',
              label: 'Label bagian klien',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'clientsTitle',
              label: 'Judul bagian klien',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'clientsIntro',
              label: 'Pengantar klien',
              type: 'textarea',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'clientGroups',
              label: 'Kelompok Klien',
              type: 'array',
              maxRows: 12,
              fields: [
                textField('groupName', 'Nama sektor / kelompok'),
                {
                  name: 'clients',
                  label: 'Daftar klien',
                  type: 'array',
                  maxRows: 50,
                  fields: [textField('name', 'Nama perusahaan')],
                },
              ],
            },
          ],
        },
        {
          label: 'Tim Kami (Our People)',
          fields: [
            {
              name: 'peopleEyebrow',
              label: 'Label bagian tim',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'peopleTitle',
              label: 'Judul bagian tim',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'peopleIntro',
              label: 'Pengantar tim',
              type: 'textarea',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'peopleShifts',
              label: 'Foto Shift Kerja',
              type: 'array',
              maxRows: 10,
              fields: [
                textField('label', 'Label shift'),
                {
                  name: 'image',
                  label: 'Foto',
                  type: 'upload',
                  relationTo: 'media',
                  required: false,
                },
                {
                  name: 'caption',
                  label: 'Keterangan singkat',
                  type: 'text',
                  required: false,
                  maxLength: 5000,
                },
              ],
            },
            {
              name: 'peopleNote',
              label: 'Catatan komposisi tim',
              type: 'textarea',
              required: false,
              maxLength: 5000,
            },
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
        {
          label: 'Urutan Bagian',
          fields: [
            {
              name: 'sectionOrder',
              label: 'Urutan & Visibilitas Bagian About',
              type: 'array',
              maxRows: 20,
              admin: {
                description:
                  'Geser item (drag & drop) untuk mengubah posisi section atas–bawah di halaman About (/about), atau matikan centang "Tampilkan" untuk menyembunyikan section tertentu.',
              },
              fields: [
                {
                  name: 'sectionKey',
                  label: 'Bagian halaman',
                  type: 'select',
                  required: true,
                  options: ABOUT_SECTION_OPTIONS,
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
