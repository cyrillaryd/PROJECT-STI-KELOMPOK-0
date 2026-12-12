import { GoogleGenAI } from '@google/genai';
import { CLUSTERS, STRATEGY_PLAYBOOKS } from '../data/ecommerceData';
import type { ClusterId, DashboardFilters, Observation } from '../types';

const STORAGE_KEY = 'ecommerce_dashboard_gemini_api_key';

export function getSavedApiKey(): string {
  const envKey = process.env.GEMINI_API_KEY || process.env.API_KEY || '';
  if (envKey) return envKey;
  if (typeof window !== 'undefined') {
    return window.localStorage.getItem(STORAGE_KEY) || '';
  }
  return '';
}

export function saveApiKey(key: string): void {
  if (typeof window !== 'undefined') {
    if (key.trim()) {
      window.localStorage.setItem(STORAGE_KEY, key.trim());
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }
}

export function hasEnvApiKey(): boolean {
  return Boolean(process.env.GEMINI_API_KEY || process.env.API_KEY);
}

function buildDataContext(filtered: Observation[], filters: DashboardFilters): string {
  const count = filtered.length;
  const totalRev = filtered.reduce((s, d) => s + d.revenue, 0);
  const avgGrowth = count ? filtered.reduce((s, d) => s + d.growth, 0) / count : 0;
  const avgArpu = count ? filtered.reduce((s, d) => s + d.arpu, 0) / count : 0;
  const avgPen = count ? filtered.reduce((s, d) => s + d.penetration, 0) / count : 0;

  const clusterSummary = ([0, 1, 2, 3] as ClusterId[])
    .map((cid) => {
      const rows = filtered.filter((d) => d.cluster === cid);
      if (rows.length === 0) return null;
      const rev = rows.reduce((s, d) => s + d.revenue, 0);
      const gr = rows.reduce((s, d) => s + d.growth, 0) / rows.length;
      const arpu = rows.reduce((s, d) => s + d.arpu, 0) / rows.length;
      const pen = rows.reduce((s, d) => s + d.penetration, 0) / rows.length;
      const cats = Array.from(new Set(rows.map((r) => r.category))).join(', ');
      return `- ${CLUSTERS[cid].name} (Klaster ${cid}): ${rows.length} obs | Total Rev $${rev.toFixed(2)}B | Avg Growth ${gr.toFixed(2)}% | Avg ARPU $${arpu.toFixed(2)} | Avg Penetrasi ${pen.toFixed(2)}% | Kategori: ${cats} | Prioritas: ${STRATEGY_PLAYBOOKS[cid].note}`;
    })
    .filter(Boolean)
    .join('\n');

  const categoryTotals: Record<string, { rev: number; growth: number; arpu: number; n: number }> = {};
  filtered.forEach((d) => {
    if (!categoryTotals[d.category]) {
      categoryTotals[d.category] = { rev: 0, growth: 0, arpu: 0, n: 0 };
    }
    categoryTotals[d.category].rev += d.revenue;
    categoryTotals[d.category].growth += d.growth;
    categoryTotals[d.category].arpu += d.arpu;
    categoryTotals[d.category].n += 1;
  });

  const topCategories = Object.entries(categoryTotals)
    .sort((a, b) => b[1].rev - a[1].rev)
    .slice(0, 6)
    .map(
      ([name, v]) =>
        `- ${name}: Rev $${v.rev.toFixed(2)}B, Avg Growth ${(v.growth / v.n).toFixed(2)}%, Avg ARPU $${(v.arpu / v.n).toFixed(2)}`
    )
    .join('\n');

  return `KONTEKS DATA DASBOR SAAT INI:
Filter Aktif: Tahun=${filters.year === 'all' ? 'Semua (2020-2024)' : filters.year}, Segmen=${filters.segment === 'all' ? 'Semua' : CLUSTERS[Number(filters.segment) as ClusterId].name}, Kategori=${filters.category === 'all' ? 'Semua 13 Kategori' : filters.category}
Total Observasi: ${count} / 65
KPI Ringkasan:
- Total Pendapatan: $${totalRev.toFixed(2)}B
- Rata-rata Pertumbuhan: ${avgGrowth.toFixed(2)}%
- Rata-rata ARPU: $${avgArpu.toFixed(2)}
- Rata-rata Penetrasi: ${avgPen.toFixed(2)}%

Ringkasan Per Klaster:
${clusterSummary || '- Tidak ada data pada filter saat ini'}

Kategori Teratas (berdasarkan Pendapatan):
${topCategories || '- Tidak ada data'}`;
}

export async function askGeminiAnalyst(
  prompt: string,
  filtered: Observation[],
  filters: DashboardFilters,
  overrideApiKey?: string
): Promise<string> {
  const context = buildDataContext(filtered, filters);
  const clientApiKey = (overrideApiKey || getSavedApiKey()).trim();

  // 1. On Vercel (or vercel dev), call the secure serverless endpoint /api/analyze first
  if (!overrideApiKey?.trim()) {
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, context }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const payload = (await res.json()) as { text?: string; error?: string };
        if (res.ok && payload.text) {
          return payload.text;
        }
        // If Vercel API is reachable but missing server GEMINI_API_KEY and no client key is set
        if (!clientApiKey && payload.error) {
          throw new Error(payload.error);
        }
      }
    } catch (err) {
      // If we don't have a client-side fallback key and /api/analyze returned a clear error, surface it
      if (!clientApiKey && err instanceof Error && err.message.includes('GEMINI_API_KEY')) {
        throw err;
      }
      // Otherwise fall through to direct client SDK (e.g. local `npm run dev` without `vercel dev`)
    }
  }

  // 2. Local Vite dev fallback (uses user-supplied key or local .env.local key)
  if (!clientApiKey) {
    throw new Error(
      'API Key Gemini belum diatur. Di Vercel, tambahkan GEMINI_API_KEY pada Environment Variables. Untuk mode lokal, tempelkan API Key di kolom kunci di atas atau di .env.local.'
    );
  }

  const ai = new GoogleGenAI({ apiKey: clientApiKey });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `${context}\n\nPERTANYAAN PENGGUNA:\n${prompt}`,
    config: {
      systemInstruction:
        'Anda adalah Analis Strategis E-Commerce senior yang membantu eksekutif membaca Dasbor Klasterisasi E-Commerce (K-Means k=4 & PCA 2020–2024). Jawab dalam Bahasa Indonesia yang ringkas, terstruktur (gunakan poin bernomor/bullet), berbasis angka persis dari konteks data, dan berikan rekomendasi aksi yang konkret.',
      temperature: 0.4,
    },
  });

  return response.text || 'Maaf, tidak ada respons yang dihasilkan oleh model.';
}
