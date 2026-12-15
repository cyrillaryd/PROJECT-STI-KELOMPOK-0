# Dasbor Klasterisasi E-Commerce Strategis (2020–2024) — Project STI Kelompok 0

[![Live Dashboard](https://img.shields.io/badge/Live%20Dashboard-Vercel-000000?logo=vercel)](https://project-sti-kelompok0.vercel.app/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1ChTXA1PkwbQe0ijPYEeypssXMq35Pqqb?usp=sharing)
[![Project Management](https://img.shields.io/badge/Project%20Management-Miro%20Board-FFD02F?logo=miro&logoColor=black)](https://miro.com/app/board/uXjVEGf667k=/?share_link_id=306611521155)
[![Data Hasil Cluster](https://img.shields.io/badge/Data%20Cluster-Google%20Sheets-34A853?logo=googlesheets&logoColor=white)](https://docs.google.com/spreadsheets/d/1mJquE4jiRNQF1cacqekqMwz58WEZefT9dequOwY8AvI/edit?usp=sharing)

Repositori terpadu **Project STI — Kelompok 0** (*Final Exam Project* mata kuliah **IT255102 — Sistem dan Teknologi Informasi (A)**) untuk proyek analitik strategis pasar e-commerce (2020–2024) berbasis **K-Means Clustering (`k = 4`)**, **Principal Component Analysis (PCA 2D)**, dan **Dashboard Interaktif AI Studio + Gemini 2.5 Flash** yang telah dideploy ke Vercel.

---

## Anggota Kelompok 0

| No | Nama Lengkap | NRP |
| :---: | :--- | :---: |
| 1 | **Cyrilla Reyda Irvandy** | `6032261080` |
| 2 | **Aulya Yusnia Yuliawan** | `6032261003` |
| 3 | **Achmad Churum Aqsa** | `6032261060` |

---

## Tautan Resmi Proyek (Quick Access)

| Komponen | Platform | Tautan |
| :--- | :--- | :--- |
| **Live Dashboard** | Vercel | https://project-sti-kelompok0.vercel.app/ |
| **Notebook Analisis & Clustering** | Google Colab | https://colab.research.google.com/drive/1ChTXA1PkwbQe0ijPYEeypssXMq35Pqqb?usp=sharing |
| **Data Raw (2020–2024)** | Google Sheets | https://docs.google.com/spreadsheets/d/1oZxhTvLvHqGLjTyz3Cc0coWwvSBduUxw/edit?usp=drive_link&ouid=115737626193285731787&rtpof=true&sd=true |
| **Data Bersih / Clean Data (2020–2024)** | Google Drive | https://drive.google.com/file/d/1mUxFreSp1Z-006i3nQFg5Lb3QlQYOVwu/view?usp=drive_link |
| **Data Hasil Cluster & Strategi** | Google Sheets | https://docs.google.com/spreadsheets/d/1mJquE4jiRNQF1cacqekqMwz58WEZefT9dequOwY8AvI/edit?usp=sharing |
| **Project Management Board** | Miro | https://miro.com/app/board/uXjVEGf667k=/?share_link_id=306611521155 |

---

## Arsitektur Alur Kerja (CRISP-DM End-to-End)

```mermaid
flowchart LR
    A["Data Raw & Clean<br/>(65 Observasi, 13 Kategori, 2020-2024)"] --> B["Google Colab<br/>StandardScaler + K-Means (k=4) + PCA 2D"]
    B --> C["Data Hasil Cluster<br/>(Google Sheets + CSV/XLSX)"]
    C --> D["Dashboard AI Studio<br/>React + Vite + TypeScript + Gemini API"]
    D --> E["Live Production<br/>project-sti-kelompok0.vercel.app"]
    F["Project Management<br/>Miro Board + Docs"] -. Governance .-> B
    F -. Governance .-> D
```

---

## Struktur Repositori

```text
project-sti-kelompok0/
├── README.md                                          # Dokumentasi utama & tautan lintas platform
├── data/
│   ├── README.md                                      # Kamus data & tautan sumber cloud
│   ├── raw/
│   │   └── raw_data_ecommerce_worldwide_USD_en.xlsx   # Data mentah Statista (7 sheet)
│   ├── clean/
│   │   └── ecommerce_clean_2020_2024.csv            # Data bersih (65 baris × 9 kolom)
│   └── processed/
│       ├── hasil_clustering_strategic_ecommerce_2020_2024.csv
│       └── hasil_clustering_strategic_ecommerce_2020_2024.xlsx
├── notebooks/
│   └── ecommerce_clustering_kmeans_pca.ipynb          # Mirror notebook Colab (CRISP-DM)
├── dashboard/                                         # Aplikasi Web React + Vite + Vercel Serverless
│   ├── api/analyze.ts                                 # Vercel Serverless Gemini 2.5 Flash endpoint
│   ├── src/                                           # Komponen UI, grafik SVG, dataset, & AI drawer
│   ├── vercel.json                                    # Konfigurasi deployment Vercel
│   └── package.json
└── docs/
    └── project-management/
        ├── 01-project-charter.md                      # Piagam proyek, tujuan, & kriteria sukses
        ├── 02-wbs-and-timeline.md                     # WBS CRISP-DM, milestone, & jadwal
        ├── 03-raci-and-team-roles.md                  # Matriks RACI & pembagian peran Kelompok 0
        ├── 04-risk-register-and-mitigation.md         # Register risiko teknis, data, & operasional
        └── 05-backlog-and-sprint-log.md               # Backlog Kanban & log verifikasi deliverable
```

---

## Ringkasan 4 Segmen Pasar (Hasil K-Means `k = 4`)

| Klaster | Nama Segmen | Fokus Strategis Utama |
| :--- | :--- | :--- |
| **Klaster 0** | **Segmen 1 — Pemimpin Pasar Utama** | Retensi pelanggan loyal, cross-sell harian, micro-fulfillment Tier-1 |
| **Klaster 1** | **Segmen 2 — Berkembang Stabil** | Edukasi konten, bundel starter-kit, ekspansi penetrasi suburban/Tier-2 |
| **Klaster 2** | **Segmen 3 — ARPU Tinggi & Pertumbuhan Cepat** | Pembiayaan 0%, proteksi layanan premium, pengiriman white-glove |
| **Klaster 3** | **Segmen 4 — Penetrasi Tinggi, ARPU Rendah** | Auto-replenishment, batas minimum belanja gratis ongkir, otomatisasi parcel |

---

## Live Sync Google Sheets → Dashboard Vercel

Dashboard ini terhubung langsung ke **Google Sheets Hasil Cluster** melalui `dashboard/api/sheet-data.ts` dan `dashboard/src/services/sheetDataService.ts`:
- Setiap kali dashboard dibuka atau tombol **Sheets Live / Sinkronkan** diklik, aplikasi otomatis mengambil data CSV terbaru dari Google Sheets Hasil Cluster (cache 60 detik di Vercel Edge, dengan fallback ke snapshot lokal bila offline).
- Begitu hasil cluster di Google Sheets diperbarui dari Google Colab, tampilan KPI, grafik tren, plot PCA 2D, dan kartu strategi di https://project-sti-kelompok0.vercel.app/ langsung ikut terbarui tanpa perlu deploy ulang.

---

## Menjalankan Dashboard Secara Lokal

```bash
cd dashboard
npm install
npm run dev
```

Untuk deployment Vercel dengan fitur **Analis AI** di sisi server, atur environment variable `GEMINI_API_KEY` di **Vercel Dashboard → Project Settings → Environment Variables**.
