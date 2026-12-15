# Landing page Medihr

Astro 5, situs statis. Butuh Node 20.3 atau lebih baru.

    npm install
    npm run dev       # http://localhost:4321
    npm run build     # cek tipe, lalu hasil ke dist/

- Kontak dan tautan (WhatsApp, email, portal, toko aplikasi): `src/config/site.ts`
- Domain untuk URL canonical: `astro.config.mjs`
- Teks tiap bagian: `src/components/`
- Data dan aturan jadwal contoh: `src/lib/roster.ts`
- Warna: `src/styles/global.css`
- Mockup ponsel dan web: `Phone.astro`, `Dashboard.astro`

Versi `@astrojs/check` dan `@astrojs/language-server` dikunci karena rilis terbarunya tidak cocok dengan Astro 5. Lepas kuncinya saat naik ke Node 22 dan Astro 7.
