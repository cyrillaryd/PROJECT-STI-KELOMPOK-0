import type { VercelRequest, VercelResponse } from '@vercel/node';

const DEFAULT_GITHUB_CSV_URL =
  'https://raw.githubusercontent.com/cyrillaryd/PROJECT-STI-KELOMPOK-0/main/data/processed/hasil_clustering_strategic_ecommerce_2020_2024.csv';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const csvUrl = process.env.GITHUB_PROCESSED_CSV_URL || DEFAULT_GITHUB_CSV_URL;

  try {
    const upstream = await fetch(csvUrl, {
      headers: {
        'User-Agent': 'Project-STI-Kelompok0-Dashboard/1.0',
      },
      redirect: 'follow',
    });

    if (!upstream.ok) {
      return res.status(502).json({
        error: `Gagal mengambil data GitHub (HTTP ${upstream.status})`,
      });
    }

    const csvText = await upstream.text();
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
    return res.status(200).send(csvText);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal terhubung ke GitHub.';
    return res.status(502).json({ error: message });
  }
}
