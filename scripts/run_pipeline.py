"""End-to-end Statista e-commerce data cleaning, K-Means clustering, and PCA pipeline.

Reads the raw Statista Excel workbook from ``data/raw/``, cleans and reshapes
2020-2024 category metrics, runs StandardScaler + K-Means (k=4) + PCA (2D),
assigns deterministic business segment labels and strategic playbooks, and
exports both clean and processed datasets (CSV & XLSX).
"""

from __future__ import annotations

import csv
import glob
import os
from pathlib import Path
from typing import Dict, List, Optional, Sequence, Tuple

import numpy as np
import openpyxl
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import StandardScaler

TARGET_YEARS = [2020, 2021, 2022, 2023, 2024, 2025]
FEATURES = [
    "Revenue_Billion_USD",
    "Revenue_Growth_Pct",
    "ARPU_USD",
    "Buyers_Million",
    "Penetration_Pct",
]

SEGMENT_META: Dict[int, Dict[str, str]] = {
    0: {
        "Segmen_Pasar": "Segmen 1: Niche Daya Beli Tinggi",
        "Fokus_Pemasaran": (
            "Segmentasi tegas: DIY (komunitas hobi/tukang, konten renovasi) vs "
            "Tobacco (kepatuhan PP 28/2024: verifikasi usia 21+ ketat, tanpa iklan promosi publik)."
        ),
        "Strategi_Harga_Promosi": (
            "DIY: pertahankan harga premium dengan bundling proyek & cicilan 0% alat berat; "
            "Tobacco: patuhi PP 28/2024 (dilarang promo/diskon/PayLater)."
        ),
        "Strategi_Operasional_Logistik": (
            "DIY: pengemasan heavy-duty & asuransi pengiriman; "
            "Tobacco: alur verifikasi KTP/usia penerima (21+) saat serah terima."
        ),
    },
    1: {
        "Segmen_Pasar": "Segmen 2: Pasar Massal Penetrasi Tinggi",
        "Fokus_Pemasaran": (
            "Retensi & cross-sell massal via social commerce, live shopping, "
            "dan program refill/subscription untuk produk repeat-order."
        ),
        "Strategi_Harga_Promosi": (
            "Tingkatkan basket size (ARPU) lewat paket bundling hemat, "
            "minimum order value untuk gratis ongkir, dan poin loyalitas."
        ),
        "Strategi_Operasional_Logistik": (
            "Otomatisasi penyortiran paket kecil bervolume tinggi, lean inventory, "
            "dan optimasi ongkos kirim massal."
        ),
    },
    2: {
        "Segmen_Pasar": "Segmen 3: Pilar Utama Pendapatan",
        "Fokus_Pemasaran": (
            "Retensi pelanggan VIP, kampanye omnichannel & personalisasi "
            "(virtual try-on Fashion), serta langganan rutin (Food)."
        ),
        "Strategi_Harga_Promosi": (
            "Kurangi perang harga langsung; fokus pada benefit gratis ongkir prioritas, "
            "cashback VIP, dan paket langganan."
        ),
        "Strategi_Operasional_Logistik": (
            "Prioritas gudang utama (same-day/instant delivery), infrastruktur cold-chain "
            "untuk Food, dan manajemen reverse logistics Fashion."
        ),
    },
    3: {
        "Segmen_Pasar": "Segmen 4: Pasar Berkembang & Transisi",
        "Fokus_Pemasaran": (
            "Akuisisi via social commerce & live shopping, edukasi kategori, "
            "dan aktivasi musiman untuk menaikkan kelas kategori."
        ),
        "Strategi_Harga_Promosi": (
            "Flash sale terarah, voucher diskon bertingkat, dan bundling komplementer "
            "untuk mendorong repeat purchase."
        ),
        "Strategi_Operasional_Logistik": (
            "Sistem pasokan ramping (Lean Inventory/Just-in-Time) agar fleksibel "
            "mengikuti pergeseran permintaan kategori transisi."
        ),
    },
}

SKIP_LABELS = {"total", "most recent update:", "sources", "notes", ""}


