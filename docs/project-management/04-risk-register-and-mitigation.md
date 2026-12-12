# 04 — Risk Register & Rencana Mitigasi

| ID | Risiko | Kategori | Dampak | Probabilitas | Strategi Mitigasi |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **R-01** | Perbedaan skala fitur (`Revenue` vs `ARPU` vs `Penetration`) mendistorsi jarak K-Means | Data / ML | Tinggi | Tinggi | Wajib menerapkan `StandardScaler` sebelum K-Means & PCA di notebook Colab. |
| **R-02** | Kebocoran `GEMINI_API_KEY` jika ditanam di bundle frontend produksi | Keamanan | Tinggi | Sedang | Menggunakan Vercel Serverless Function (`dashboard/api/analyze.ts`) dengan `process.env.GEMINI_API_KEY` server-side; `vite.config.ts` mengosongkan key pada build produksi. |
| **R-03** | Ketidakkonsistenan angka KPI antara Excel hasil cluster dan tampilan dashboard | Kualitas Data | Sedang | Sedang | Menyimpan dataset sumber di `data/raw/` & `data/processed/` dan memverifikasi render KPI langsung di browser. |
| **R-04** | Kendala symlink Windows (`EPERM`) saat local build Vercel CLI | Deployment | Rendah | Sedang | Menggunakan build produksi Vite (`dist/`) atau Git Import langsung ke Vercel Cloud Build (Linux). |
| **R-05** | Link cloud eksternal (Drive/Sheets/Colab/Miro) berubah hak akses menjadi privat | Kolaborasi | Sedang | Rendah | Menyimpan salinan mirror lokal (CSV, XLSX, `.ipynb`, Markdown) di dalam repositori GitHub ini. |
