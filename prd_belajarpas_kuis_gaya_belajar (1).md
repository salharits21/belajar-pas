# Product Requirements Document (PRD)

## BelajarPas — Kuis Gaya Belajar

**Versi:** 1.0 (MVP / Prototipe)

**Tanggal:** 17 Desember 2026

**Tech Stack:** Next.js (App Router, Fullstack / TypeScript, Tailwind CSS)

**Status:** Draft untuk Pengembangan

## 1. Ringkasan Eksekutif

**BelajarPas** adalah aplikasi web interaktif sederhana yang membantu siswa SMA dan mahasiswa mengenali gaya belajar dominan mereka (Visual, Auditori, atau Kinestetik) melalui 8 pertanyaan singkat. Produk ini dilengkapi dengan *landing page* promosi untuk menarik minat pengguna dan *lead capture form* (dummy) sebelum hasil kuis ditampilkan.

### Tujuan Proyek

* Membangun prototipe fungsional yang cepat dan mudah diakses tanpa perlu sistem autentikasi atau basis data.

* Menyediakan pengalaman pengguna (*user experience*) yang menarik dan relevan bagi pelajar/mahasiswa.

* Mengimplementasikan *flow* pemasaran sederhana dari *landing page* menuju konversi (pengisian kuis dan formulir).

## 2. Target Pengguna

* **Primer:** Siswa SMA/SMK (usia 15–18 tahun) yang sedang mempersiapkan ujian atau mencari cara belajar lebih efektif.

* **Sekunder:** Mahasiswa tingkat awal/akhir (usia 18–23 tahun) yang ingin meningkatkan efisiensi waktu belajar dan memahami materi kuliah.

* **Karakteristik:** Menginginkan hasil yang instan, tampilan visual yang segar/modern, bahasa yang santai namun informatif, dan ramah perangkat *mobile*.

## 3. Ruang Lingkup (Scope)

### Dalam Ruang Lingkup (In-Scope)

* **Landing Page:** Halaman promosi yang menjelaskan manfaat produk, cara kerja, dan tombol *Call to Action* (CTA).

* **Kuis Interaktif:** 8 pertanyaan pilihan ganda dengan sistem navigasi dan *progress bar*.

* **Formulir Dummy (Lead Capture):** Input Nama dan Email dengan validasi dasar sisi klien (*client-side*) sebelum membuka hasil.

* **Halaman Hasil:** Kalkulasi skor otomatis, tampilan gaya belajar dominan (Visual, Auditori, atau Kinestetik), deskripsi singkat, dan tips belajar praktis.

* **Simulasi Fullstack (Opsional):** Penggunaan Next.js Route Handlers (`/api/quiz-result`) untuk memproses perhitungan skor atau sekadar simulasi pengiriman formulir tanpa menyimpan ke database.

### Di Luar Ruang Lingkup (Out-of-Scope)

* Sistem Login / Register / Autentikasi pengguna.

* Penyimpanan data permanen ke basis data (PostgreSQL, MongoDB, dll.).

* Pengiriman email otomatis (SMTP / SendGrid / Resend).

* Integrasi pembayaran (*payment gateway*).

## 4. Fitur Inti & Spesifikasi Fungsional

### 4.1 Landing Page (`/`)

Bertujuan mempromosikan **BelajarPas** dan mengarahkan pengunjung untuk memulai kuis.

* **Hero Section:** Headline menarik, sub-headline singkat, ilustrasi/elemen visual, dan tombol CTA **"Mulai Kuis Gratis"** (mengarah ke `/kuis`).

* **Value Proposition / Manfaat:** 3 kartu singkat mengenai keunggulan (Cepat hanya 2 menit, Gratis & Tanpa Login, Tips Praktis).

* **Cara Kerja (How It Works):** 3 langkah mudah (Jawab 8 Pertanyaan → Isi Data Singkat → Lihat Hasil & Tips).

* **Preview Gaya Belajar:** Penjelasan singkat mengenai tipe Visual, Auditori, dan Kinestetik.

* **Footer:** Nama produk fiktif dan informasi hak cipta sederhana.

### 4.2 Kuis Gaya Belajar (`/kuis`)

* Terdiri dari **8 pertanyaan** dengan masing-masing 3 pilihan jawaban (A = Visual, B = Auditori, C = Kinestetik).

* Menampilkan **Progress Bar** (misalnya: *Pertanyaan 3 dari 8*).

* Pengguna dapat kembali ke pertanyaan sebelumnya (*Tombol Kembali*) jika ingin mengubah jawaban.

* Transisi halus antar pertanyaan.

