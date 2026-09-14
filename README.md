# SIMEKAR

Sistem Informasi & Profil Kalurahan Girisekar — profil digital 6 padukuhan
(Blimbing, Mendak, Krambil, Jerukan, Bali, Pijenan) berisi data statistik
kependudukan dan potensi (makanan, kebudayaan, destinasi).

**Tech stack:** Next.js (App Router, TypeScript) · Tailwind CSS v4 · data statis (hardcode)

## 1. Prasyarat

- Node.js 20+ (sudah terpasang)

## 2. Jalankan Development Server

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## 3. Struktur Project

```
src/
  app/
    page.tsx              # Landing page (hero, video, sambutan)
    padukuhan/             # Fitur utama: daftar & detail tiap padukuhan
      page.tsx
      [slug]/page.tsx      # Video, deskripsi, maps, statistik, potensi
  lib/
    data/
      padukuhan.ts         # Data statis 6 padukuhan (statistik & potensi)
```

## 4. Konsep Fitur

- **Padukuhan** (fitur utama): tiap padukuhan punya video perkenalan,
  deskripsi, maps embed/animasi, statistik (penduduk, KK, RT/RW), dan
  potensi (makanan khas, kebudayaan, destinasi) — data diambil dari
  `src/lib/data/padukuhan.ts`.
- **Landing page**: hero dengan video background, video ringkasan seluruh
  padukuhan, deskripsi desa, dan sambutan (lurah, dukuh, maupun tokoh desa
  lainnya).

## 5. Styling & Warna Primer

Warna primer sistem (`#8D652E`) didefinisikan sebagai skala
`primary-50` s.d. `primary-950` di [`src/app/globals.css`](src/app/globals.css)
(Tailwind v4, via `@theme`). Pakai langsung sebagai utility class, mis.
`bg-primary-600`, `text-primary-800`, `border-primary-200`.

## 6. Langkah Selanjutnya

- [ ] Isi data statistik & potensi asli tiap padukuhan di
      `src/lib/data/padukuhan.ts`.
- [ ] Tambahkan video hero, video profil padukuhan, dan foto potensi ke
      folder `public/`, lalu isi `videoUrl`/URL foto terkait di data.
- [ ] Deploy ke [Vercel](https://vercel.com/new).
