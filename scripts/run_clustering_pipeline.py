"""
Automated K-Means (k=4) + PCA 2D Clustering Pipeline — Project STI Kelompok 0.

Alur kerja:
1. Membaca data raw dari `data/raw/ecommerce_raw_2020_2024.csv` (atau URL Google Drive jika `RAW_DRIVE_FILE_ID` diset).
2. Menjalankan StandardScaler -> KMeans(n_clusters=4, random_state=42) -> PCA(n_components=2).
3. Memetakan tiap klaster ke 4 segmen strategis & 3 pilar rencana aksi secara deterministik.
4. Menyimpan hasil ke `data/processed/hasil_clustering_strategic_ecommerce_2020_2024.csv` & `.xlsx`.
5. Jika environment variable `GOOGLE_SERVICE_ACCOUNT_JSON` tersedia, otomatis memperbarui Google Sheets Hasil Cluster.
"""

from __future__ import annotations

import json
import os
import urllib.request
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import StandardScaler

REPO_ROOT = Path(__file__).resolve().parent.parent
RAW_CSV_PATH = REPO_ROOT / "data" / "raw" / "ecommerce_raw_2020_2024.csv"
PROCESSED_CSV_PATH = REPO_ROOT / "data" / "processed" / "hasil_clustering_strategic_ecommerce_2020_2024.csv"
PROCESSED_XLSX_PATH = REPO_ROOT / "data" / "processed" / "hasil_clustering_strategic_ecommerce_2020_2024.xlsx"

DEFAULT_SHEET_ID = "1mJquE4jiRNQF1cacqekqMwz58WEZefT9dequOwY8AvI"
DEFAULT_WORKSHEET_NAME = "Data_Hasil_Clustering"

FEATURES = [
    "Revenue_Billion_USD",
    "Revenue_Growth_Pct",
    "ARPU_USD",
    "Buyers_Million",
    "Penetration_Pct",
]

STRATEGY_TEMPLATES = {
    0: (
        "Segmen 1: Pilar Utama Pendapatan (Core Market Leaders)",
        "Retensi pelanggan loyal, kampanye cross-category, dan program keanggotaan eksklusif (premium loyalty).",
        "Kurangi perang harga langsung; alihkan ke benefit gratis ongkir tanpa batas minimum dan poin reward berlipat.",
        "Prioritas alokasi gudang utama terdekat (same-day delivery), integrasi logistik dingin (jika ada pangan), dan QC ketat.",
    ),
    1: (
        "Segmen 2: Kategori Berkembang Stabil (Steady Emerging)",
        "Edukasi produk berbasis konten (panduan DIY, komunitas hobi, virtual try-on) serta penargetan suburban & kota Tier-2.",
        "Bundel starter-kit & proyek musiman untuk menaikkan nilai pesanan rata-rata, plus cicilan fleksibel.",
        "Perluas kapasitas cross-dock regional untuk barang besar/rapuh dan sederhanakan alur pengembalian produk.",
    ),
    2: (
        "Segmen 3: Niche Daya Beli Tinggi & Tumbuh Cepat (High-ARPU Fast Growth)",
        "Targeted ads berbasis komunitas hobi/profesional, brand trust building, dan penawaran personalisasi nilai tinggi.",
        "Pertahankan harga premium; tawarkan fasilitas cicilan bunga 0% (PayLater) dan jaminan kepuasan/garansi panjang.",
        "Pengemasan ekstra aman (heavy-duty/bubble wrap tebal), wajib asuransi pengiriman, dan layanan kurir tepercaya.",
    ),
    3: (
        "Segmen 4: Pasar Massal Penetrasi Tinggi (High Penetration, Low ARPU)",
        "Akuisisi masif via social commerce (TikTok Shop, Shopee Live), afiliasi influencer mikro, dan diskon volume.",
        "Strategi harga psikologis (flash sale harian), voucher diskon dengan batas minimum belanja untuk mendongkrak ARPU.",
        "Sistem otomatisasi penyortiran cepat untuk paket-paket kecil bervolume tinggi, serta optimasi biaya pengiriman massal.",
    ),
}


