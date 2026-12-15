import React from 'react';
import { CATEGORIES, CLUSTERS, YEARS } from '../data/ecommerceData';
import type { ClusterId, DashboardFilters, PageId } from '../types';

interface HeaderProps {
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
  filters: DashboardFilters;
  onChangeFilter: (key: keyof DashboardFilters, value: string) => void;
  onResetFilters: () => void;
  filteredCount: number;
  totalCount: number;
  onOpenAI: () => void;
  dataSource: 'live' | 'local';
  syncing: boolean;
  lastSyncedAt: string | null;
  onSyncSheet: () => void;
}

const TABS: { id: PageId; label: string }[] = [
  { id: 1, label: '1. Ringkasan Pasar' },
  { id: 2, label: '2. Klaster & PCA' },
  { id: 3, label: '3. Rencana Aksi Strategis' },
];

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onSelectPage,
  filters,
  onChangeFilter,
  onResetFilters,
  filteredCount,
  totalCount,
  onOpenAI,
  dataSource,
  syncing,
  lastSyncedAt,
  onSyncSheet,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-surface-card border-b border-outline-variant shadow-sm">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-4 flex flex-col gap-3.5">
        {/* Top Row: Title + 3-Tab Navigation + AI Studio Button */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-md bg-deep-olive text-on-deep-olive flex items-center justify-center shrink-0 mt-0.5">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                analytics
              </span>
            </div>
            <div>
              <h1 className="font-headline text-headline-lg text-on-surface tracking-tight text-balance">
                Dasbor Klasterisasi E-Commerce Strategis (2020–2024)
              </h1>
              <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                Klasterisasi K-Means &amp; Segmentasi Pasar PCA • 13 Kategori Produk
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {/* 3-Tab Navigation Bar */}
            <nav
              role="tablist"
              aria-label="Halaman dasbor"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-surface-subtle border border-outline-variant"
            >
              {TABS.map((tab) => {
                const isActive = activePage === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    id={`tab-page-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-page-${tab.id}`}
                    tabIndex={isActive ? 0 : -1}
                    type="button"
                    onClick={() => onSelectPage(tab.id)}
                    className={`px-3.5 py-2 rounded font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                      isActive
                        ? 'bg-surface-card text-on-surface shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Quick Links: Colab & GitHub */}
            <a
              href="https://colab.research.google.com/github/cyrillaryd/PROJECT-STI-KELOMPOK-0/blob/main/notebooks/ecommerce_clustering_kmeans_pca.ipynb"
              target="_blank"
              rel="noopener noreferrer"
              title="Buka Notebook Analisis di Google Colab"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-surface-subtle text-on-surface border border-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-outline-variant/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant" aria-hidden="true">
                terminal
              </span>
              <span>Colab</span>
            </a>

            <a
              href="https://github.com/cyrillaryd/PROJECT-STI-KELOMPOK-0"
              target="_blank"
              rel="noopener noreferrer"
              title="Buka Repositori GitHub"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-surface-subtle text-on-surface border border-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-outline-variant/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant" aria-hidden="true">
                code
              </span>
              <span>GitHub</span>
            </a>

            {/* Gemini AI Analyst Trigger */}
            <button
              type="button"
              onClick={onOpenAI}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-deep-olive text-on-deep-olive font-label text-label-lg shadow-sm transition-opacity duration-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                auto_awesome
              </span>
              <span>Analis AI</span>
            </button>
          </div>
        </div>

        {/* Filter Bar: Tahun, Segmen Pasar, Kategori Produk + Reset Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-outline-variant">
          <div className="flex flex-wrap items-center gap-2 text-on-surface-variant">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              filter_alt
            </span>
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              Filter Global
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-surface-subtle border border-outline-variant font-mono text-mono-sm text-on-surface tabular-nums">
              {filteredCount} / {totalCount} obs
            </span>
            <button
              type="button"
              onClick={onSyncSheet}
              disabled={syncing}
              title={
                lastSyncedAt
                  ? `Terakhir sinkron dari GitHub: ${lastSyncedAt}`
                  : 'Sinkronkan data terbaru dari GitHub'
              }
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-[11px] transition-colors duration-state-change ${
                dataSource === 'live'
                  ? 'bg-deep-olive-tint text-deep-olive border-deep-olive/30 hover:bg-primary-container'
                  : 'bg-surface-subtle text-on-surface-variant border-outline-variant hover:text-on-surface'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  syncing
                    ? 'bg-warm-ochre animate-pulse'
                    : dataSource === 'live'
                      ? 'bg-deep-olive'
                      : 'bg-outline'
                }`}
              />
              <span>
                {syncing
                  ? 'Menyinkronkan...'
                  : dataSource === 'live'
                    ? `GitHub Live${lastSyncedAt ? ` • ${lastSyncedAt}` : ''}`
                    : 'Snapshot Lokal'}
              </span>
              <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                sync
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Year Filter */}
            <label className="inline-flex items-center gap-2">
              <span className="font-label text-label-sm text-on-surface-variant">Tahun</span>
              <select
                value={filters.year}
                onChange={(e) => onChangeFilter('year', e.target.value)}
                className="rounded bg-surface-card text-on-surface border border-outline-variant px-3 py-1.5 pr-8 font-body text-body-sm transition-colors duration-state-change focus:border-primary focus:ring-1 focus:ring-primary/30"
              >
                <option value="all">Semua Tahun (2020–2024)</option>
                {YEARS.map((yr) => (
                  <option key={yr} value={String(yr)}>
                    {yr}
                  </option>
                ))}
              </select>
            </label>

            {/* Market Segment Filter */}
            <label className="inline-flex items-center gap-2">
              <span className="font-label text-label-sm text-on-surface-variant">Segmen</span>
              <select
                value={filters.segment}
                onChange={(e) => onChangeFilter('segment', e.target.value)}
                className="rounded bg-surface-card text-on-surface border border-outline-variant px-3 py-1.5 pr-8 font-body text-body-sm transition-colors duration-state-change focus:border-primary focus:ring-1 focus:ring-primary/30"
              >
                <option value="all">Semua Segmen Pasar</option>
                {([0, 1, 2, 3] as ClusterId[]).map((cid) => (
                  <option key={cid} value={String(cid)}>
                    {CLUSTERS[cid].name}
                  </option>
                ))}
              </select>
            </label>

            {/* Product Category Filter */}
            <label className="inline-flex items-center gap-2">
              <span className="font-label text-label-sm text-on-surface-variant">Kategori</span>
              <select
                value={filters.category}
                onChange={(e) => onChangeFilter('category', e.target.value)}
                className="rounded bg-surface-card text-on-surface border border-outline-variant px-3 py-1.5 pr-8 font-body text-body-sm transition-colors duration-state-change focus:border-primary focus:ring-1 focus:ring-primary/30"
              >
                <option value="all">Semua 13 Kategori</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.name} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </label>

            {/* Reset Filters Button */}
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded bg-surface-subtle text-on-surface border border-outline-variant font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-outline-variant/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant" aria-hidden="true">
                restart_alt
              </span>
              <span>Reset Filter</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
