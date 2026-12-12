# Dasbor Klasterisasi E-Commerce Strategis (2020–2024) — Project STI Kelompok 0

[![Live Dashboard](https://img.shields.io/badge/Live%20Dashboard-Vercel-000000?logo=vercel)](https://project-sti-kelompok0.vercel.app/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1ChTXA1PkwbQe0ijPYEeypssXMq35Pqqb?usp=sharing)
[![Project Management](https://img.shields.io/badge/Project%20Management-Miro%20Board-FFD02F?logo=miro&logoColor=black)](https://miro.com/app/board/uXjVEGf667k=/?share_link_id=306611521155)
[![Data Hasil Cluster](https://img.shields.io/badge/Data%20Cluster-Google%20Sheets-34A853?logo=googlesheets&logoColor=white)](https://docs.google.com/spreadsheets/d/1mJquE4jiRNQF1cacqekqMwz58WEZefT9dequOwY8AvI/edit?usp=sharing)

Repositori terpadu **Project STI — Kelompok 0** untuk proyek analitik strategis pasar e-commerce (2020–2024) berbasis **K-Means Clustering (`k = 4`)**, **Principal Component Analysis (PCA 2D)**, dan **Dashboard Interaktif AI Studio + Gemini 2.5 Flash** yang telah dideploy ke Vercel.

---

## Tautan Resmi Proyek (Quick Access)

| Komponen | Platform | Tautan |
| :--- | :--- | :--- |
| **Live Dashboard** | Vercel | https://project-sti-kelompok0.vercel.app/ |
| **Notebook Analisis & Clustering** | Google Colab | https://colab.research.google.com/drive/1ChTXA1PkwbQe0ijPYEeypssXMq35Pqqb?usp=sharing |
| **Data Raw (2020–2024)** | Google Drive | https://drive.google.com/file/d/1mUxFreSp1Z-006i3nQFg5Lb3QlQYOVwu/view?usp=drive_link |
| **Data Hasil Cluster & Strategi** | Google Sheets | https://docs.google.com/spreadsheets/d/1mJquE4jiRNQF1cacqekqMwz58WEZefT9dequOwY8AvI/edit?usp=sharing |
| **Project Management Board** | Miro | https://miro.com/app/board/uXjVEGf667k=/?share_link_id=306611521155 |

---

## Arsitektur Alur Kerja (CRISP-DM End-to-End)

```mermaid
flowchart LR
    A["Data Raw<br/>(65 Observasi, 13 Kategori, 2020-2024)"] --> B["Google Colab<br/>StandardScaler + K-Means (k=4) + PCA 2D"]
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
│   │   └── ecommerce_raw_2020_2024.csv                # Data mentah (65 baris × 9 kolom)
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

## Otomatisasi End-to-End (Auto-Sync Pipeline)

Repositori ini mendukung pembaruan otomatis dari **Data Raw → K-Means/PCA → Google Sheets → Dashboard Vercel**:

1. **Dashboard Live-Sync dari Google Sheets (`dashboard/api/sheet-data.ts`)**:
   - Setiap kali dashboard dibuka atau tombol **Sheets Live / Sinkronkan** diklik, aplikasi mengambil data CSV terbaru langsung dari Google Sheets Hasil Cluster (cache 60 detik di Vercel Edge, dengan fallback ke snapshot lokal jika offline).
2. **Auto-Clustering CI/CD (`.github/workflows/auto-clustering-sync.yml` & `scripts/run_clustering_pipeline.py`)**:
   - Berjalan otomatis setiap ada perubahan di `data/raw/`, setiap hari pukul **08:00 WIB**, atau manual lewat tombol **Run workflow** di tab *GitHub Actions*.
   - Menjalankan ulang `StandardScaler → K-Means (k=4) → PCA 2D`, memperbarui `data/processed/*.csv` & `.xlsx`, dan (jika `GOOGLE_SERVICE_ACCOUNT_JSON` ditambahkan di *GitHub Repo Secrets* + email service account diberi akses *Editor* di Google Sheets) langsung memperbarui Google Sheets Hasil Cluster secara otomatis.

---

## Menjalankan Dashboard Secara Lokal

```bash
cd dashboard
npm install
npm run dev
```

Untuk deployment Vercel dengan fitur **Analis AI** di sisi server, atur environment variable `GEMINI_API_KEY` di **Vercel Dashboard → Project Settings → Environment Variables**.