def maybe_sync_raw_from_drive() -> None:
    """Jika RAW_DRIVE_FILE_ID diset, unduh versi terbaru file raw dari Google Drive."""
    file_id = os.environ.get("RAW_DRIVE_FILE_ID", "").strip()
    if not file_id:
        return
    url = f"https://drive.google.com/uc?export=download&id={file_id}"
    req = urllib.request.Request(url, headers={"User-Agent": "Project-STI-Kelompok0-Pipeline/1.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        content = resp.read()
    if content and b"Kategori_Produk" in content:
        RAW_CSV_PATH.parent.mkdir(parents=True, exist_ok=True)
        RAW_CSV_PATH.write_bytes(content)
        print(f"[INFO] Data raw terbaru berhasil disinkronkan dari Google Drive ({len(content)} bytes).")


def assign_canonical_clusters(df: pd.DataFrame, raw_labels: np.ndarray) -> np.ndarray:
    """
    Memetakan label acak K-Means ke ID klaster kanonik (0..3) berdasarkan profil fitur:
    - Cluster 0 (Core Market Leaders): Revenue rata-rata tertinggi
    - Cluster 2 (High-ARPU Fast Growth): ARPU tertinggi dari klaster tersisa
    - Cluster 3 (High Penetration, Low ARPU): Penetration tertinggi dari 2 klaster tersisa
    - Cluster 1 (Steady Emerging): Klaster tersisa
    """
    temp = df[FEATURES].copy()
    temp["raw_label"] = raw_labels
    means = temp.groupby("raw_label")[FEATURES].mean()

    remaining = set(means.index.tolist())
    mapping: dict[int, int] = {}

    c0 = int(means.loc[list(remaining), "Revenue_Billion_USD"].idxmax())
    mapping[c0] = 0
    remaining.remove(c0)

    c2 = int(means.loc[list(remaining), "ARPU_USD"].idxmax())
    mapping[c2] = 2
    remaining.remove(c2)

    c3 = int(means.loc[list(remaining), "Penetration_Pct"].idxmax())
    mapping[c3] = 3
    remaining.remove(c3)

    c1 = remaining.pop()
    mapping[c1] = 1

    return np.array([mapping[int(lbl)] for lbl in raw_labels], dtype=int)


def run_pipeline() -> pd.DataFrame:
    maybe_sync_raw_from_drive()

    if not RAW_CSV_PATH.exists():
        raise FileNotFoundError(f"File raw tidak ditemukan: {RAW_CSV_PATH}")

    df = pd.read_csv(RAW_CSV_PATH)
    missing = [col for col in FEATURES if col not in df.columns]
    if missing:
        raise ValueError(f"Kolom fitur wajib tidak ditemukan pada data raw: {missing}")

    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(df[FEATURES])

    kmeans = KMeans(n_clusters=4, random_state=42, n_init=20)
    raw_labels = kmeans.fit_predict(X_scaled)
    canonical_labels = assign_canonical_clusters(df, raw_labels)

    pca = PCA(n_components=2, random_state=42)
    pca_coords = pca.fit_transform(X_scaled)

    sil = silhouette_score(X_scaled, canonical_labels)
    print(
        f"[INFO] Clustering selesai: {len(df)} baris | Silhouette={sil:.4f} | "
        f"PCA Variance={pca.explained_variance_ratio_[0]:.2%} + {pca.explained_variance_ratio_[1]:.2%}"
    )

    df["Cluster"] = canonical_labels
    df["Segmen_Pasar"] = df["Cluster"].map(lambda c: STRATEGY_TEMPLATES[int(c)][0])
    df["PCA_1"] = np.round(pca_coords[:, 0], 4)
    df["PCA_2"] = np.round(pca_coords[:, 1], 4)
    df["Fokus_Pemasaran"] = df["Cluster"].map(lambda c: STRATEGY_TEMPLATES[int(c)][1])
    df["Strategi_Harga_Promosi"] = df["Cluster"].map(lambda c: STRATEGY_TEMPLATES[int(c)][2])
    df["Strategi_Operasional_Logistik"] = df["Cluster"].map(lambda c: STRATEGY_TEMPLATES[int(c)][3])

    PROCESSED_CSV_PATH.parent.mkdir(parents=True, exist_ok=True)
    df.to_csv(PROCESSED_CSV_PATH, index=False)
    df.to_excel(PROCESSED_XLSX_PATH, sheet_name=DEFAULT_WORKSHEET_NAME, index=False)
    print(f"[INFO] Tersimpan ke {PROCESSED_CSV_PATH} dan {PROCESSED_XLSX_PATH}")

    return df


def push_to_google_sheets(df: pd.DataFrame) -> None:
    """Memperbarui Google Sheets Hasil Cluster jika GOOGLE_SERVICE_ACCOUNT_JSON diset."""
    sa_json = os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON", "").strip()
    if not sa_json:
        print("[SKIP] GOOGLE_SERVICE_ACCOUNT_JSON tidak diset; sinkronisasi Google Sheets dilewati.")
        return

    import gspread
    from google.oauth2.service_account import Credentials

    creds_info = json.loads(sa_json)
    scopes = [
        "https://www.googleapis.com/auth/spreadsheets",
        "https://www.googleapis.com/auth/drive",
    ]
    creds = Credentials.from_service_account_info(creds_info, scopes=scopes)
    gc = gspread.authorize(creds)

    sheet_id = os.environ.get("GOOGLE_SHEET_ID", DEFAULT_SHEET_ID).strip()
    worksheet_name = os.environ.get("GOOGLE_WORKSHEET_NAME", DEFAULT_WORKSHEET_NAME).strip()

    sh = gc.open_by_key(sheet_id)
    try:
        ws = sh.worksheet(worksheet_name)
    except gspread.WorksheetNotFound:
        ws = sh.sheet1

    payload = [df.columns.tolist()] + df.fillna("").astype(str).values.tolist()
    ws.clear()
    ws.update(values=payload, range_name="A1", value_input_option="USER_ENTERED")
    print(f"[INFO] Google Sheets ({sheet_id} / {worksheet_name}) berhasil diperbarui ({len(df)} baris).")


if __name__ == "__main__":
    result_df = run_pipeline()
    push_to_google_sheets(result_df)
