# SIMEKAR

Sistem Informasi & Profil Kalurahan Girisekar — profil digital 6 padukuhan
(Blimbing, Mendak, Krambil, Jerukan, Bali, Pijenan) berisi data statistik
kependudukan, potensi (makanan, kebudayaan, destinasi), berita desa, dan
info harga pangan/peternakan.

**Tech stack:** Next.js (App Router, TypeScript) · Tailwind CSS v4 · Supabase (Postgres + Auth + Storage)

## 1. Prasyarat

- Node.js 20+ (sudah terpasang)
- Akun [Supabase](https://supabase.com) (gratis)

## 2. Setup Supabase

1. Buat project baru di [supabase.com/dashboard](https://supabase.com/dashboard).
2. Buka **Project Settings > API**, catat:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (rahasia, jangan expose ke client)
3. Buka **SQL Editor > New query**, jalankan isi file [`supabase/schema.sql`](supabase/schema.sql).
   Skema ini membuat tabel `padukuhan`, `potensi`, `sambutan`, `berita`,
   `komoditas`, `harga_komoditas`, `prediksi_harga`, `toko`, `toko_komoditas`,
   dan `page_visits` (tracking pengunjung), lengkap dengan Row Level
   Security (baca publik, tulis lewat service role) dan seed 6 padukuhan.
4. (Opsional) Buat bucket **Storage** untuk video/foto, contoh: `media` (public read).

## 3. Setup Environment Variable

```bash
cp .env.local.example .env.local
```

Isi `.env.local` dengan kredensial dari langkah 2. Variabel
`IP_GEOLOCATION_API_KEY` opsional — dipakai untuk melengkapi domisili
pengunjung dari IP-nya (lihat bagian Tracking Pengunjung).

## 4. Jalankan Development Server

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## 5. Struktur Project

```
src/
  app/
    page.tsx              # Landing page (hero, video, sambutan)
    padukuhan/             # Fitur utama: daftar & detail tiap padukuhan
      page.tsx
      [slug]/page.tsx      # Video, deskripsi, maps, statistik, potensi
    berita/                # Berita desa
    harga-pangan/          # Harga & prediksi harga pangan/peternakan + toko
  lib/
    supabase/
      client.ts            # Supabase client untuk Client Component
      server.ts             # Supabase client untuk Server Component/Action
      admin.ts              # Service-role client (server-only, bypass RLS)
  proxy.ts                  # Proxy (dulu "middleware"): logging page_visits
supabase/
  schema.sql               # Skema database + seed 6 padukuhan
```

## 6. Konsep Fitur

- **Padukuhan** (fitur utama): tiap padukuhan punya video perkenalan,
  deskripsi, maps embed/animasi, statistik (penduduk, KK, RT/RW), dan
  potensi (makanan khas, kebudayaan, destinasi) — lihat tabel `padukuhan`
  dan `potensi`.
- **Berita Desa**: tabel `berita`, bisa dikaitkan ke padukuhan tertentu
  atau berlaku untuk seluruh kalurahan.
- **Harga Pangan & Peternakan**: `komoditas` + histori `harga_komoditas`
  sebagai basis prediksi (`prediksi_harga`), plus `toko` untuk info
  lapak/alamat penjual.
- **Landing page**: hero dengan video background, video ringkasan seluruh
  padukuhan, deskripsi desa, dan sambutan (tabel `sambutan`, bisa untuk
  lurah, dukuh, maupun tokoh desa lainnya).
- **Tracking pengunjung**: `src/proxy.ts` mencatat tiap kunjungan halaman
  (IP + path + user agent) ke tabel `page_visits` secara asinkron
  (`event.waitUntil`, tidak memblokir response). Jika
  `IP_GEOLOCATION_API_KEY` diisi, domisili (kota/region/negara) ikut
  dicatat lewat provider lookup IP (default contoh: ipapi.co — bisa
  diganti provider lain di `src/proxy.ts`).

## 7. Styling & Warna Primer

Warna primer sistem (`#8D652E`) didefinisikan sebagai skala
`primary-50` s.d. `primary-950` di [`src/app/globals.css`](src/app/globals.css)
(Tailwind v4, via `@theme`). Pakai langsung sebagai utility class, mis.
`bg-primary-600`, `text-primary-800`, `border-primary-200`.

## 8. Langkah Selanjutnya

- [ ] Isi data statistik & potensi asli tiap padukuhan lewat Supabase
      Table Editor (atau buat halaman admin/CMS sederhana).
- [ ] Upload video hero, video profil padukuhan, dan foto potensi ke
      Supabase Storage, lalu isi kolom `video_url`/`foto_url`.
- [ ] Pilih & implementasi model/skema prediksi harga (`prediksi_harga`).
- [ ] Pilih provider lookup geolokasi IP dan lengkapi `src/proxy.ts`.
- [ ] Deploy ke [Vercel](https://vercel.com/new) — set environment
      variable yang sama seperti `.env.local` di dashboard Vercel.
