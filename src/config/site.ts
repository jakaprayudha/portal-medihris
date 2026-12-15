/** Lengkapi sebelum publikasi. Tautan yang kosong tidak ditampilkan di halaman. */
export const site = {
  name: 'MediHRIS',
  parent: 'SehatDigital',
  parentUrl: 'https://sehatdigital.id/',
  title: 'MediHRIS: HRIS untuk rumah sakit, klinik, dan tenaga kesehatan',
  description:
    'Kelola jadwal dinas, absensi, penggajian, dan masa berlaku SIP dokter, perawat, dan staf fasilitas kesehatan lewat web dan aplikasi mobile.',
  /** Format internasional tanpa "+", contoh: 62812xxxxxxx. Tujuan formulir demo. */
  whatsapp: '6282166524717',
  email: 'halo@sehatdigital.id',
  /** Alamat halaman masuk aplikasi web. */
  portalUrl: '',
  playStoreUrl: '',
  appStoreUrl: '',
};

/** Tautan Chat Admin. Tanpa nomor WhatsApp, tombol mengarah ke formulir di bawah halaman. */
export const chat = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Halo Admin SehatDigital, saya ingin tahu lebih lanjut tentang MediHRIS.')}`
  : '#demo';
