import React, { useMemo, useState } from 'react';
import { CATEGORIES, CLUSTERS, YEARS } from '../data/ecommerceData';
import type { ClusterId, Observation, SortDir, SortKey } from '../types';

interface MarketOverviewProps {
  data: Observation[];
  highlightedCategory: string | null;
  onToggleHighlightCategory: (cat: string) => void;
  onShowTooltip: (e: React.MouseEvent, content: React.ReactNode) => void;
  onHideTooltip: () => void;
}

export const MarketOverview: React.FC<MarketOverviewProps> = ({
  data,
  highlightedCategory,
  onToggleHighlightCategory,
  onShowTooltip,
  onHideTooltip,
}) => {
  const [sortKey, setSortKey] = useState<SortKey>('revenue');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  // KPI calculations
  const kpis = useMemo(() => {
    const count = data.length;
    const totalRev = data.reduce((s, d) => s + d.revenue, 0);
    const avgGrowth = count ? data.reduce((s, d) => s + d.growth, 0) / count : 0;
    const avgArpu = count ? data.reduce((s, d) => s + d.arpu, 0) / count : 0;
    const avgPen = count ? data.reduce((s, d) => s + d.penetration, 0) / count : 0;
    return { count, totalRev, avgGrowth, avgArpu, avgPen };
  }, [data]);

  // Active categories for legend
  const activeCategories = useMemo(
    () => CATEGORIES.filter((c) => data.some((d) => d.category === c.name)),
    [data]
  );

  // Stacked Revenue Trend calculations
  const trendData = useMemo(() => {
    const yearsInData = Array.from(new Set(data.map((d) => d.year))).sort((a, b) => a - b);
    const activeYears = yearsInData.length > 0 ? yearsInData : [...YEARS];
    const yearTotals = activeYears.map((yr) => {
      const rows = data.filter((d) => d.year === yr);
      const total = rows.reduce((s, d) => s + d.revenue, 0);
      return { year: yr, total, rows };
    });
    const maxTotal = Math.max(1, ...yearTotals.map((y) => y.total));
    const niceMax = Math.ceil(maxTotal / 5) * 5;
    return { yearTotals, niceMax };
  }, [data]);

  // Aggregated category table rows
  const tableRows = useMemo(() => {
    const grouped: Record<
      string,
      {
        category: string;
        rev: number;
        growthSum: number;
        arpuSum: number;
        count: number;
        clusterCounts: Record<number, number>;
      }
    > = {};

    data.forEach((d) => {
      if (!grouped[d.category]) {
        grouped[d.category] = {
          category: d.category,
          rev: 0,
          growthSum: 0,
          arpuSum: 0,
          count: 0,
          clusterCounts: {},
        };
      }
      grouped[d.category].rev += d.revenue;
      grouped[d.category].growthSum += d.growth;
      grouped[d.category].arpuSum += d.arpu;
      grouped[d.category].count += 1;
      grouped[d.category].clusterCounts[d.cluster] =
        (grouped[d.category].clusterCounts[d.cluster] || 0) + 1;
    });

    const rows = Object.values(grouped).map((g) => {
      const domCluster = Number(
        Object.entries(g.clusterCounts).sort((a, b) => b[1] - a[1])[0][0]
      ) as ClusterId;
      return {
        category: g.category,
        cluster: domCluster,
        revenue: g.rev,
        growth: g.growthSum / g.count,
        arpu: g.arpuSum / g.count,
      };
    });

    rows.sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1;
      if (sortKey === 'category') return a.category.localeCompare(b.category) * dir;
      return (a[sortKey] - b[sortKey]) * dir;
    });

    return rows;
  }, [data, sortKey, sortDir]);

  const maxRev = Math.max(0.01, ...tableRows.map((r) => r.revenue));

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortKey(key);
      setSortDir(key === 'category' ? 'asc' : 'desc');
    }
  };

  const renderSortIcon = (key: SortKey) => {
    if (sortKey !== key) return 'unfold_more';
    return sortDir === 'desc' ? 'arrow_downward' : 'arrow_upward';
  };

  // Chart geometry
  const W = 920;
  const H = 320;
  const pad = { top: 24, right: 24, bottom: 42, left: 56 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;
  const colSlot = plotW / YEARS.length;
  const barW = Math.min(84, colSlot * 0.56);

  return (
    <section
      role="tabpanel"
      id="panel-page-1"
      aria-labelledby="tab-page-1"
      tabIndex={0}
      className="page-panel-active flex flex-col gap-7"
    >
      {/* 1. Top KPI Summary Row (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
        {/* KPI 1: Total Pendapatan */}
        <article className="bg-surface-card text-on-surface-card border border-outline-variant rounded-card p-5 shadow-sm flex flex-col justify-between transition-colors duration-state-change hover:border-outline">
          <header className="flex items-center justify-between gap-3 mb-3">
            <span className="font-label text-label-lg text-on-surface-variant">
              Total Pendapatan
            </span>
            <span className="w-9 h-9 rounded-md bg-deep-olive-tint text-deep-olive inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                payments
              </span>
            </span>
          </header>
          <div>
            <p className="font-display text-display-lg text-on-surface tabular-nums">
              ${kpis.totalRev.toFixed(2)}B
            </p>
            <p className="font-body text-body-sm text-on-surface-variant mt-1 tabular-nums">
              {kpis.count} observasi (kumulatif 2020–2024)
            </p>
          </div>
        </article>

        {/* KPI 2: Rata-rata Pertumbuhan */}
        <article className="bg-surface-card text-on-surface-card border border-outline-variant rounded-card p-5 shadow-sm flex flex-col justify-between transition-colors duration-state-change hover:border-outline">
          <header className="flex items-center justify-between gap-3 mb-3">
            <span className="font-label text-label-lg text-on-surface-variant">
              Rata-rata Pertumbuhan
            </span>
            <span className="w-9 h-9 rounded-md bg-warm-sage-tint text-on-warm-sage inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                trending_up
              </span>
            </span>
          </header>
          <div>
            <p className="font-display text-display-lg text-on-surface tabular-nums">
              {kpis.avgGrowth.toFixed(2)}%
            </p>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              Rata-rata pertumbuhan tahunan
            </p>
          </div>
        </article>

        {/* KPI 3: Rata-rata ARPU */}
        <article className="bg-surface-card text-on-surface-card border border-outline-variant rounded-card p-5 shadow-sm flex flex-col justify-between transition-colors duration-state-change hover:border-outline">
          <header className="flex items-center justify-between gap-3 mb-3">
            <span className="font-label text-label-lg text-on-surface-variant">
              Rata-rata ARPU
            </span>
            <span className="w-9 h-9 rounded-md bg-terracotta-tint text-on-terracotta inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                person_check
              </span>
            </span>
          </header>
          <div>
            <p className="font-display text-display-lg text-on-surface tabular-nums">
              ${kpis.avgArpu.toFixed(2)}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              Rata-rata ARPU antar kategori (tak berbobot)
            </p>
          </div>
        </article>

        {/* KPI 4: Rata-rata Penetrasi */}
        <article className="bg-surface-card text-on-surface-card border border-outline-variant rounded-card p-5 shadow-sm flex flex-col justify-between transition-colors duration-state-change hover:border-outline">
          <header className="flex items-center justify-between gap-3 mb-3">
            <span className="font-label text-label-lg text-on-surface-variant">
              Rata-rata Penetrasi
            </span>
            <span className="w-9 h-9 rounded-md bg-warm-ochre-tint text-on-warm-ochre inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                donut_large
              </span>
            </span>
          </header>
          <div>
            <p className="font-display text-display-lg text-on-surface tabular-nums">
              {kpis.avgPen.toFixed(2)}%
            </p>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              Jangkauan pasar potensial
            </p>
          </div>
        </article>
      </div>

      {/* 2. Middle Full-Width Chart: Tren Pendapatan per Kategori Produk (2020–2024) */}
      <article className="bg-surface-card text-on-surface-card border border-outline-variant rounded-card p-6 shadow-sm">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">
              Tren Pendapatan per Kategori Produk (2020–2024)
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
              Pendapatan tahunan kronologis ($B) bertumpuk per kategori • Arahkan kursor ke batang atau legenda untuk detail
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-surface-subtle border border-outline-variant font-label text-label-sm text-on-surface-variant">
              Urutan 2020 → 2024
            </span>
          </div>
        </header>

        {/* Interactive Legend */}
        <div className="flex flex-wrap items-center gap-2 mb-5">
          {activeCategories.map((cat) => {
            const isDimmed = highlightedCategory !== null && highlightedCategory !== cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => onToggleHighlightCategory(cat.name)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-outline-variant bg-surface-subtle text-label-sm font-label text-on-surface transition-opacity duration-state-change hover:border-outline ${
                  isDimmed ? 'opacity-40' : 'opacity-100'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: cat.color }}
                />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Chart SVG Container */}
        <div className="relative w-full overflow-x-auto">
          <div className="min-w-[680px] h-[340px] relative">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="w-full h-full overflow-visible"
              role="img"
              aria-label="Tren Pendapatan per Kategori Produk 2020 hingga 2024"
            >
              {/* Horizontal gridlines & Y-axis labels */}
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const val = (trendData.niceMax / 5) * i;
                const y = pad.top + plotH - (val / trendData.niceMax) * plotH;
                return (
                  <g key={i}>
                    <line
                      x1={pad.left}
                      y1={y}
                      x2={W - pad.right}
                      y2={y}
                      stroke="#E4DDD0"
                      strokeDasharray={i === 0 ? '0' : '4 4'}
                      strokeWidth={1}
                    />
                    <text
                      x={pad.left - 10}
                      y={y + 4}
                      textAnchor="end"
                      fill="#6E655F"
                      fontSize={11}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      className="tabular-nums"
                    >
                      ${val.toFixed(0)}B
                    </text>
                  </g>
                );
              })}

              {/* Stacked Columns sorted chronologically 2020 -> 2024 */}
              {trendData.yearTotals.map((yt, idx) => {
                const cx = pad.left + colSlot * idx + colSlot / 2;
                const bx = cx - barW / 2;
                let currentY = pad.top + plotH;

                const orderedRows = CATEGORIES.map((c) =>
                  yt.rows.find((r) => r.category === c.name)
                ).filter((r): r is Observation => Boolean(r));

                const rects = orderedRows.map((row) => {
                  const catObj = CATEGORIES.find((c) => c.name === row.category);
                  const segH = (row.revenue / trendData.niceMax) * plotH;
                  const segY = currentY - segH;
                  currentY = segY;
                  const isDimmed =
                    highlightedCategory !== null && highlightedCategory !== row.category;

                  return (
                    <rect
                      key={`${yt.year}-${row.category}`}
                      className="cursor-pointer transition-opacity duration-chart-hover"
                      x={bx}
                      y={segY}
                      width={barW}
                      height={Math.max(1, segH)}
                      fill={catObj?.color ?? '#4A5D4E'}
                      opacity={isDimmed ? 0.25 : 0.94}
                      stroke="#FFFFFF"
                      strokeWidth={1}
                      onMouseMove={(e) =>
                        onShowTooltip(
                          e,
                          <div>
                            <div className="font-semibold text-surface-card mb-1">
                              {row.category} ({yt.year})
                            </div>
                            <div className="flex justify-between gap-4 tabular-nums">
                              <span className="text-outline">Pendapatan:</span>
                              <span>${row.revenue.toFixed(2)}B</span>
                            </div>
                            <div className="flex justify-between gap-4 tabular-nums">
                              <span className="text-outline">Pertumbuhan YoY:</span>
                              <span>{row.growth.toFixed(2)}%</span>
                            </div>
                            <div className="flex justify-between gap-4 tabular-nums">
                              <span className="text-outline">Klaster:</span>
                              <span>{CLUSTERS[row.cluster].shortName}</span>
                            </div>
                            <div className="mt-1 pt-1 border-t border-outline/30 flex justify-between gap-4 tabular-nums text-label-sm">
                              <span className="text-outline">Total {yt.year}:</span>
                              <span>${yt.total.toFixed(2)}B</span>
                            </div>
                          </div>
                        )
                      }
                      onMouseLeave={onHideTooltip}
                    />
                  );
                });

                return (
                  <g key={yt.year}>
                    {rects}
                    {yt.total > 0 && (
                      <text
                        x={cx}
                        y={currentY - 8}
                        textAnchor="middle"
                        fill="#2B2623"
                        fontSize={12}
                        fontWeight={600}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        className="tabular-nums"
                      >
                        ${yt.total.toFixed(2)}B
                      </text>
                    )}
                    <text
                      x={cx}
                      y={pad.top + plotH + 22}
                      textAnchor="middle"
                      fill="#2B2623"
                      fontSize={13}
                      fontWeight={600}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      className="tabular-nums"
                    >
                      {yt.year}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </article>

      {/* 3. Bottom Full-Width Table: Tabel Performa Kategori Produk */}
      <article className="bg-surface-card border border-outline-variant rounded-card overflow-hidden shadow-sm">
        <header className="px-6 py-5 border-b border-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">
              Tabel Performa Kategori Produk
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
              Seluruh 13 kategori produk e-commerce dengan skala pendapatan, peta panas pertumbuhan, dan rata-rata ARPU
            </p>
          </div>
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
            {tableRows.length} kategori
          </span>
        </header>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-subtle border-b border-outline-variant">
              <tr>
                <th
                  scope="col"
                  onClick={() => handleSort('category')}
                  className={`px-6 py-3.5 font-label text-label-sm uppercase cursor-pointer select-none hover:text-on-surface ${
                    sortKey === 'category' ? 'text-on-surface' : 'text-on-surface-variant'
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    Kategori Produk{' '}
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      {renderSortIcon('category')}
                    </span>
                  </span>
                </th>
                <th
                  scope="col"
                  className="px-6 py-3.5 font-label text-label-sm text-on-surface-variant uppercase"
                >
                  Klaster Dominan
                </th>
                <th
                  scope="col"
                  onClick={() => handleSort('revenue')}
                  className={`px-6 py-3.5 font-label text-label-sm uppercase cursor-pointer select-none hover:text-on-surface ${
                    sortKey === 'revenue' ? 'text-on-surface' : 'text-on-surface-variant'
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    Total Pendapatan ($B){' '}
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      {renderSortIcon('revenue')}
                    </span>
                  </span>
                </th>
                <th
                  scope="col"
                  onClick={() => handleSort('growth')}
                  className={`px-6 py-3.5 font-label text-label-sm uppercase text-right cursor-pointer select-none hover:text-on-surface ${
                    sortKey === 'growth' ? 'text-on-surface' : 'text-on-surface-variant'
                  }`}
                >
                  <span className="inline-flex items-center justify-end gap-1">
                    Rata-rata Pertumbuhan (%){' '}
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      {renderSortIcon('growth')}
                    </span>
                  </span>
                </th>
                <th
                  scope="col"
                  onClick={() => handleSort('arpu')}
                  className={`px-6 py-3.5 font-label text-label-sm uppercase text-right cursor-pointer select-none hover:text-on-surface ${
                    sortKey === 'arpu' ? 'text-on-surface' : 'text-on-surface-variant'
                  }`}
                >
                  <span className="inline-flex items-center justify-end gap-1">
                    Rata-rata ARPU ($){' '}
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      {renderSortIcon('arpu')}
                    </span>
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {tableRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-8 text-center text-body-md text-on-surface-variant"
                  >
                    Tidak ada kategori yang sesuai dengan filter saat ini.
                  </td>
                </tr>
              ) : (
                tableRows.map((r) => {
                  const cl = CLUSTERS[r.cluster];
                  const barPct = Math.max(4, (r.revenue / maxRev) * 100);
                  let heatClass = 'bg-terracotta-tint text-on-terracotta';
                  if (r.growth >= 22) heatClass = 'bg-deep-olive text-on-deep-olive';
                  else if (r.growth >= 19)
                    heatClass = 'bg-deep-olive-tint text-on-primary-container';
                  else if (r.growth >= 16) heatClass = 'bg-warm-ochre-tint text-on-warm-ochre';

                  return (
                    <tr
                      key={r.category}
                      className="transition-colors duration-state-change hover:bg-surface-subtle/70"
                    >
                      <td className="px-6 py-3.5">
                        <span className="font-title text-title-md text-on-surface">
                          {r.category}
                        </span>
                      </td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${cl.tintClass} ${cl.textClass} font-label text-label-sm`}
                        >
                          <span className={`w-2 h-2 rounded-full ${cl.dotClass}`} />
                          {cl.shortName}
                        </span>
                      </td>
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="font-body text-body-md text-on-surface tabular-nums w-20">
                            ${r.revenue.toFixed(2)}B
                          </span>
                          <div className="flex-1 h-2 rounded-full bg-surface-subtle overflow-hidden min-w-[100px] max-w-[200px]">
                            <div
                              className="h-full rounded-full transition-all duration-chart-hover"
                              style={{
                                width: `${barPct.toFixed(1)}%`,
                                backgroundColor: cl.color,
                              }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <span
                          className={`inline-block px-2.5 py-1 rounded font-label text-label-lg tabular-nums ${heatClass}`}
                        >
                          {r.growth.toFixed(2)}%
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <span className="font-body text-body-md text-on-surface tabular-nums">
                          ${r.arpu.toFixed(2)}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </article>
    </section>
  );
};
