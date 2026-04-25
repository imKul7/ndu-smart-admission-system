# CampusAdmission SOA Starter

Project starter ini dibuat khusus supaya kamu bisa mulai **dari nol** memakai **HTML, CSS, dan JavaScript biasa** di VS Code.
Alasannya sederhana: kamu bilang belum paham Laravel, Next.js, dan framework lain, jadi fondasinya dibuat yang paling ramah untuk pemula tapi tetap terlihat profesional.

## Tema Project
**Portal PMB Terintegrasi Kampus (CampusAdmission SOA)**

Fokus utamanya:
- tampilan modern dan enak dilihat
- struktur file banyak tapi rapi
- mudah dibuka di VS Code
- siap dikembangkan pelan-pelan
- tetap kuat secara konsep SOA untuk tugas kuliah

## Cara Menjalankan di VS Code
1. Extract file ZIP.
2. Buka folder project ini di VS Code.
3. Install extension **Live Server**.
4. Klik kanan file `public/index.html`.
5. Pilih **Open with Live Server**.
6. Website akan terbuka di browser.

## Halaman yang Sudah Disiapkan
- Home / Landing Page
- Login
- Register
- Dashboard Calon Mahasiswa
- Form Pendaftaran
- Upload Dokumen
- Pembayaran
- Hasil Seleksi
- Dashboard Admin
- Detail Pendaftar
- Laporan
- FAQ

## Konsep SOA yang Disiapkan
Walaupun versi ini masih berupa starter front-end, struktur akademiknya sudah disiapkan:
- Auth Service
- Applicant Service
- Registration Service
- Document Service
- Payment Service
- Selection Service
- Notification Service
- Reporting Service

Detailnya ada di folder:
- `docs/`
- `backend-soa-blueprint/`
- `database/`

## Saran Belajar Step by Step
Mulai dari yang paling aman:
1. Pahami folder `public/`
2. Jalankan `index.html`
3. Ubah warna, teks, navbar, dan section
4. Pelajari file `public/assets/css/main.css`
5. Lanjut ke `public/assets/js/`
6. Baru setelah UI rapi, kita lanjut bikin backend dan database lebih dalam

## File Penting untuk Kamu Pelajari Dulu
- `public/index.html`
- `public/assets/css/main.css`
- `public/assets/css/layout/navbar.css`
- `public/assets/css/pages/home.css`
- `public/assets/js/app.js`
- `docs/02-soa-architecture.md`
- `database/schema.sql`

## Catatan
Ini dibuat sebagai **starter project profesional untuk tugas kampus**, bukan produk final.
Setelah kamu buka dan paham strukturnya, langkah berikutnya bisa kita kerjakan bersama:
- rapikan UI
- tambah fitur real
- sambungkan form
- buat login sederhana
- buat database
- lanjut ke backend

Selamat mulai. Jangan panik lihat banyak file. Strukturnya memang sengaja dibuat banyak, tapi dibagi per folder supaya tidak berantakan.
