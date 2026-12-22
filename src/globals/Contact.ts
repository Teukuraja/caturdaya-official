import type { GlobalConfig } from 'payload'

import {
  globalAccess,
  globalHooks,
  globalLivePreview,
  textareaField,
  textField,
} from './shared'

export const Contact: GlobalConfig = {
  slug: 'contact',
  label: 'Contact',
  admin: {
    group: 'Konten',
    livePreview: globalLivePreview('/contact'),
  },
  access: globalAccess,
  hooks: globalHooks,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Pembuka & Kontak Langsung',
          fields: [
            textField('eyebrow', 'Label kecil'),
            textField('title', 'Judul'),
            textareaField('intro', 'Pengantar'),
            textField('channelsLabel', 'Judul kotak kontak langsung'),
            textField('emailLabel', 'Label email'),
            textField('email', 'Email'),
            textField('phoneLabel', 'Label telepon'),
            textField('phone', 'Telepon'),
            textField('mapButton', 'Tombol peta'),
          ],
        },
        {
          label: 'Lokasi',
          fields: [
            textField('locationsEyebrow', 'Label bagian lokasi'),
            textField('locationsTitle', 'Judul bagian lokasi'),
            {
              name: 'locations',
              label: 'Daftar lokasi',
              type: 'array',
              maxRows: 50,
              fields: [
                textField('area', 'Wilayah'),
                textField('name', 'Nama'),
                textareaField('address', 'Alamat'),
                textField('mapUrl', 'Tautan peta'),
              ],
            },
          ],
        },
        {
          label: 'Formulir & Pesan',
          fields: [
            {
              name: 'topics',
              label: 'Tab jenis pertanyaan',
              type: 'array',
              maxRows: 50,
              fields: [textField('label', 'Keterangan'), textField('title', 'Judul')],
            },
            textField('nameLabel', 'Label kolom nama'),
            textField('emailFieldLabel', 'Label kolom email'),
            textField('companyLabel', 'Label kolom perusahaan'),
            textField('subjectLabel', 'Label kolom subjek'),
            textField('messageLabel', 'Label kolom pesan'),
            textField('sendButton', 'Tombol kirim'),
            textField('sendingLabel', 'Tulisan saat mengirim'),
            textField('successTitle', 'Judul setelah terkirim'),
            textareaField('successText', 'Teks setelah terkirim'),
            textField('againButton', 'Tombol kirim pesan lagi'),
            textareaField('errorText', 'Teks jika gagal terkirim'),
          ],
        },
      ],
    },
  ],
}