def find_raw_source(raw_dir: Path) -> Path:
    """Locate the primary Statista raw file (.csv or .xlsx) in ``data/raw``."""
    candidates = sorted(
        glob.glob(str(raw_dir / "*.csv")) + glob.glob(str(raw_dir / "*.xlsx"))
    )
    if not candidates:
        raise FileNotFoundError(f"Tidak ditemukan file .csv atau .xlsx di {raw_dir}")
    for path in candidates:
        if "indonesia" in os.path.basename(path).lower():
            return Path(path)
    return Path(candidates[0])


def parse_statista_rows(
    rows: Sequence[Sequence[object]],
    header_prefix: str,
    years: List[int],
    optional: bool = False,
) -> Optional[Dict[Tuple[str, int], float]]:
    """Extract a category x year table from Statista rows."""
    start_idx = None
    for idx, row in enumerate(rows):
        first_cell = str(row[0] if row else "" or "").strip().lower()
        if first_cell.startswith(header_prefix.lower()):
            start_idx = idx
            break

    if start_idx is None:
        if optional:
            return None
        raise ValueError(f"Bagian '{header_prefix}' tidak ditemukan.")

    year_row = rows[start_idx + 1]
    year_col_map: Dict[int, int] = {}
    for col_idx, val in enumerate(year_row):
        if val is None or str(val).strip() == "":
            continue
        try:
            y = int(float(str(val).strip()))
            if y in years:
                year_col_map[y] = col_idx
        except ValueError:
            continue

    result: Dict[Tuple[str, int], float] = {}
    for row in rows[start_idx + 2 :]:
        label = str(row[0] if row else "" or "").strip()
        if label.lower() in SKIP_LABELS or label.lower() == "average":
            if label.lower().startswith("most recent update"):
                break
            continue
        if label.isupper() and len(label) > 4:
            break
        for y, col_idx in year_col_map.items():
            raw_val = row[col_idx] if col_idx < len(row) else None
            if raw_val is not None and str(raw_val).strip() != "":
                result[(label, y)] = float(raw_val)
    return result


def clean_statista_source(raw_path: Path, years: List[int] = TARGET_YEARS) -> pd.DataFrame:
    """Parse and clean Statista CSV or Excel into the standard 9-column DataFrame."""
    if raw_path.suffix.lower() == ".csv":
        with open(raw_path, "r", encoding="utf-8-sig", newline="") as f:
            all_rows = list(csv.reader(f))
        rev_rows = all_rows
        buy_rows = all_rows
    else:
        wb = openpyxl.load_workbook(raw_path, read_only=True, data_only=True)
        rev_rows = list(wb["Revenue"].iter_rows(values_only=True))
        buy_rows = list(wb["Buyers"].iter_rows(values_only=True))

    revenue = parse_statista_rows(rev_rows, "REVENUE in", years) or {}
    growth = parse_statista_rows(rev_rows, "REVENUE CHANGE", years) or {}
    arpu_map = parse_statista_rows(rev_rows, "AVERAGE REVENUE PER", years, optional=True)
    buyers = parse_statista_rows(buy_rows, "BUYERS in", years) or {}
    penetration = parse_statista_rows(buy_rows, "PENETRATION RATE", years) or {}

    categories = sorted({cat for (cat, _) in revenue.keys()})
    records = []
    for y in years:
        for cat in categories:
            rev = revenue.get((cat, y))
            gr = growth.get((cat, y))
            buy = buyers.get((cat, y))
            pen = penetration.get((cat, y))
            if None in (rev, gr, buy, pen) or buy == 0:
                continue
            arpu = (
                round(arpu_map[(cat, y)], 2)
                if arpu_map and (cat, y) in arpu_map
                else round((rev * 1000.0) / buy, 2)
            )
            records.append(
                {
                    "Kategori_Produk": cat,
                    "Tahun": y,
                    "Periode": f"Aktual ({years[0]}-{years[-1]})",
                    "Revenue_Billion_USD": round(rev, 2),
                    "Revenue_Growth_Pct": round(gr, 1),
                    "ARPU_USD": arpu,
                    "Buyers_Million": round(buy, 1),
                    "Penetration_Pct": round(pen, 1),
                }
            )

    df = pd.DataFrame(records)
    df = df.sort_values(["Tahun", "Revenue_Billion_USD"], ascending=[True, False]).reset_index(
        drop=True
    )
    df.insert(0, "ID_Observasi", range(1, len(df) + 1))
    return df


