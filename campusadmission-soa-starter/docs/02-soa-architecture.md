# 02 - SOA Architecture

## Arsitektur Ringkas
Sistem dibagi menjadi beberapa layanan agar setiap proses memiliki tanggung jawab yang jelas.

### 1. Presentation Layer
Portal web untuk:
- calon mahasiswa
- admin PMB

### 2. API Gateway
Menjadi gerbang utama komunikasi dari web ke service.

### 3. Services
- Auth Service
- Applicant Service
- Registration Service
- Document Service
- Payment Service
- Selection Service
- Notification Service
- Reporting Service

## Alur Utama
1. User membuat akun di Auth Service
2. Biodata disimpan di Applicant Service
3. Form pendaftaran diproses Registration Service
4. Dokumen dicek di Document Service
5. Pembayaran diproses Payment Service
6. Hasil seleksi diputuskan oleh Selection Service
7. Status dikirim lewat Notification Service
8. Data rekap ditampilkan oleh Reporting Service

## Mermaid Diagram
```mermaid
flowchart LR
    A[Frontend Portal PMB] --> B[API Gateway]
    B --> C[Auth Service]
    B --> D[Applicant Service]
    B --> E[Registration Service]
    B --> F[Document Service]
    B --> G[Payment Service]
    B --> H[Selection Service]
    B --> I[Notification Service]
    B --> J[Reporting Service]
```

## Nilai SOA yang Bisa Dijelaskan Saat Presentasi
- modular
- mudah dikembangkan
- tiap layanan punya fungsi spesifik
- lebih mudah integrasi dengan sistem lain
- cocok untuk kampus yang memiliki banyak unit
