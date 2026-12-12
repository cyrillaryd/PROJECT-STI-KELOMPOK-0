# Dasbor Klasterisasi E-Commerce Strategis (2020–2024) — Versi Vercel & Google AI Studio

Aplikasi React + TypeScript + Vite yang siap dideploy ke **Vercel** (lengkap dengan Serverless Function `/api/analyze` yang aman) maupun diimpor ke **Google AI Studio**.

## Arsitektur Versi Vercel
- **Frontend SPA**: React 19 + TypeScript + Vite (`dist/`), dikonfigurasi melalui `vercel.json`.
- **Serverless Gemini API (`/api/analyze`)**: `api/analyze.ts` memanggil `gemini-2.5-flash` di sisi server menggunakan `process.env.GEMINI_API_KEY` sehingga API Key tidak pernah terekspos ke bundle browser produksi.
- **Fallback Lokal**: Saat dijalankan via `npm run dev` tanpa `vercel dev`, drawer **Analis AI** dapat menggunakan `.env.local` atau API key sementara yang dimasukkan lewat ikon kunci.

## Cara Deploy ke Vercel
1. Jalankan login & deploy lewat CLI:
   ```bash
   npx vercel login
   npx vercel --prod
   ```
2. Tambahkan Environment Variable di Vercel Dashboard (**Project Settings → Environment Variables**):
   - Key: `GEMINI_API_KEY`
   - Value: API key Gemini Anda dari `https://aistudio.google.com/apikey`
3. Redeploy agar fungsi `/api/analyze` langsung aktif.

## Menjalankan Secara Lokal
```bash
npm install
npm run dev          # Vite dev server di http://localhost:3000
npm run vercel:dev   # Menjalankan Vite + Serverless /api/analyze secara lokal
```
