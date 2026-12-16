# Dashboard Klasterisasi E-Commerce (2020–2024) — Project STI Kelompok 0

[![Live Dashboard](https://img.shields.io/badge/Live%20Dashboard-Vercel-000000?logo=vercel)](https://project-sti-kelompok0.vercel.app/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/cyrillaryd/PROJECT-STI-KELOMPOK-0/blob/main/notebooks/ecommerce_clustering_kmeans_pca.ipynb)
[![Project Management](https://img.shields.io/badge/Project%20Management-Miro%20Board-FFD02F?logo=miro&logoColor=black)](https://miro.com/app/board/uXjVEGf667k=/?share_link_id=306611521155)

Repositori **Project STI — Kelompok 0** (*Final Exam Project* mata kuliah **IT255102 — Sistem dan Teknologi Informasi (A)**) untuk analisis segmentasi pasar *e-commerce* Indonesia (**2020–2024**) berbasis **CRISP-DM**, **K-Means Clustering (`k = 4`)**, **Principal Component Analysis (PCA 2D)**, otomasi **GitHub Actions**, dan **Dashboard Interaktif** yang dideploy ke Vercel.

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
| **Notebook Analisis & Clustering** | Google Colab (GitHub-Linked) | https://colab.research.google.com/github/cyrillaryd/PROJECT-STI-KELOMPOK-0/blob/main/notebooks/ecommerce_clustering_kmeans_pca.ipynb |
| **Data Raw Indonesia (Statista)** | GitHub (`data/raw/`) | [raw_data_ecommerce_indonesia_USD_en.csv](https://github.com/cyrillaryd/PROJECT-STI-KELOMPOK-0/blob/main/data/raw/raw_data_ecommerce_indonesia_USD_en.csv) |
| **Data Bersih (2020–2024)** | GitHub (`data/clean/`) | [ecommerce_clean_2020_2024.csv](https://github.com/cyrillaryd/PROJECT-STI-KELOMPOK-0/blob/main/data/clean/ecommerce_clean_2020_2024.csv) |
| **Data Hasil Cluster & Strategi** | GitHub (`data/processed/`) | [hasil_clustering_strategic_ecommerce_2020_2024.csv](https://github.com/cyrillaryd/PROJECT-STI-KELOMPOK-0/blob/main/data/processed/hasil_clustering_strategic_ecommerce_2020_2024.csv) |
| **Project Management Board** | Miro | https://miro.com/app/board/uXjVEGf667k=/?share_link_id=306611521155 |

---

## Highlight Metrik & Fitur Utama

- **Cakupan Data:** `65` observasi panel (`13` kategori produk × `5` tahun, `2020–2024`) dari **Statista Market Insights: eCommerce Indonesia** dengan total pendapatan kumulatif **`$144,28B`**.
- **Kualitas Model (`k = 4`):** **Silhouette Score `0,4572`** dan **PCA 2D** mempertahankan **`79,17%`** varians kumulatif (`PCA_1` Volume & Jangkauan Pembeli `48,12%`, `PCA_2` Nilai Pasar & Daya Beli `31,05%`).
- **3 Tab Analitik Interaktif di Dashboard:**
  1. **`1. Market Overview`** — KPI pasar kumulatif 2020–2024, tren pendapatan YoY, dan tabel ringkasan per kategori.
  2. **`2. Segmentasi & PCA`** — Peta sebaran klaster PCA 2D, komposisi anggota tiap klaster, dan profil perbandingan metrik.
  3. **`3. Action Plan`** — Rekomendasi strategis (*Marketing*, *Pricing/Promo*, *Operations/Logistics*) yang otomatis mengikuti anggota klaster aktual, termasuk kepatuhan regulasi **PP 28/2024** untuk *Tobacco Products*.
- **Analis AI Terintegrasi:** Asisten AI berbasis Gemini di sisi server (`/api/analyze`) untuk tanya-jawab langsung terhadap data segmentasi.

---

## Arsitektur Alur Kerja (CRISP-DM End-to-End)

```mermaid
flowchart LR
    A["Data Raw Statista Indonesia<br/>data/raw/raw_data_ecommerce_indonesia_USD_en.csv"] --> B["GitHub Actions<br/>.github/workflows/auto-update-clustering.yml"]
    A --> C["Google Colab (GitHub-Linked)<br/>Data Cleaning + K-Means (k=4) + PCA 2D"]
    B --> D["scripts/run_pipeline.py<br/>Cleaning + Clustering + Export"]
    D --> E["Data Clean & Processed<br/>CSV & XLSX (65 obs, 2020–2024)"]
    F["Desain UI/UX di Stitch"] --> G["Web Dashboard<br/>React + Vite + TypeScript"]
    E -->|"GitHub Live (/api/sheet-data)"| H["Live Production<br/>project-sti-kelompok0.vercel.app"]
    G --> H
    I["Project Management<br/>Miro Board + Docs"] -. Governance .-> C
    I -. Governance .-> F
```

---

## Struktur Repositori

```text
PROJECT-STI-KELOMPOK-0/
├── README.md                                          # Dokumentasi utama & tautan proyek
├── .github/
│   └── workflows/
│       └── auto-update-clustering.yml                 # Otomasi pipeline saat data raw/script berubah
├── scripts/
│   └── run_pipeline.py                                # Pipeline cleaning, K-Means (k=4), PCA & export
├── data/
│   ├── README.md                                      # Kamus data & penjelasan variabel
│   ├── raw/
│   │   └── raw_data_ecommerce_indonesia_USD_en.csv    # Data mentah Statista Indonesia (2017–2031)
│   ├── clean/
│   │   └── ecommerce_clean_2020_2024.csv              # Data bersih (65 baris × 9 kolom, 2020–2024)
│   └── processed/
│       ├── hasil_clustering_strategic_ecommerce_2020_2024.csv
│       └── hasil_clustering_strategic_ecommerce_2020_2024.xlsx
├── notebooks/
│   └── ecommerce_clustering_kmeans_pca.ipynb          # Notebook CRISP-DM lengkap (Fase 1–6)
├── dashboard/                                         # Aplikasi Web React + Vite + Vercel Serverless
│   ├── api/
│   │   ├── analyze.ts                                 # Vercel Serverless endpoint Analis AI
│   │   └── sheet-data.ts                              # Proxy GitHub Live CSV untuk dashboard
│   ├── src/                                           # Komponen UI, grafik, dataset, & AI drawer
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

| Klaster | Nama Segmen | Anggota Kategori (2020–2024) | Fokus Strategis Utama |
| :---: | :--- | :--- | :--- |
| **Klaster 0** | **Segmen 1 — Niche Daya Beli Tinggi** | `DIY & Hardware Store`, `Tobacco Products` | **DIY:** bundling proyek, cicilan 0%, *heavy-duty packaging*. **Tobacco:** patuh **PP 28/2024** (verifikasi umur 21+/KTP, tanpa iklan promosi & PayLater). |
| **Klaster 1** | **Segmen 2 — Pasar Massal Penetrasi Tinggi** | `Beauty & Personal Care`, `Eyewear`, `Household Essentials` (2021–24), `Electronics` (2022–24), `Furniture` (2023–24) | *Lean inventory*, *cross-sell/upsell bundling*, *refill/subscription*, minimum order gratis ongkir, & poin loyalitas. |
| **Klaster 2** | **Segmen 3 — Pilar Utama Pendapatan** | `Fashion`, `Food` (2021–24) | Retensi VIP omnichannel, *virtual try-on* (Fashion), langganan rutin, *same-day delivery*, & *cold-chain logistics* (Food). |
| **Klaster 3** | **Segmen 4 — Pasar Berkembang & Transisi** | `Beverages`, `Media`, `OTC Pharmaceuticals`, `Toys & Hobby`, & kategori transisi 2020–2022 | *Social commerce*, *live shopping*, *flash-sale* terukur, *just-in-time inventory*, & inkubasi kenaikan kelas. |

---

## Auto-Update GitHub Actions & GitHub Live Sync → Vercel

- **Otomasi Pipeline (`auto-update-clustering.yml`):** Setiap kali `data/raw/**` atau `scripts/run_pipeline.py` diperbarui di branch `main`, GitHub Actions otomatis menjalankan `scripts/run_pipeline.py` dan meng-commit hasil terbaru ke `data/clean/` dan `data/processed/`.
- **Sinkronisasi Live Dashboard (`GitHub Live`):** Melalui `dashboard/api/sheet-data.ts` dan `dashboard/src/services/sheetDataService.ts`, dasbor Vercel mengambil CSV terbaru (`hasil_clustering_strategic_ecommerce_2020_2024.csv`) langsung dari GitHub Raw — sehingga pembaruan data otomatis tercermin di https://project-sti-kelompok0.vercel.app/.

---

## Menjalankan Dashboard Secara Lokal

```bash
cd dashboard
npm install
npm run dev
```

Untuk mengaktifkan fitur **Analis AI** pada deployment Vercel (`/api/analyze`), atur environment variable `GEMINI_API_KEY` di **Vercel Dashboard → Project Settings → Environment Variables**.
