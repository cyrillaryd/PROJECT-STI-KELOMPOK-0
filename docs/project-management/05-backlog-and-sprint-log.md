# 05 — Backlog & Sprint Verification Log

**Miro Kanban & Timeline:** https://miro.com/app/board/uXjVEGf667k=/?share_link_id=306611521155

## Sprint Backlog (Status Akhir)

| ID | Item Pekerjaan | Prioritas | Status | Catatan Verifikasi |
| :--- | :--- | :---: | :---: | :--- |
| **STI-01** | Akuisisi & validasi dataset mentah 13 kategori (2020–2024) | P0 | Done | 65 observasi lengkap (`data/raw/ecommerce_raw_2020_2024.csv`) |
| **STI-02** | Eksperimen K-Means (`k=4`), Silhouette, & PCA 2D di Google Colab | P0 | Done | Tersinkron di Google Colab & `notebooks/ecommerce_clustering_kmeans_pca.ipynb` |
| **STI-03** | Ekspor hasil klasterisasi & pemetaan strategi 3 pilar | P0 | Done | Tersedia di Google Sheets & `data/processed/` |
| **STI-04** | Desain antarmuka Bahasa Indonesia (Stitch) & konversi ke React + Vite | P0 | Done | `tsc --noEmit && vite build` lulus tanpa error |
| **STI-05** | Integrasi drawer Analis Strategis AI (`gemini-2.5-flash`) + `/api/analyze` | P1 | Done | Mendukung Vercel Serverless + fallback lokal |
| **STI-06** | Deploy produksi ke Vercel & penamaan subdomain kustom | P0 | Done | Live di https://project-sti-kelompok0.vercel.app/ |
| **STI-07** | Konsolidasi repositori GitHub (data, Colab, dashboard, PM docs) | P0 | Done | Seluruh artefak terstruktur & ter-commit di branch `main` |
