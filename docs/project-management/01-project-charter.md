# 01 — Project Charter (Project STI Kelompok 0)

- **Nama Proyek:** Dasbor Klasterisasi E-Commerce Strategis (2020–2024)
- **Tim Pelaksana:** Kelompok 0 — Sistem & Teknologi Informasi (STI)
- **Papan Manajemen Proyek (Miro):** https://miro.com/app/board/uXjVEGf667k=/?share_link_id=306611521155
- **Live Deliverable:** https://project-sti-kelompok0.vercel.app/

## 1. Latar Belakang & Permasalahan Bisnis
Pasar e-commerce lintas 13 kategori produk menunjukkan dinamika pendapatan, pertumbuhan YoY, ARPU, dan penetrasi yang sangat beragam selama 2020–2024. Pendekatan strategi seragam (*one-size-fits-all*) berisiko memboroskan anggaran pemasaran pada kategori ber-ARPU rendah atau kehilangan margin pada kategori premium.

## 2. Tujuan Proyek
1. Mengelompokkan 65 observasi kategori-tahun (2020–2024) ke dalam segmen pasar strategis menggunakan **K-Means Clustering (`k = 4`)** dan **PCA 2D**.
2. Menyusun matriks rencana aksi 3 pilar (*Pemasaran*, *Harga & Promosi*, *Operasional & Logistik*) untuk setiap segmen.
3. Menyajikan hasil analisis ke dalam **Dashboard Web Interaktif** yang dilengkapi **Analis Strategis AI (Gemini 2.5 Flash)** dan dipublikasikan secara langsung di Vercel.

## 3. Ruang Lingkup (Scope)
- **In-Scope:** Pengolahan data mentah (65 observasi), pemodelan K-Means & PCA di Google Colab, ekspor dataset hasil klaster di Google Sheets/CSV/XLSX, desain UI (Stitch), pengembangan aplikasi React + Vite + Vercel Serverless, serta dokumentasi manajemen proyek di Miro & GitHub.
- **Out-of-Scope:** Integrasi transaksi real-time ERP/POS, peramalan *time-series* di atas tahun 2024, dan autentikasi multi-tenant enterprise.

## 4. Kriteria Keberhasilan (Success Criteria)
- [x] Pipeline K-Means (`k = 4`) dan PCA 2D dapat direproduksi penuh di Google Colab.
- [x] Dataset hasil klaster tervalidasi (65/65 observasi lengkap tanpa missing values).
- [x] Dashboard 3 halaman (*Ringkasan Pasar*, *Klaster & PCA*, *Rencana Aksi Strategis*) berjalan responsif tanpa error di https://project-sti-kelompok0.vercel.app/.
- [x] Seluruh artefak (Data Raw, Data Cluster, Colab, Dashboard, Project Management) terintegrasi dalam 1 repositori GitHub.
