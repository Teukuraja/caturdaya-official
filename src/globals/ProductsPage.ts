import type { GlobalConfig } from 'payload'

import {
  globalAccess,
  globalHooks,
  globalLivePreview,
  textareaField,
  textField,
} from './shared'

const PRODUCTS_PAGE_SECTION_OPTIONS = [
  { label: 'Katalog Produk & Filter Lini Produk', value: 'catalog' },
  { label: 'Produk Terbukti di Lapangan (Proven Products)', value: 'proven' },
  { label: 'Banner Ajakan Kontak (CTA)', value: 'cta' },
]

export const ProductsPage: GlobalConfig = {
  slug: 'products-page',
  label: 'Halaman Produk',
  admin: {
    group: 'Konten',
    livePreview: globalLivePreview('/products'),
  },
  access: globalAccess,
  hooks: globalHooks,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Pembuka & Label Katalog',
          fields: [
            {
              name: 'headerImage',
              label: 'Foto Header Halaman (opsional)',
              type: 'upload',
              relationTo: 'media',
              required: false,
            },
            {
              name: 'eyebrow',
              label: 'Label kecil pembuka',
              type: 'text',
              required: false,
              defaultValue: 'Product Catalog',
              maxLength: 5000,
            },
            {
              name: 'title',
              label: 'Judul halaman',
              type: 'text',
              required: false,
              defaultValue: 'Products',
              maxLength: 5000,
            },
            {
              name: 'intro',
              label: 'Pengantar halaman',
              type: 'textarea',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'allTabLabel',
              label: 'Label tab semua produk',
              type: 'text',
              required: false,
              defaultValue: 'All',
              maxLength: 500,
            },
            {
              name: 'allEyebrow',
              label: 'Label kecil saat semua produk dipilih',
              type: 'text',
              required: false,
              defaultValue: 'All Products',
              maxLength: 500,
            },
            {
              name: 'categoryEyebrow',
              label: 'Label kecil saat lini produk dipilih',
              type: 'text',
              required: false,
              defaultValue: 'Product Line',
              maxLength: 500,
            },
            {
              name: 'allTitle',
              label: 'Judul daftar semua produk',
              type: 'text',
              required: false,
              defaultValue: 'All Industrial Products',
              maxLength: 500,
            },
            {
              name: 'inquiryLabel',
              label: 'Label tombol Inquiry',
              type: 'text',
              required: false,
              defaultValue: 'Inquiry',
              maxLength: 500,
            },
            {
              name: 'brochureLabel',
              label: 'Label tombol Brosur PDF',
              type: 'text',
              required: false,
              defaultValue: 'Brochure PDF',
              maxLength: 500,
            },
            {
              name: 'emptyTitle',
              label: 'Judul jika katalog kosong',
              type: 'text',
              required: false,
              defaultValue: 'No products available yet',
              maxLength: 500,
            },
            {
              name: 'emptyText',
              label: 'Teks jika katalog kosong',
              type: 'textarea',
              required: false,
              maxLength: 5000,
            },
          ],
        },
        {
          label: 'Proven Products',
          fields: [
            {
              name: 'provenEyebrow',
              label: 'Label bagian Proven Products',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'provenTitle',
              label: 'Judul bagian Proven Products',
              type: 'text',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'provenIntro',
              label: 'Pengantar Proven Products',
              type: 'textarea',
              required: false,
              maxLength: 5000,
            },
            {
              name: 'provenItems',
              label: 'Daftar Produk Teruji di Lapangan',
              type: 'array',
              maxRows: 12,
              fields: [
                textField('title', 'Nama produk'),
                textField('highlight', 'Ringkasan status / hasil'),
                textareaField('description', 'Penjelasan hasil uji & inspeksi'),
                {
                  name: 'images',
                  label: 'Foto lapangan / inspeksi',
                  type: 'array',
                  maxRows: 4,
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
                      label: 'Keterangan foto (alt)',
                      type: 'text',
                      required: false,
                      maxLength: 500,
                    },
                  ],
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
              label: 'Urutan & Visibilitas Bagian Halaman Produk',
              type: 'array',
              maxRows: 10,
              admin: {
                description:
                  'Geser item (drag & drop) untuk mengubah posisi section atas–bawah di halaman Products (/products), atau matikan centang "Tampilkan" untuk menyembunyikan section tertentu.',
              },
              fields: [
                {
                  name: 'sectionKey',
                  label: 'Bagian halaman',
                  type: 'select',
                  required: true,
                  options: PRODUCTS_PAGE_SECTION_OPTIONS,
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