### 4.3 Formulir Nama & Email (Sebelum Hasil)

* Muncul otomatis setelah pengguna menjawab pertanyaan ke-8.

* **Field:**

  * Nama Lengkap (Wajib, min. 2 karakter)

  * Alamat Email (Wajib, format email valid)

* **Perilaku Dummy:** Tidak ada penyimpanan ke database. Saat disubmit, state nama disimpan sementara di memori/URL/sessionStorage untuk menyapa pengguna di halaman hasil (misal: *"Halo, Budi! Gaya belajarmu adalah..."*).

* Tombol CTA: **"Lihat Hasil Gaya Belajarku"**.

### 4.4 Halaman Hasil (`/hasil`)

* **Kalkulasi Skor:** Menghitung jawaban terbanyak dari kategori Visual, Auditori, atau Kinestetik. Jika terjadi seri (*tie*), sistem dapat memilih prioritas atau menampilkan gaya belajar kombinasi (opsional).

* **Konten Hasil:**

  * Sapaan personal menggunakan nama dari formulir dummy.

  * Label/Badge Gaya Belajar Dominan (contoh: **Tipe Visual**).

  * Penjelasan singkat mengenai karakteristik gaya belajar tersebut.

  * **3–4 Tips Belajar Praktis** yang bisa langsung diterapkan.

  * Grafik/persentase sederhana distribusi skor (Visual % | Auditori % | Kinestetik %).

* **Aksi Tambahan:** Tombol **"Ulangi Kuis"** dan **"Kembali ke Beranda"**.

## 5. Alur Pengguna (User Flow)

```
[Landing Page (/)]
        │
        ▼ (Klik "Mulai Kuis")
[Halaman Kuis (/kuis)]
        │
        ▼ (Jawab Pertanyaan 1 s/d 8)
[Formulir Dummy (Nama & Email)]
        │
        ▼ (Validasi Sukses & Submit)
[Kalkulasi Skor (Client / Next.js API Route)]
        │
        ▼
[Halaman Hasil (/hasil)] ──► (Ulangi Kuis / Kembali ke Beranda)

```

## 6. Arsitektur Teknis (Next.js Fullstack)

### Tech Stack

* **Framework:** Next.js 14+ (App Router)

* **Bahasa:** TypeScript

* **Styling:** Tailwind CSS

* **Ikon:** Lucide React

* **State Management:** React `useState` / `useContext` atau `sessionStorage` untuk mempertahankan state antar halaman jika diperlukan.

### Struktur Folder (Saran)

```
src/
├── app/
│   ├── api/
│   │   └── submit-quiz/
│   │       └── route.ts        # Endpoint dummy (POST) untuk kalkulasi skor & log console
│   ├── kuis/
│   │   └── page.tsx            # Halaman kuis 8 pertanyaan & formulir dummy
│   ├── hasil/
│   │   └── page.tsx            # Halaman hasil & tips gaya belajar
│   ├── layout.tsx              # Root layout & font (mis. Plus Jakarta Sans / Inter)
│   └── page.tsx                # Landing Page promosi BelajarPas
├── components/
│   ├── landing/                # Komponen khusus landing page (Hero, Features, Steps)
│   ├── quiz/                   # Komponen QuizCard, ProgressBar, DummyLeadForm
│   └── result/                 # Komponen ResultCard, ScoreBreakdown
└── data/
    └── questions.ts            # Data statis 8 pertanyaan & deskripsi/tips hasil

```

### Struktur Data Pertanyaan (Contoh di `src/data/questions.ts`)

```
export type LearningStyle = 'visual' | 'auditori' | 'kinestetik';

export interface Option {
  text: string;
  type: LearningStyle;
}

export interface Question {
  id: number;
  question: string;
  options: Option[];
}

```

## 7. Kriteria Keberhasilan (Acceptance Criteria)

1. **Landing Page:** Seluruh informasi produk tampil rapi di layar desktop maupun mobile, dan tombol CTA mengarah dengan benar ke halaman kuis.

2. **Kuis:** Pengguna dapat menjawab seluruh 8 pertanyaan dari awal hingga akhir tanpa *error*, dan *progress bar* berjalan akurat.

3. **Formulir Dummy:** Tombol *submit* tidak dapat diproses jika nama kosong atau format email tidak valid.

4. **Halaman Hasil:** Menampilkan hasil gaya belajar yang sesuai dengan jawaban terbanyak, menyertakan nama pengguna, persentase skor, dan minimal 3 tips belajar.

5. **Tanpa Database:** Aplikasi berjalan lancar tanpa memerlukan koneksi ke database eksternal maupun file `.env` yang rumit.