def map_canonical_clusters(df: pd.DataFrame, raw_clusters: np.ndarray) -> np.ndarray:
    """Map raw K-Means cluster IDs to canonical IDs (0..3) by centroid profile."""
    temp = df.copy()
    temp["_raw"] = raw_clusters
    summary = temp.groupby("_raw")[["ARPU_USD", "Penetration_Pct", "Revenue_Billion_USD"]].mean()

    remaining = set(summary.index.tolist())
    mapping: Dict[int, int] = {}

    # 0: Niche Daya Beli Tinggi (highest ARPU)
    c0 = int(summary.loc[list(remaining), "ARPU_USD"].idxmax())
    mapping[c0] = 0
    remaining.remove(c0)

    # 2: Pilar Utama Pendapatan (highest Revenue among remaining)
    c2 = int(summary.loc[list(remaining), "Revenue_Billion_USD"].idxmax())
    mapping[c2] = 2
    remaining.remove(c2)

    # 1: Pasar Massal Penetrasi Tinggi (highest Penetration among remaining)
    c1 = int(summary.loc[list(remaining), "Penetration_Pct"].idxmax())
    mapping[c1] = 1
    remaining.remove(c1)

    # 3: Pasar Berkembang & Transisi (remaining cluster)
    c3 = next(iter(remaining))
    mapping[c3] = 3

    return np.array([mapping[int(c)] for c in raw_clusters], dtype=int)


def run_clustering_and_pca(df: pd.DataFrame) -> pd.DataFrame:
    """Run StandardScaler, K-Means (k=4), PCA (2D), and attach strategic recommendations."""
    scaler = StandardScaler()
    x_scaled = scaler.fit_transform(df[FEATURES])

    kmeans = KMeans(n_clusters=4, random_state=42, n_init=20)
    raw_labels = kmeans.fit_predict(x_scaled)

    pca = PCA(n_components=2, random_state=42)
    coords = pca.fit_transform(x_scaled)

    out = df.copy()
    out["Cluster"] = map_canonical_clusters(out, raw_labels)
    out["Segmen_Pasar"] = out["Cluster"].map(lambda c: SEGMENT_META[c]["Segmen_Pasar"])
    out["PCA_1"] = np.round(coords[:, 0], 4)
    out["PCA_2"] = np.round(coords[:, 1], 4)
    out["Fokus_Pemasaran"] = out["Cluster"].map(lambda c: SEGMENT_META[c]["Fokus_Pemasaran"])
    out["Strategi_Harga_Promosi"] = out["Cluster"].map(
        lambda c: SEGMENT_META[c]["Strategi_Harga_Promosi"]
    )
    out["Strategi_Operasional_Logistik"] = out["Cluster"].map(
        lambda c: SEGMENT_META[c]["Strategi_Operasional_Logistik"]
    )

    sil = silhouette_score(x_scaled, out["Cluster"])
    print(f"Observasi: {len(out)} | Silhouette Score (k=4): {sil:.4f}")
    return out


def main() -> None:
    repo_root = Path(__file__).resolve().parent.parent
    raw_path = find_raw_source(repo_root / "data" / "raw")
    print(f"Memproses data raw: {raw_path.name}")

    df_clean = clean_statista_source(raw_path)
    clean_csv = repo_root / "data" / "clean" / "ecommerce_clean_2020_2024.csv"
    clean_csv.parent.mkdir(parents=True, exist_ok=True)
    df_clean.to_csv(clean_csv, index=False)
    print(f"Tersimpan clean CSV: {clean_csv} ({len(df_clean)} baris)")

    df_processed = run_clustering_and_pca(df_clean)
    processed_dir = repo_root / "data" / "processed"
    processed_dir.mkdir(parents=True, exist_ok=True)

    out_csv = processed_dir / "hasil_clustering_strategic_ecommerce_2020_2024.csv"
    out_xlsx = processed_dir / "hasil_clustering_strategic_ecommerce_2020_2024.xlsx"
    df_processed.to_csv(out_csv, index=False)
    df_processed.to_excel(out_xlsx, index=False, sheet_name="Data_Hasil_Clustering")
    print(f"Tersimpan processed CSV & XLSX di: {processed_dir}")


if __name__ == "__main__":
    main()
