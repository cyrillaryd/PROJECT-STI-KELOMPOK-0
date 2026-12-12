# 02 — Work Breakdown Structure (WBS) & Timeline

**Miro Project Management Board:** https://miro.com/app/board/uXjVEGf667k=/?share_link_id=306611521155

## Struktur WBS (Berbasis CRISP-DM + Agile Delivery)

```mermaid
flowchart TD
    P["Project STI — Kelompok 0"] --> W1["1. Initiation & Planning"]
    P --> W2["2. Data Engineering & EDA"]
    P --> W3["3. Modeling K-Means & PCA"]
    P --> W4["4. Dashboard & AI Studio Build"]
    P --> W5["5. Deployment & Handover"]

    W1 --> W1a["Project Charter & Scope"]
    W1 --> W1b["Miro Board & RACI Setup"]
    W2 --> W2a["Akuisisi Data Raw 2020-2024"]
    W2 --> W2b["Data Cleaning & StandardScaler"]
    W3 --> W3a["Evaluasi Elbow & Silhouette"]
    W3 --> W3b["K-Means k=4 & PCA 2D (Colab)"]
    W3 --> W3c["Ekspor Google Sheets & XLSX"]
    W4 --> W4a["Desain UI/UX Stitch (ID)"]
    W4 --> W4b["React + Vite + TypeScript App"]
    W4 --> W4c["Integrasi Gemini AI Analyst"]
    W5 --> W5a["Deployment Vercel Live"]
    W5 --> W5b["Konsolidasi Repositori GitHub"]
```

## Jadwal & Milestone Pelaksanaan

| Fase | Deliverables Utama | Status | Bukti / Artefak |
| :--- | :--- | :--- | :--- |
| **Fase 1: Business Understanding** | Project Charter, Miro Board, Pembagian Peran | Selesai | Miro Board & `01-project-charter.md` |
| **Fase 2: Data Understanding & Prep** | Dataset Raw 65 observasi (13 kategori × 5 tahun) | Selesai | `data/raw/ecommerce_raw_2020_2024.csv` |
| **Fase 3: Modeling & Evaluation** | K-Means (`k=4`), PCA 2D, Profil 4 Segmen | Selesai | Google Colab & `data/processed/` |
| **Fase 4: Dashboard & AI Integration** | 3-Tab Dashboard + Analis AI Gemini 2.5 Flash | Selesai | `dashboard/` (`tsc` & `vite build` lulus) |
| **Fase 5: Deployment & Documentation** | Live URL Vercel & Repositori GitHub Lengkap | Selesai | https://project-sti-kelompok0.vercel.app/ |
