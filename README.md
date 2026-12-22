# PT Caturdaya Gema Industri — Next.js App Router + Payload CMS 3

Website resmi **PT Caturdaya Gema Industri** yang dibangun dengan **Next.js App Router**, **Payload CMS 3**, **Tailwind CSS v4** (design system *Bara & arang*), dan **Neon PostgreSQL**.

Seluruh teks, foto, dan dokumen PDF publik dikelola dari panel admin Payload (`/admin`) melalui 7 Globals (`general`, `home`, `about`, `services`, `industries`, `partners`, `contact`) dan koleksi `media`. Pesan formulir kontak disimpan ke koleksi `contact-submissions` lewat Server Action (Payload Local API) dengan proteksi honeypot dan notifikasi email opsional.

---

## Prasyarat

- **Node.js** 22+ (`npm` 10+)
- Database **PostgreSQL** (disarankan [Neon PostgreSQL](https://neon.tech))

---

## Menjalankan Secara Lokal

1. **Masuk ke folder proyek dan pasang dependensi:**

   ```bash
   cd caturdaya-nextjs
   npm install
   ```

2. **Siapkan file `.env`:**

   Salin `.env.example` menjadi `.env`, lalu isi kredensial Neon PostgreSQL dan `PAYLOAD_SECRET` acak minimal 32 karakter:

   ```bash
   cp .env.example .env
   ```

   Contoh generate `PAYLOAD_SECRET`:

   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

3. **Isi data awal (seed):**

   ```bash
   npm run seed
   ```

4. **Jalankan server pengembangan:**

   ```bash
   npm run dev
   ```

   - Website publik: `http://localhost:3000`
   - Panel admin Payload: `http://localhost:3000/admin` (pada kunjungan pertama, buat akun admin pertama melalui layar awal `/admin`; pendaftaran publik dinonaktifkan)

---

## Cara Kerja `npm run seed`

Script [src/seed/seed.ts](src/seed/seed.ts) bersifat **idempotent** (aman dijalankan berulang kali tanpa menduplikasi file):

1. Memeriksa 14 berkas media di `seed/media/` (`caturdaya-logo.png`, `hero.jpg`, `about.jpg`, `service-trading.jpg`, `industry-cement.jpg`, `industry-pulp.jpg`, `industry-lime.jpg`, `work-1.jpg`, `work-2.jpg`, `partner-polychem.png`, `partner-longwear.png`, `partner-lechler.png`, `partner-xoptix.png`, `list-of-experience.pdf`).
2. Jika `filename` sudah ada di koleksi `media` di Neon, script menggunakan ID yang sudah ada; jika belum, script mengunggah file lewat Payload Local API beserta teks `alt`.
3. Membaca `seed/content.json`, mengganti semua path `media/...` menjadi ID Media hasil upload, lalu mengisi ketujuh Globals (`general`, `home`, `about`, `services`, `industries`, `partners`, `contact`).

> **Catatan aset media:** Anda dapat mengganti gambar/PDF placeholder kapan saja langsung lewat menu **Media** di `/admin`, atau mengganti file di `seed/media/` sebelum menjalankan `npm run seed` pada database baru.

---

## Daftar Environment Variables

| Variabel | Wajib | Deskripsi | Contoh |
| --- | --- | --- | --- |
| `DATABASE_URI` | Ya | Connection string PostgreSQL / Neon (dengan `sslmode=require`) | `postgresql://user:pass@host/neondb?sslmode=require` |
| `PAYLOAD_SECRET` | Ya | Kunci rahasia acak untuk enkripsi sesi & token Payload | *(64 karakter hex acak)* |
| `NEXT_PUBLIC_SERVER_URL` | Ya | URL publik aplikasi (dipakai Payload, `sitemap.xml`, dan metadata) | `http://localhost:3000` atau `https://caturdaya.co.id` |
| `CONTACT_NOTIFY_EMAIL` | Opsional | Alamat email penerima notifikasi pesan baru dari formulir `/contact` | `info@caturdaya.co.id` |
| `SMTP_HOST` | Opsional | Host server SMTP untuk `@payloadcms/email-nodemailer` | `smtp.resend.com` / `smtp.gmail.com` |
| `SMTP_PORT` | Opsional | Port SMTP (default `587`; `465` otomatis memakai TLS/secure) | `587` |
| `SMTP_USER` | Opsional | Username autentikasi SMTP | `resend` / akun SMTP |
| `SMTP_PASS` | Opsional | Password / API key SMTP | *(secret)* |
| `SMTP_FROM_ADDRESS` | Opsional | Alamat pengirim default (default `no-reply@caturdaya.co.id`) | `no-reply@caturdaya.co.id` |
| `SMTP_FROM_NAME` | Opsional | Nama pengirim default (default `PT Caturdaya Gema Industri`) | `PT Caturdaya Gema Industri` |

> Jangan pernah men-commit file `.env` ke Git. File `.env` sudah masuk ke `.gitignore`.

---

## Skrip NPM

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan Next.js + Payload |
| `npm run build` | Membangun bundle produksi Next.js |
| `npm run start` | Menjalankan hasil build produksi |
| `npm run seed` | Mengisi 14 media dan 7 Globals ke PostgreSQL (idempotent) |
| `npm run typecheck` | Pemeriksaan tipe TypeScript (`tsc --noEmit`) |
| `npm run lint` | Pemeriksaan ESLint |
| `npm run test:unit` | Menjalankan unit test Vitest (validasi & honeypot kontak) |
| `npm run test:e2e` | Menjalankan pengujian E2E Playwright (viewport 1280, 768, 350) |
| `npm run generate:types` | Menghasilkan ulang `src/payload-types.ts` dari konfigurasi Payload |
| `npm run generate:importmap` | Menghasilkan ulang `src/app/(payload)/admin/importMap.js` |

---

## Panduan Deploy

### Opsi 1: Vercel + Neon PostgreSQL

1. Pastikan database Neon sudah tersinkron dan terisi data awal (`npm run seed` dari lokal dengan `DATABASE_URI` mengarah ke Neon produksi, atau buat migrasi dengan `npx payload migrate:create` & `npx payload migrate`).
2. Hubungkan repositori `caturdaya-nextjs` ke proyek baru di [Vercel](https://vercel.com).
3. Tambahkan seluruh Environment Variables pada **Project Settings → Environment Variables** (`DATABASE_URI`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL=https://domain-anda.com`, serta variabel `CONTACT_NOTIFY_EMAIL` & `SMTP_*` jika ingin notifikasi email aktif).
4. **Penting untuk penyimpanan Media di Vercel:** Filesystem serverless Vercel bersifat sementara (*ephemeral*). Untuk produksi di Vercel, pasang adapter object storage Payload seperti `@payloadcms/storage-vercel-blob` atau `@payloadcms/storage-s3` (Cloudflare R2 / AWS S3) pada `plugins` di `src/payload.config.ts` agar berkas unggahan di koleksi `media` tersimpan permanen.
5. Deploy (`npm run build` berjalan otomatis di Vercel). Setelah aktif, buka `https://domain-anda.com/admin` untuk membuat akun admin pertama.

### Opsi 2: VPS (Ubuntu/Linux + PM2 / Docker) + Neon PostgreSQL

1. Siapkan VPS dengan **Node.js 22+**, **PM2** (atau **Docker** menggunakan `Dockerfile` yang tersedia), dan reverse proxy **Nginx** / **Caddy** dengan HTTPS.
2. Clone repositori, masuk ke folder proyek, lalu pasang dependensi dan buat `.env` produksi:

   ```bash
   npm ci
   cp .env.example .env
   # Edit .env dengan DATABASE_URI Neon, PAYLOAD_SECRET, NEXT_PUBLIC_SERVER_URL, dan SMTP
   ```

3. Jalankan seed awal (jika database belum terisi) lalu build produksi:

   ```bash
   npm run seed
   npm run build
   ```

4. Jalankan dengan PM2 (pastikan direktori `media/` persisten dan masuk jadwal backup):

   ```bash
   pm2 start npm --name "caturdaya-web" -- run start
   pm2 save
   ```

5. Arahkan reverse proxy Nginx/Caddy ke `http://127.0.0.1:3000` dengan header `Host`, `X-Forwarded-For`, dan `X-Forwarded-Proto`.

---

## Struktur Proyek

```text
src/
├── app/
│   ├── (frontend)/          # Situs publik (terisolasi dengan globals.css & Inter)
│   │   ├── about/
│   │   ├── contact/         # Halaman kontak (tanpa foto), ContactForm, Server Action
│   │   ├── partners/
│   │   ├── projects/
│   │   ├── services/
│   │   ├── globals.css      # Tailwind v4 & token warna "Bara & arang"
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   └── error.tsx
│   ├── (payload)/           # Panel admin & API Payload CMS (CSS terisolasi)
│   └── sitemap.ts           # Sitemap 6 halaman publik
├── collections/             # Users, Media, ContactSubmissions
├── components/
│   ├── site/                # SiteHeader, SiteSearch, SiteFooter, Reveal, parts
│   └── ui/                  # Komponen shadcn/ui yang dipakai
├── globals/                 # 7 Globals konten website + hook revalidateTag
├── lib/                     # content.ts (getContent), contact-schema.ts, utils.ts
├── seed/                    # seed.ts (idempotent)
└── test/                    # Unit test Vitest
```
