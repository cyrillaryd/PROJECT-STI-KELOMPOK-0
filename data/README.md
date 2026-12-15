# Katalog Dataset — E-Commerce Strategis (2020–2024)

## Sumber Cloud Resmi
- **Data Raw (2020–2024) (Google Sheets):** https://docs.google.com/spreadsheets/d/1oZxhTvLvHqGLjTyz3Cc0coWwvSBduUxw/edit?usp=drive_link&ouid=115737626193285731787&rtpof=true&sd=true
- **Data Bersih / Clean Data (2020–2024) (Google Drive):** https://drive.google.com/file/d/1mUxFreSp1Z-006i3nQFg5Lb3QlQYOVwu/view?usp=drive_link
- **Data Hasil Cluster (Google Sheets):** https://docs.google.com/spreadsheets/d/1mJquE4jiRNQF1cacqekqMwz58WEZefT9dequOwY8AvI/edit?usp=sharing

## Berkas Lokal di Repositori
1. `raw/raw_data_ecommerce_worldwide_USD_en.xlsx` — Workbook Excel mentah asli dari Statista Market Insights (7 sheet: `Intro`, `Revenue`, `Key Players`, `Sales Channels`, `Buyers`, `Global Comparison`, `Key Market Indicators`).
2. `clean/ecommerce_clean_2020_2024.csv` — Dataset bersih hasil prapemrosesan: 65 observasi (13 kategori produk × 5 tahun: 2020–2024) berisi 9 kolom input sebelum klasterisasi.
3. `processed/hasil_clustering_strategic_ecommerce_2020_2024.csv` — 65 observasi lengkap dengan hasil klasterisasi K-Means (`Cluster`, `Segmen_Pasar`), proyeksi `PCA_1` & `PCA_2`, serta 3 pilar rekomendasi strategi bisnis.
4. `processed/hasil_clustering_strategic_ecommerce_2020_2024.xlsx` — Workbook Excel sumber hasil klasterisasi.

## Kamus Data (Data Dictionary)

| Kolom | Tipe | Deskripsi |
| :--- | :--- | :--- |
| `ID_Observasi` | Integer | Nomor urut observasi (1–65) |
| `Kategori_Produk` | String | Nama salah satu dari 13 kategori produk e-commerce |
| `Tahun` | Integer | Tahun pengamatan (2020–2024) |
| `Periode` | String | Label periode (`Aktual (2020-2024)`) |
| `Revenue_Billion_USD` | Float | Total pendapatan tahunan kategori dalam miliar USD ($B) |
| `Revenue_Growth_Pct` | Float | Laju pertumbuhan pendapatan tahunan YoY (%) |
| `ARPU_USD` | Float | *Average Revenue Per User* tahunan dalam USD ($) |
| `Buyers_Million` | Float | Jumlah pembeli aktif dalam juta pengguna |
| `Penetration_Pct` | Float | Tingkat penetrasi pasar (%) |
| `Cluster` | Integer | Label klaster K-Means (`0`, `1`, `2`, `3`) |
| `Segmen_Pasar` | String | Nama interpretasi bisnis untuk setiap klaster |
| `PCA_1`, `PCA_2` | Float | Koordinat proyeksi Principal Component Analysis 2D |
| `Fokus_Pemasaran` | String | Rekomendasi strategi akuisisi & retensi pelanggan |
| `Strategi_Harga_Promosi` | String | Rekomendasi optimasi margin, bundel, & promosi |
| `Strategi_Operasional_Logistik` | String | Rekomendasi rantai pasok, pemenuhan, & pengiriman |
