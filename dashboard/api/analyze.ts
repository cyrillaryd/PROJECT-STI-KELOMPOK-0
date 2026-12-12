import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI } from '@google/genai';

interface AnalyzeBody {
  prompt?: string;
  context?: string;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed. Gunakan POST.' });
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error:
        'GEMINI_API_KEY belum dikonfigurasi pada Environment Variables Vercel. Tambahkan GEMINI_API_KEY di Project Settings -> Environment Variables.',
    });
  }

  const body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {}) as AnalyzeBody;
  const prompt = body.prompt?.trim();
  const context = body.context?.trim() || '';

  if (!prompt) {
    return res.status(400).json({ error: 'Pertanyaan (prompt) tidak boleh kosong.' });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `${context}\n\nPERTANYAAN PENGGUNA:\n${prompt}`,
      config: {
        systemInstruction:
          'Anda adalah Analis Strategis E-Commerce senior yang membantu eksekutif membaca Dasbor Klasterisasi E-Commerce (K-Means k=4 & PCA 2020–2024). Jawab dalam Bahasa Indonesia yang ringkas, terstruktur (gunakan poin bernomor/bullet), berbasis angka persis dari konteks data, dan berikan rekomendasi aksi yang konkret.',
        temperature: 0.4,
      },
    });

    return res.status(200).json({
      text: response.text || 'Maaf, tidak ada respons yang dihasilkan oleh model.',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal memanggil Gemini API.';
    return res.status(502).json({ error: message });
  }
}
