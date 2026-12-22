import type { GlobalConfig, TextFieldSingleValidation } from 'payload'

import {
  globalAccess,
  globalHooks,
  globalLivePreview,
  mediaField,
  textareaField,
  textField,
} from './shared'

const HEX_COLOR_RE = /^#[0-9A-Fa-f]{6}$/

const FONT_OPTIONS = [
  { label: 'Inter (Default)', value: 'inter' },
  { label: 'Plus Jakarta Sans', value: 'plus-jakarta-sans' },
  { label: 'DM Sans', value: 'dm-sans' },
  { label: 'IBM Plex Sans', value: 'ibm-plex-sans' },
  { label: 'Montserrat', value: 'montserrat' },
  { label: 'Manrope', value: 'manrope' },
  { label: 'Space Grotesk', value: 'space-grotesk' },
  { label: 'Poppins', value: 'poppins' },
  { label: 'Roboto', value: 'roboto' },
  { label: 'Lato', value: 'lato' },
  { label: 'Open Sans', value: 'open-sans' },
  { label: 'Work Sans', value: 'work-sans' },
  { label: 'Outfit', value: 'outfit' },
  { label: 'Nunito Sans', value: 'nunito-sans' },
  { label: 'Urbanist', value: 'urbanist' },
  { label: 'Sora', value: 'sora' },
  { label: 'Barlow', value: 'barlow' },
  { label: 'Rubik', value: 'rubik' },
  { label: 'Custom Google Font (Ketik Nama Sendiri)', value: 'custom' },
]

const validateHexColor: TextFieldSingleValidation = (value, { siblingData }) => {
  const isCustom = (siblingData as { themePreset?: unknown } | undefined)?.themePreset === 'custom'
  if (!value) {
    return isCustom ? 'Format warna wajib Hex 6 digit, contoh: #EA580C' : true
  }
  return HEX_COLOR_RE.test(value.trim()) ? true : 'Format warna harus Hex 6 digit, contoh: #EA580C'
}

