# Landing page MediHRIS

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

## Deploy ke medihris.sehatdigital.id

Website ini dilayani di **https://medihris.sehatdigital.id** (hosting Hostinger, folder `domains/sehatdigital.id/public_html/medihris`).

```sh
npm run deploy       # build lalu rsync ke server
```

- Butuh kunci SSH `~/.ssh/imzack_hostinger` yang terdaftar di hPanel → SSH Access.
- `rsync --delete`: isi folder subdomain disamakan persis dengan `dist/`.
- `public/.htaccess` ikut ter-upload (HTTPS, 404, cache aset, HTML no-cache).
