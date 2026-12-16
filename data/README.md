# Dokumentasi Dataset — Project STI Kelompok 0

Folder `data/` menyimpan seluruh dataset untuk analisis segmentasi pasar *e-commerce* Indonesia (**2020–2024**) yang dikelola secara otomatis oleh pipeline **GitHub Actions** (`.github/workflows/auto-update-clustering.yml` → `scripts/run_pipeline.py`).

---

## Berkas Lokal di Repositori

| Folder & Berkas | Deskripsi | Sumber / Pembaruan |
| :--- | :--- | :--- |
| `raw/raw_data_ecommerce_indonesia_USD_en.csv` | Data mentah ekspor **Statista Market Insights: eCommerce Indonesia** (cakupan `2017–2031`, format multi-bagian: *Revenue*, *Revenue Change*, *ARPB*, *Buyers*, *Penetration Rate*). | Sumber utama Statista Indonesia (input untuk `scripts/run_pipeline.py` dan Google Colab). |
| `clean/ecommerce_clean_2020_2024.csv` | Dataset panel bersih periode **2020–2024** (`65` baris observasi = `13` kategori produk × `5` tahun, `9` kolom). | Dihasilkan otomatis oleh `scripts/run_pipeline.py` (dan Colab). |
| `processed/hasil_clustering_strategic_ecommerce_2020_2024.csv` | Hasil klasterisasi K-Means (`k = 4`), koordinat **PCA 2D** (`PCA_1`, `PCA_2`), label `Segmen_Pasar`, dan 3 kolom rekomendasi strategis (*Marketing*, *Pricing/Promo*, *Operations/Logistics*). | Dihasilkan otomatis oleh `scripts/run_pipeline.py` & menjadi sumber **`GitHub Live`** untuk Dashboard Vercel. |
| `processed/hasil_clustering_strategic_ecommerce_2020_2024.xlsx` | Versi Excel (`.xlsx`, sheet `Data_Hasil_Clustering`) dari hasil klasterisasi dan matriks strategis. | Dihasilkan otomatis oleh `scripts/run_pipeline.py`. |

---

## Kamus Variabel (`ecommerce_clean_2020_2024.csv`)

| Nama Kolom | Tipe | Deskripsi |
| :--- | :--- | :--- |
| `ID_Observasi` | Integer | Nomor urut unik observasi (`1–65`). |
| `Kategori_Produk` | String | Nama `13` sub-sektor kategori produk *e-commerce* Indonesia. |
| `Tahun` | Integer | Tahun observasi (`2020–2024`). |
| `Periode` | String | Label cakupan waktu (`Aktual (2020-2024)`). |
| `Revenue_Billion_USD` | Float | Estimasi pendapatan penjualan ritel **B2C barang fisik** dalam miliar USD (termasuk PPN/VAT, tidak termasuk C2C/B2B/reCommerce; bukan GMV platform). |
| `Revenue_Growth_Pct` | Float | Laju pertumbuhan pendapatan tahunan (*YoY*) dalam persen (`%`). |
| `ARPU_USD` | Float | *Average Revenue per Buyer* (*ARPB*) tahunan dalam USD. |
| `Buyers_Million` | Float | Jumlah pembeli aktif dalam juta pengguna. |
| `Penetration_Pct` | Float | Persentase pembeli aktif dari **jumlah pengguna internet** di Indonesia sesuai definisi Statista (`%`). |

---

## Otomasi & Sinkronisasi

1. Setiap kali `data/raw/raw_data_ecommerce_indonesia_USD_en.csv` atau `scripts/run_pipeline.py` diperbarui di branch `main`, workflow `.github/workflows/auto-update-clustering.yml` otomatis memperbarui `data/clean/` dan `data/processed/`.
2. Aplikasi web di `dashboard/` menarik `data/processed/hasil_clustering_strategic_ecommerce_2020_2024.csv` secara langsung melalui endpoint `/api/sheet-data` (**GitHub Live**).