export const General: GlobalConfig = {
  slug: 'general',
  label: 'Umum',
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
          label: 'Identitas & Kaki Halaman',
          fields: [
            textField('companyName', 'Nama perusahaan'),
            textField('tagline', 'Slogan'),
            mediaField('logo', 'Logo'),
            {
              name: 'favicon',
              label: 'Favicon / Ikon Tab Browser',
              type: 'upload',
              relationTo: 'media',
              required: false,
            },
            {
              name: 'showLogoText',
              label: 'Tampilkan teks di samping logo',
              type: 'checkbox',
              defaultValue: false,
            },
            {
              name: 'brandTitle',
              label: 'Nama perusahaan di samping logo',
              type: 'text',
              defaultValue: 'PT Caturdaya Gema Industri',
              maxLength: 5000,
            },
            {
              name: 'brandSubtitle',
              label: 'Tagline di samping logo',
              type: 'text',
              defaultValue: 'Integrated Technical Industrial Supplies',
              maxLength: 5000,
            },
            {
              name: 'headerLogoHeight',
              label: 'Ukuran tinggi logo Header (px)',
              type: 'number',
              min: 20,
              max: 80,
              defaultValue: 40,
            },
            {
              name: 'footerLogoHeight',
              label: 'Ukuran tinggi logo Footer (px)',
              type: 'number',
              min: 20,
              max: 80,
              defaultValue: 40,
            },
            {
              name: 'brandTitleSize',
              label: 'Ukuran teks nama perusahaan (px)',
              type: 'number',
              min: 12,
              max: 28,
              defaultValue: 16,
            },
            {
              name: 'brandSubtitleSize',
              label: 'Ukuran teks tagline (px)',
              type: 'number',
              min: 9,
              max: 16,
              defaultValue: 11,
            },
            textareaField('footerNote', 'Teks kaki halaman'),
            textField('footerCompanyLabel', 'Judul kolom perusahaan (bawah)'),
            textField('footerResourcesLabel', 'Judul kolom tautan (bawah)'),
            textField('rightsNote', 'Catatan hak cipta'),
          ],
        },
        {
          label: 'Navigasi & Tautan',
          fields: [
            textField('navHome', 'Nama halaman utama di pencarian'),
            textField('navAbout', 'Menu: About'),
            textField('navServices', 'Menu: Services'),
            {
              name: 'navProducts',
              label: 'Menu: Products',
              type: 'text',
              required: false,
              defaultValue: 'Products',
              maxLength: 5000,
            },
            textField('navProjects', 'Menu: Projects'),
            textField('navPartners', 'Menu: Partners'),
            textField('navContact', 'Menu: Contact'),
            textField('headerButton', 'Tombol di menu atas'),
            textField('exploreLabel', 'Tautan kartu layanan'),
            textField('sectorLabel', 'Tautan kartu industri'),
            textField('learnMoreLabel', 'Tautan selengkapnya'),
            textField('detailLabel', 'Tautan detail mitra'),
          ],
        },
        {
          label: 'Pencarian',
          fields: [
            textField('searchLabel', 'Nama tombol cari'),
            textField('searchPlaceholder', 'Tulisan di kotak pencarian'),
            textField('searchPagesLabel', 'Judul daftar semua halaman'),
            textField('searchResultsLabel', 'Judul hasil pencarian'),
            textField('searchEmptyText', 'Teks jika tidak ada hasil'),
            textField('searchCloseHint', 'Petunjuk tutup'),
            textField('searchNavigateHint', 'Petunjuk pindah'),
            textField('searchOpenHint', 'Petunjuk buka'),
            textareaField('searchHomeText', 'Keterangan halaman utama di pencarian'),
            textareaField('searchAboutText', 'Keterangan halaman About di pencarian'),
            textareaField('searchServicesText', 'Keterangan halaman Services di pencarian'),
            textareaField('searchProjectsText', 'Keterangan halaman Projects di pencarian'),
            textareaField('searchPartnersText', 'Keterangan halaman Partners di pencarian'),
            textareaField('searchContactText', 'Keterangan halaman Contact di pencarian'),
          ],
        },
        {
          label: 'Tema & Warna',
          fields: [
            {
              name: 'themePreset',
              label: 'Preset Warna Tema',
              type: 'select',
              defaultValue: 'bara',
              options: [
                {
                  label: 'Bara & Arang (Oranye — Default)',
                  value: 'bara',
                },
                {
                  label: 'Merah Caturdaya',
                  value: 'merah',
                },
                {
                  label: 'Biru Industrial',
                  value: 'biru',
                },
                {
                  label: 'Kustom (Atur Warna Sendiri)',
                  value: 'custom',
                },
              ],
            },
            {
              name: 'customAccentColor',
              label: 'Warna Aksen / Tombol (Hex)',
              type: 'text',
              defaultValue: '#EA580C',
              validate: validateHexColor,
              admin: {
                condition: (data) => data?.themePreset === 'custom',
                components: {
                  Field: './components/admin/ColorPickerField#ColorPickerField',
                },
              },
            },
            {
              name: 'customDarkColor',
              label: 'Warna Gelap / Banner & Footer (Hex)',
              type: 'text',
              defaultValue: '#1C1917',
              validate: validateHexColor,
              admin: {
                condition: (data) => data?.themePreset === 'custom',
                components: {
                  Field: './components/admin/ColorPickerField#ColorPickerField',
                },
              },
            },
            {
              name: 'customSurfaceColor',
              label: 'Warna Latar Sekunder (Hex)',
              type: 'text',
              defaultValue: '#F5F0EA',
              validate: validateHexColor,
              admin: {
                condition: (data) => data?.themePreset === 'custom',
                components: {
                  Field: './components/admin/ColorPickerField#ColorPickerField',
                },
              },
            },
            {
              name: 'headingFont',
              label: 'Font Judul / Heading',
              type: 'select',
              defaultValue: 'inter',
              options: FONT_OPTIONS,
            },
            {
              name: 'customHeadingFont',
              label: 'Nama Google Font Judul',
              type: 'text',
              required: false,
              maxLength: 100,
              admin: {
                placeholder: 'Contoh: Playfair Display',
                description:
                  'Ketik nama persis dari fonts.google.com. Jika kosong atau gagal dimuat, otomatis kembali ke Inter.',
                condition: (data) => data?.headingFont === 'custom',
              },
            },
            {
              name: 'bodyFont',
              label: 'Font Isi / Paragraf',
              type: 'select',
              defaultValue: 'inter',
              options: FONT_OPTIONS,
            },
            {
              name: 'customBodyFont',
              label: 'Nama Google Font Paragraf',
              type: 'text',
              required: false,
              maxLength: 100,
              admin: {
                placeholder: 'Contoh: Source Sans 3',
                description:
                  'Ketik nama persis dari fonts.google.com. Jika kosong atau gagal dimuat, otomatis kembali ke Inter.',
                condition: (data) => data?.bodyFont === 'custom',
              },
            },
          ],
        },
      ],
    },
  ],
}
