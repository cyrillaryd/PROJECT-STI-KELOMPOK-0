import type { VercelRequest, VercelResponse } from '@vercel/node';

const DEFAULT_SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/1mJquE4jiRNQF1cacqekqMwz58WEZefT9dequOwY8AvI/export?format=csv';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const csvUrl = process.env.GOOGLE_SHEET_CSV_URL || DEFAULT_SHEET_CSV_URL;

  try {
    const upstream = await fetch(csvUrl, {
      headers: {
        'User-Agent': 'Project-STI-Kelompok0-Dashboard/1.0',
      },
      redirect: 'follow',
    });

    if (!upstream.ok) {
      return res.status(502).json({
        error: `Gagal mengambil data Google Sheets (HTTP ${upstream.status})`,
      });
    }

    const csvText = await upstream.text();
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
    return res.status(200).send(csvText);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal terhubung ke Google Sheets.';
    return res.status(502).json({ error: message });
  }
}
