# 03 - Service Analysis

## 1. Auth Service
### Fungsi
Mengelola login, register, session, dan role.
### Input
- email
- password
### Output
- token / session
- role user

## 2. Applicant Service
### Fungsi
Mengelola biodata calon mahasiswa.
### Input
- nama
- NIK
- alamat
- nomor HP
### Output
- profil pendaftar

## 3. Registration Service
### Fungsi
Mengelola formulir pendaftaran dan pilihan program studi.
### Input
- data sekolah
- jalur masuk
- pilihan prodi
### Output
- nomor pendaftaran
- status pendaftaran

## 4. Document Service
### Fungsi
Mengelola upload dan verifikasi berkas.
### Input
- foto
- rapor
- ijazah
- KTP / KK
### Output
- status valid / revisi

## 5. Payment Service
### Fungsi
Mengelola tagihan dan validasi pembayaran.
### Input
- nominal
- metode bayar
- bukti bayar
### Output
- status lunas / menunggu verifikasi

## 6. Selection Service
### Fungsi
Mengelola hasil seleksi.
### Input
- nilai
- dokumen
- status administrasi
### Output
- diterima / cadangan / tidak lolos

## 7. Notification Service
### Fungsi
Mengirim update status.
### Output
- email
- notifikasi dashboard

## 8. Reporting Service
### Fungsi
Menyediakan laporan dan statistik.
### Output
- total pendaftar
- pendaftar per prodi
- status pembayaran
