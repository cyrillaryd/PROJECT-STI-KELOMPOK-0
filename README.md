# 📊 Strategic E-Commerce Clustering Dashboard (2020–2024)
**Final Exam Project — `IT255102` Sistem dan Teknologi Informasi (A)**

[[https://img.shields.io/badge/Live_Dashboard-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white]](https://project-sti-kelompok0.vercel.app/)
[[https://img.shields.io/badge/Notebook-Google_Colab-F9AB00?style=for-the-badge&logo=googlecolab&logoColor=white]](https://colab.research.google.com/drive/1ChTXA1PkwbQe0ijPYEeypssXMq35Pqqb?usp=sharing)
[[https://img.shields.io/badge/Dataset-Google_Sheets-34A853?style=for-the-badge&logo=googlesheets&logoColor=white]](https://docs.google.com/spreadsheets/d/1mJquE4jiRNQF1cacqekqMwz58WEZefT9dequOwY8AvI/edit?usp=sharing)
[[https://img.shields.io/badge/Project_Board-Miro-FFD02F?style=for-the-badge&logo=miro&logoColor=black]](https://miro.com/app/board/uXjVEGf667k=/?share_link_id=306611521155)

*Segmentasi pasar e-commerce (13 kategori produk, 2020–2024) berbasis **CRISP-DM**, **K-Means Clustering (k = 4)**, dan **PCA 2D**, terintegrasi langsung dengan dashboard analitik interaktif.*

</div>

---

## 👥 Tim Penyusun — Kelompok 0

| No | Nama Lengkap | NRP |
| :---: | :--- | :---: |
| 1 | **Cyrilla Reyda Irvandy** | `6032261080` |
| 2 | **Aulya Yusnia Yuliawan** | `6032261003` |
| 3 | **Achmad Churum Aqsa** | `6032261060` |

---

## 🔗 Akses Cepat Proyek

| Komponen | Platform | Tautan |
| :--- | :--- | :--- |
| **Live Dashboard** | Vercel (React + Vite + Gemini AI) | [project-sti-kelompok0.vercel.app](https://project-sti-kelompok0.vercel.app/) |
| **Notebook Analisis (CRISP-DM)** | Google Colab | [Buka Notebook Colab](https://colab.research.google.com/drive/1ChTXA1PkwbQe0ijPYEeypssXMq35Pqqb?usp=sharing) |
| **Data Mentah / Raw (2020–2024)** | Google Drive / Sheets | [Buka Data Raw](https://docs.google.com/spreadsheets/d/1oZxhTvLvHqGLjTyz3Cc0coWwvSBduUxw/edit?usp=drive_link&ouid=115737626193285731787&rtpof=true&sd=true) |
| **Data Bersih / Clean Data (2020–2024)** | Google Drive | [Buka Clean Data](https://drive.google.com/file/d/1mUxFreSp1Z-006i3nQFg5Lb3QlQYOVwu/view?usp=drive_link) |
| **Data Hasil Klaster & Strategi** | Google Sheets (Live Sync) | [Buka Google Sheets](https://docs.google.com/spreadsheets/d/1mJquE4jiRNQF1cacqekqMwz58WEZefT9dequOwY8AvI/edit?usp=sharing) |
| **Manajemen Proyek & Sprint** | Miro | [Buka Miro Board](https://miro.com/app/board/uXjVEGf667k=/?share_link_id=306611521155) |

---

## 📌 Ringkasan Data & Temuan Utama

- **Cakupan Data:** `65` observasi dari `13` kategori produk e-commerce selama periode **2020–2024**.
- **Metrik Agregat:** Total Pendapatan **`$144.28B`** · Rata-rata Pertumbuhan **`19.96%`** · Rata-rata ARPU **`$132.22`** · Rata-rata Penetrasi **`12.08%`**.
- **Alur Integrasi (*Live Sync*):** Pembaruan pada Google Sheets otomatis disinkronkan ke dashboard Vercel melalui `dashboard/api/sheet-data.ts` (dengan cache 60 detik di Vercel Edge dan *fallback* snapshot lokal saat offline).

### 🎯 Profil 4 Segmen Pasar (K-Means `k = 4`)

| Klaster | Segmen Pasar | Karakteristik & Fokus Strategi |
| :---: | :--- | :--- |
| **0** | **Segmen 1 — Pilar Utama Pendapatan** | Retensi pelanggan loyal, *cross-sell* harian, dan *micro-fulfillment* Tier-1 |
| **1** | **Segmen 2 — Pasar Berkembang Stabil** | Edukasi konten, paket *starter-kit* bundel, dan ekspansi penetrasi Tier-2/suburban |
| **2** | **Segmen 3 — Niche Daya Beli Tinggi & Tumbuh Cepat** | Pembiayaan cicilan 0%, proteksi layanan premium, dan pengiriman ekstra aman (*white-glove*) |
| **3** | **Segmen 4 — Pasar Massal Penetrasi Tinggi** | *Auto-replenishment*, minimum belanja gratis ongkir, dan otomatisasi pengiriman massal |

---

## 🗂️ Struktur Repositori

```text
PROJECT-STI-KELOMPOK-0/
├── README.md                              # Dokumentasi utama & tautan lintas platform
├── data/
│   ├── README.md                          # Kamus data
│   ├── raw/ecommerce_raw_2020_2024.csv    # Dataset mentah (2020–2024)
│   └── processed/                         # Hasil klastering (.csv & .xlsx)
├── notebooks/
│   └── ecommerce_clustering_kmeans_pca.ipynb  # Mirror notebook Colab (CRISP-DM)
├── dashboard/                             # Aplikasi Web React + Vite + Vercel Serverless
│   ├── api/                               # Serverless endpoints (analyze.ts, sheet-data.ts)
│   └── src/                               # Komponen UI & layanan sinkronisasi data
└── docs/project-management/               # Charter, WBS, RACI, Risk Register, Backlog & Sprint
```

---

## 💻 Menjalankan Dashboard Secara Lokal

```bash
cd dashboard
npm install
npm run dev
```
