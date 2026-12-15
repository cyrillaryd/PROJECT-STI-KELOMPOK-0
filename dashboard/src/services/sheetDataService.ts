import type { ClusterId, Observation } from '../types';

export const GITHUB_PROCESSED_CSV_URL =
  'https://raw.githubusercontent.com/cyrillaryd/PROJECT-STI-KELOMPOK-0/main/data/processed/hasil_clustering_strategic_ecommerce_2020_2024.csv';

/**
 * RFC-4180 CSV parser that handles quoted fields containing commas or escaped quotes.
 */
function parseCsvRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = '';
      i++;
    } else if (ch === '\n') {
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    if (row.some((cell) => cell.length > 0)) rows.push(row);
  }

  return rows;
}

function toNum(val: string | undefined, fallback = 0): number {
  if (!val) return fallback;
  const cleaned = val.replace(/[$,%\s]/g, '');
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : fallback;
}

function parseClusterId(val: string | undefined): ClusterId {
  const n = Math.round(toNum(val, 0));
  if (n === 0 || n === 1 || n === 2 || n === 3) return n;
  return 0;
}

export function parseSheetCsvToObservations(csvText: string): Observation[] {
  const rows = parseCsvRows(csvText);
  if (rows.length < 2) return [];

  const header = rows[0].map((h) => h.trim());
  const col = (name: string) => header.findIndex((h) => h.toLowerCase() === name.toLowerCase());

  const idxCat = col('Kategori_Produk');
  const idxYear = col('Tahun');
  const idxRev = col('Revenue_Billion_USD');
  const idxGrowth = col('Revenue_Growth_Pct');
  const idxArpu = col('ARPU_USD');
  const idxPen = col('Penetration_Pct');
  const idxCluster = col('Cluster');
  const idxPca1 = col('PCA_1');
  const idxPca2 = col('PCA_2');

  if (idxCat === -1 || idxYear === -1 || idxRev === -1 || idxCluster === -1) {
    return [];
  }

  const observations: Observation[] = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const category = r[idxCat];
    const year = Math.round(toNum(r[idxYear], 0));
    if (!category || !year) continue;

    observations.push({
      category,
      year,
      cluster: parseClusterId(r[idxCluster]),
      revenue: toNum(r[idxRev], 0),
      growth: toNum(r[idxGrowth], 0),
      arpu: toNum(r[idxArpu], 0),
      penetration: toNum(r[idxPen], 0),
      pca1: toNum(r[idxPca1], 0),
      pca2: toNum(r[idxPca2], 0),
    });
  }

  return observations;
}

export async function fetchLiveSheetData(): Promise<{
  observations: Observation[];
  source: 'sheets-api' | 'sheets-direct';
}> {
  // 1. Prefer Vercel serverless proxy (/api/sheet-data) to avoid CORS & enable edge caching
  try {
    const res = await fetch('/api/sheet-data', { cache: 'no-store' });
    const ct = res.headers.get('content-type') || '';
    if (res.ok && ct.includes('text/csv')) {
      const text = await res.text();
      const parsed = parseSheetCsvToObservations(text);
      if (parsed.length > 0) {
        return { observations: parsed, source: 'sheets-api' };
      }
    }
  } catch {
    // Fall through to direct Google Sheets CSV fetch (e.g. local vite dev)
  }

  // 2. Direct GitHub Raw CSV fallback
  const directRes = await fetch(GITHUB_PROCESSED_CSV_URL, { cache: 'no-store' });
  if (!directRes.ok) {
    throw new Error(`HTTP ${directRes.status}`);
  }
  const csvText = await directRes.text();
  const parsed = parseSheetCsvToObservations(csvText);
  if (parsed.length === 0) {
    throw new Error('Format CSV GitHub tidak valid atau kosong.');
  }
  return { observations: parsed, source: 'sheets-direct' };
}
