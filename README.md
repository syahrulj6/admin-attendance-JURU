## Admin Absensi Karyawan

Sebuah aplikasi dashboard admin sederhana untuk mencatat dan mengelola absensi karyawan. Dibangun dengan React + Vite, menggunakan CoreUI styling dan beberapa komponen kecil untuk form, tabel, pagination, dan layout.

Tujuan dokumentasi ini adalah membantu pengembang lain memahami struktur proyek, menjalankan lingkungan pengembangan, dan berkontribusi dengan nyaman.

**Fitur utama**

- Ringkasan data absensi
- Menambah, mengubah, menghapus entri absensi
- Penyimpanan lokal (localStorage) untuk pengembangan cepat
- Tabel dengan paging, badge status, dan aksi cepat

## Cepat: Menjalankan proyek

1. Pasang dependensi:

```bash
npm install
```

2. Jalankan server dev:

```bash
npm run dev
```

3. (Opsional) Build untuk produksi:

```bash
npm run build
```

## Struktur proyek (singkat)

- `src/` – kode sumber utama
  - `components/` – komponen UI (`AttendanceForm`, `AttendanceTable`, `Pagination`, `DeleteModal`)
  - `layouts/` – tata letak aplikasi (`DashboardLayout`)
  - `pages/` – views / page routes (`AttendanceList`, `AttendanceCreate`, `AttendanceEdit`)
  - `lib/` – utilitas aplikasi (`storage.ts` untuk localStorage, `validation.ts` untuk schema)
  - `styles/` – CSS utama (`backstrap.css`)
  - `types/` – tipe TypeScript (mis. `attendance.ts`)

Untuk dokumentasi lebih lengkap, lihat folder `docs/`.

## Pengembangan & Kontribusi

- Ikuti panduan di `docs/CONTRIBUTING.md` untuk setup tambahan, alur commit, dan gaya kode.
- Jika Anda ingin menambahkan fitur, buka isu (issue) lalu kirim PR yang kecil dan terfokus.

## Catatan UI/Styling

- Styling utama ada di `src/styles/backstrap.css`. Proyek menggunakan beberapa variabel CSS untuk warna, permukaan (`--admin-surface`) dan skema sidebar/topbar yang dapat diubah di sana.

---

Docs lengkap tersedia di [docs/README.md](docs/README.md)
