import React, { useMemo } from 'react';
import { CATEGORIES, CLUSTERS } from '../data/ecommerceData';
import type { ClusterId, Observation } from '../types';

interface ClusterPCAProps {
  data: Observation[];
  donutSelectedCluster: ClusterId | null;
  onSelectDonutCluster: (cid: ClusterId | null) => void;
  onShowTooltip: (e: React.MouseEvent, content: React.ReactNode) => void;
  onHideTooltip: () => void;
}

export const ClusterPCA: React.FC<ClusterPCAProps> = ({
  data,
  donutSelectedCluster,
  onSelectDonutCluster,
  onShowTooltip,
  onHideTooltip,
}) => {
  // 1. PCA Scatter Geometry (dynamic bounds to accommodate live Google Sheets updates)
  const pcaW = 620;
  const pcaH = 340;
  const pcaPad = { top: 20, right: 24, bottom: 44, left: 52 };
  const pcaPlotW = pcaW - pcaPad.left - pcaPad.right;
  const pcaPlotH = pcaH - pcaPad.top - pcaPad.bottom;

  const { xMin, xMax, yMin, yMax, xTicks, yTicks } = useMemo(() => {
    const xs = data.map((d) => d.pca1);
    const ys = data.map((d) => d.pca2);
    const minX = xs.length ? Math.floor(Math.min(-2, ...xs)) - 0.5 : -2.4;
    const maxX = xs.length ? Math.ceil(Math.max(3, ...xs)) + 0.5 : 3.4;
    const minY = ys.length ? Math.floor(Math.min(-2, ...ys)) - 0.5 : -2.6;
    const maxY = ys.length ? Math.ceil(Math.max(2, ...ys)) + 0.5 : 2.4;

    const makeTicks = (lo: number, hi: number) => {
      const start = Math.ceil(lo);
      const end = Math.floor(hi);
      const step = end - start > 8 ? 2 : 1;
      const arr: number[] = [];
      for (let v = start; v <= end; v += step) arr.push(v);
      return arr;
    };

    return {
      xMin: minX,
      xMax: maxX,
      yMin: minY,
      yMax: maxY,
      xTicks: makeTicks(minX, maxX),
      yTicks: makeTicks(minY, maxY),
    };
  }, [data]);

  const xScale = (v: number) => pcaPad.left + ((v - xMin) / (xMax - xMin)) * pcaPlotW;
  const yScale = (v: number) => pcaPad.top + pcaPlotH - ((v - yMin) / (yMax - yMin)) * pcaPlotH;

  // 2. Donut Chart Data
  const donutSlices = useMemo(() => {
    const order: ClusterId[] = [3, 1, 0, 2];
    const total = Math.max(1, data.length);
    const r = 74;
    const circ = 2 * Math.PI * r;
    let offset = 0;

    return order.map((cid) => {
      const count = data.filter((d) => d.cluster === cid).length;
      const pct = (count / total) * 100;
      const dash = (pct / 100) * circ;
      const currentOffset = offset;
      offset += dash;
      return {
        cluster: CLUSTERS[cid],
        count,
        pct,
        dash,
        circ,
        offset: currentOffset,
      };
    });
  }, [data]);

  // 3. Dual-Metric Chart Data
  const dualData = useMemo(() => {
    const clusterIds: ClusterId[] = [0, 1, 2, 3];
    const stats = clusterIds.map((cid) => {
      const rows = data.filter((d) => d.cluster === cid);
      const rev = rows.reduce((s, d) => s + d.revenue, 0);
      const growth = rows.length ? rows.reduce((s, d) => s + d.growth, 0) / rows.length : 0;
      return { cluster: CLUSTERS[cid], rev, growth, count: rows.length };
    });
    const maxRev = Math.max(10, Math.ceil(Math.max(...stats.map((s) => s.rev)) / 10) * 10);
    const rawMaxGr = Math.max(30, ...stats.map((s) => s.growth));
    const maxGrowth = Math.ceil(rawMaxGr / 10) * 10;
    return { stats, maxRev, maxGrowth };
  }, [data]);

  const dualW = 540;
  const dualH = 290;
  const dualPad = { top: 28, right: 48, bottom: 44, left: 52 };
  const dualPlotW = dualW - dualPad.left - dualPad.right;
  const dualPlotH = dualH - dualPad.top - dualPad.bottom;
  const dualSlot = dualPlotW / 4;
  const dualBarW = 54;

  const linePoints = dualData.stats.map((s, idx) => {
    const cx = dualPad.left + dualSlot * idx + dualSlot / 2;
    const bh = (s.rev / dualData.maxRev) * dualPlotH;
    const by = dualPad.top + dualPlotH - bh;
    const gy = dualPad.top + dualPlotH - (s.growth / dualData.maxGrowth) * dualPlotH;
    return { cx, by, bh, gy, s };
  });

  const linePathD = linePoints
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.cx} ${p.gy}`)
    .join(' ');

  // 4. Composition 100% Stacked Data
  const compositionRows = useMemo(() => {
    const clusterIds: ClusterId[] = [0, 1, 2, 3];
    return clusterIds.map((cid) => {
      const cl = CLUSTERS[cid];
      const cRows = data.filter((d) => d.cluster === cid);
      const total = cRows.length;
      const catCounts: Record<string, number> = {};
      cRows.forEach((r) => {
        catCounts[r.category] = (catCounts[r.category] || 0) + 1;
      });
      const entries = Object.entries(catCounts).sort((a, b) => b[1] - a[1]);
      return { cid, cl, total, entries };
    });
  }, [data]);

  const toggleSlice = (cid: ClusterId) => {
    onSelectDonutCluster(donutSelectedCluster === cid ? null : cid);
  };

  return (
    <section
      role="tabpanel"
      id="panel-page-2"
      aria-labelledby="tab-page-2"
      tabIndex={0}
      className="page-panel-active flex flex-col gap-7"
    >
      {/* 1. Top Row: 60% Scatter Plot / 40% Donut Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left (7/12): Plot Sebaran Klaster PCA 2D */}
        <article className="lg:col-span-7 bg-surface-card text-on-surface-card border border-outline-variant rounded-card p-6 shadow-sm flex flex-col">
          <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">
                Plot Sebaran Klaster PCA 2D
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                Proyeksi Principal Component (PCA_1 vs. PCA_2) pada 65 observasi kategori-tahun
              </p>
            </div>
            <span className="font-mono text-mono-sm text-on-surface-variant px-2.5 py-1 rounded bg-surface-subtle border border-outline-variant shrink-0">
              k = 4 klaster
            </span>
          </header>

          <div className="relative w-full h-[350px]">
            <svg
              viewBox={`0 0 ${pcaW} ${pcaH}`}
              className="w-full h-full overflow-visible"
              role="img"
              aria-label="Plot Sebaran Klaster PCA 2D"
            >
              {/* Vertical Gridlines */}
              {xTicks.map((xv) => {
                const x = xScale(xv);
                return (
                  <g key={`x-${xv}`}>
                    <line
                      x1={x}
                      y1={pcaPad.top}
                      x2={x}
                      y2={pcaPad.top + pcaPlotH}
                      stroke={xv === 0 ? '#C9C1B4' : '#E4DDD0'}
                      strokeDasharray={xv === 0 ? '0' : '3 3'}
                    />
                    <text
                      x={x}
                      y={pcaPad.top + pcaPlotH + 18}
                      textAnchor="middle"
                      fill="#6E655F"
                      fontSize={11}
                      className="tabular-nums"
                    >
                      {xv}
                    </text>
                  </g>
                );
              })}

              {/* Horizontal Gridlines */}
              {yTicks.map((yv) => {
                const y = yScale(yv);
                return (
                  <g key={`y-${yv}`}>
                    <line
                      x1={pcaPad.left}
                      y1={y}
                      x2={pcaW - pcaPad.right}
                      y2={y}
                      stroke={yv === 0 ? '#C9C1B4' : '#E4DDD0'}
                      strokeDasharray={yv === 0 ? '0' : '3 3'}
                    />
                    <text
                      x={pcaPad.left - 10}
                      y={y + 4}
                      textAnchor="end"
                      fill="#6E655F"
                      fontSize={11}
                      className="tabular-nums"
                    >
                      {yv}
                    </text>
                  </g>
                );
              })}

              {/* Axis Titles */}
              <text
                x={pcaPad.left + pcaPlotW / 2}
                y={pcaH - 4}
                textAnchor="middle"
                fill="#2B2623"
                fontSize={12}
                fontWeight={600}
              >
                PCA_1 (Volume &amp; Jangkauan Pembeli)
              </text>
              <text
                x={14}
                y={pcaPad.top + pcaPlotH / 2}
                textAnchor="middle"
                fill="#2B2623"
                fontSize={12}
                fontWeight={600}
                transform={`rotate(-90 14 ${pcaPad.top + pcaPlotH / 2})`}
              >
                PCA_2 (Nilai Pasar &amp; Daya Beli)
              </text>

              {/* Data Points */}
              {data.map((d) => {
                const cx = xScale(d.pca1);
                const cy = yScale(d.pca2);
                const cl = CLUSTERS[d.cluster];
                const isDimmed =
                  donutSelectedCluster !== null && donutSelectedCluster !== d.cluster;
                const r = isDimmed ? 4.5 : 6.2;

                return (
                  <circle
                    key={`${d.category}-${d.year}`}
                    className="cursor-pointer transition-all duration-chart-hover"
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill={cl.color}
                    fillOpacity={isDimmed ? 0.2 : 0.88}
                    stroke="#FFFFFF"
                    strokeWidth={1.5}
                    onMouseMove={(e) =>
                      onShowTooltip(
                        e,
                        <div>
                          <div className="font-semibold text-surface-card mb-1">
                            {d.category} ({d.year})
                          </div>
                          <div className="text-label-sm text-outline mb-1.5">{cl.name}</div>
                          <div className="flex justify-between gap-4 tabular-nums">
                            <span className="text-outline">Pendapatan:</span>
                            <span>${d.revenue.toFixed(2)}B</span>
                          </div>
                          <div className="flex justify-between gap-4 tabular-nums">
                            <span className="text-outline">Pertumbuhan:</span>
                            <span>{d.growth.toFixed(2)}%</span>
                          </div>
                          <div className="flex justify-between gap-4 tabular-nums">
                            <span className="text-outline">ARPU:</span>
                            <span>${d.arpu.toFixed(2)}</span>
                          </div>
                        </div>
                      )
                    }
                    onMouseLeave={onHideTooltip}
                  />
                );
              })}
            </svg>
          </div>
        </article>

        {/* Right (5/12): Proporsi Segmen Pasar */}
        <article className="lg:col-span-5 bg-surface-card text-on-surface-card border border-outline-variant rounded-card p-6 shadow-sm flex flex-col justify-between">
          <header className="mb-4">
            <h2 className="font-headline text-headline-md text-on-surface">
              Proporsi Segmen Pasar
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
              Klik irisan mana saja untuk menyorot atau memfilter segmen di Halaman 2
            </p>
          </header>

          <div className="relative flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-center gap-6 my-auto py-2">
            <svg
              width={210}
              height={210}
              viewBox="0 0 210 210"
              className="shrink-0"
              role="img"
              aria-label="Diagram Donat Proporsi Segmen Pasar"
            >
              {donutSlices.map((s) => {
                const isSelected = donutSelectedCluster === s.cluster.id;
                const isDimmed = donutSelectedCluster !== null && !isSelected;
                return (
                  <circle
                    key={s.cluster.id}
                    className="cursor-pointer transition-opacity duration-chart-hover"
                    cx={105}
                    cy={105}
                    r={74}
                    fill="transparent"
                    stroke={s.cluster.color}
                    strokeWidth={isSelected ? 34 : 28}
                    strokeDasharray={`${s.dash} ${s.circ - s.dash}`}
                    strokeDashoffset={-s.offset}
                    opacity={isDimmed ? 0.3 : 1}
                    transform="rotate(-90 105 105)"
                    onClick={() => toggleSlice(s.cluster.id)}
                    onMouseMove={(e) =>
                      onShowTooltip(
                        e,
                        <div>
                          <div className="font-semibold text-surface-card mb-1">
                            {s.cluster.name}
                          </div>
                          <div className="flex justify-between gap-4 tabular-nums">
                            <span className="text-outline">Porsi:</span>
                            <span>{s.pct.toFixed(1)}%</span>
                          </div>
                          <div className="flex justify-between gap-4 tabular-nums">
                            <span className="text-outline">Observasi:</span>
                            <span>{s.count}</span>
                          </div>
                        </div>
                      )
                    }
                    onMouseLeave={onHideTooltip}
                  />
                );
              })}
              <text
                x={105}
                y={101}
                textAnchor="middle"
                fill="#2B2623"
                fontSize={24}
                fontWeight={700}
                className="tabular-nums"
              >
                {data.length}
              </text>
              <text
                x={105}
                y={121}
                textAnchor="middle"
                fill="#6E655F"
                fontSize={11}
                fontWeight={600}
              >
                Observasi
              </text>
            </svg>

            <div className="flex flex-col gap-2.5 w-full max-w-[230px]">
              {donutSlices.map((s) => {
                const isSelected = donutSelectedCluster === s.cluster.id;
                return (
                  <button
                    key={s.cluster.id}
                    type="button"
                    onClick={() => toggleSlice(s.cluster.id)}
                    className={`flex items-center justify-between gap-2 px-3 py-2 rounded border text-left transition-colors duration-state-change hover:bg-surface-subtle ${
                      isSelected
                        ? 'border-on-surface bg-surface-subtle'
                        : 'border-outline-variant bg-surface-card'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: s.cluster.color }}
                      />
                      <span className="font-label text-label-sm text-on-surface truncate">
                        {s.cluster.shortName}
                      </span>
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface tabular-nums shrink-0">
                      {s.pct.toFixed(1)}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-outline-variant flex items-center justify-between text-body-sm text-on-surface-variant">
            <span>
              {donutSelectedCluster !== null
                ? `Fokus: ${CLUSTERS[donutSelectedCluster].name}`
                : 'Menampilkan seluruh 4 segmen pasar'}
            </span>
            {donutSelectedCluster !== null && (
              <button
                type="button"
                onClick={() => onSelectDonutCluster(null)}
                className="font-label text-label-sm text-deep-olive hover:underline"
              >
                Hapus fokus irisan
              </button>
            )}
          </div>
        </article>
      </div>

      {/* 2. Bottom Row: 50% Pertumbuhan vs Pendapatan / 50% Komposisi Kategori */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Left (50%): Pertumbuhan (%) vs. Pendapatan ($B) per Klaster */}
        <article className="bg-surface-card text-on-surface-card border border-outline-variant rounded-card p-6 shadow-sm flex flex-col">
          <header className="flex items-start justify-between gap-3 mb-4">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">
                Pertumbuhan (%) vs. Pendapatan ($B) per Klaster
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                Perbandingan metrik ganda: Batang Total Pendapatan ($B) vs. Garis Rata-rata Pertumbuhan (%)
              </p>
            </div>
          </header>

          <div className="relative w-full h-[310px]">
            <svg
              viewBox={`0 0 ${dualW} ${dualH}`}
              className="w-full h-full overflow-visible"
              role="img"
              aria-label="Pertumbuhan vs Pendapatan per Klaster"
            >
              {[0, 1, 2, 3, 4].map((i) => {
                const y = dualPad.top + dualPlotH - (i / 4) * dualPlotH;
                const revVal = (dualData.maxRev / 4) * i;
                const grVal = (dualData.maxGrowth / 4) * i;
                return (
                  <g key={i}>
                    <line
                      x1={dualPad.left}
                      y1={y}
                      x2={dualW - dualPad.right}
                      y2={y}
                      stroke="#E4DDD0"
                      strokeDasharray={i === 0 ? '0' : '4 4'}
                    />
                    <text
                      x={dualPad.left - 8}
                      y={y + 4}
                      textAnchor="end"
                      fill="#6E655F"
                      fontSize={11}
                      className="tabular-nums"
                    >
                      ${revVal.toFixed(0)}B
                    </text>
                    <text
                      x={dualW - dualPad.right + 8}
                      y={y + 4}
                      textAnchor="start"
                      fill="#C06C52"
                      fontSize={11}
                      className="tabular-nums"
                    >
                      {grVal.toFixed(0)}%
                    </text>
                  </g>
                );
              })}

              {/* Revenue Bars */}
              {linePoints.map((p) => {
                const isDimmed =
                  donutSelectedCluster !== null && donutSelectedCluster !== p.s.cluster.id;
                return (
                  <g key={p.s.cluster.id}>
                    <rect
                      className="cursor-pointer transition-opacity duration-chart-hover"
                      x={p.cx - dualBarW / 2}
                      y={p.by}
                      width={dualBarW}
                      height={Math.max(2, p.bh)}
                      rx={6}
                      fill={p.s.cluster.color}
                      fillOpacity={isDimmed ? 0.25 : 0.88}
                      onMouseMove={(e) =>
                        onShowTooltip(
                          e,
                          <div>
                            <div className="font-semibold text-surface-card mb-1">
                              {p.s.cluster.name}
                            </div>
                            <div className="flex justify-between gap-4 tabular-nums">
                              <span className="text-outline">Total Pendapatan:</span>
                              <span>${p.s.rev.toFixed(2)}B</span>
                            </div>
                            <div className="flex justify-between gap-4 tabular-nums">
                              <span className="text-outline">Rata-rata Pertumbuhan:</span>
                              <span>{p.s.growth.toFixed(2)}%</span>
                            </div>
                            <div className="flex justify-between gap-4 tabular-nums">
                              <span className="text-outline">Observasi:</span>
                              <span>{p.s.count}</span>
                            </div>
                          </div>
                        )
                      }
                      onMouseLeave={onHideTooltip}
                    />
                    <text
                      x={p.cx}
                      y={dualPad.top + dualPlotH + 20}
                      textAnchor="middle"
                      fill="#2B2623"
                      fontSize={12}
                      fontWeight={600}
                    >
                      Klaster {p.s.cluster.id}
                    </text>
                    <text
                      x={p.cx}
                      y={dualPad.top + dualPlotH + 34}
                      textAnchor="middle"
                      fill="#6E655F"
                      fontSize={10}
                    >
                      {p.s.cluster.shortName}
                    </text>
                  </g>
                );
              })}

              {/* Avg Growth Line */}
              <path
                d={linePathD}
                fill="none"
                stroke="#2B2623"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {linePoints.map((p) => (
                <g key={`pt-${p.s.cluster.id}`}>
                  <circle
                    cx={p.cx}
                    cy={p.gy}
                    r={5}
                    fill="#FFFFFF"
                    stroke="#2B2623"
                    strokeWidth={2.5}
                  />
                  <text
                    x={p.cx}
                    y={p.gy - 10}
                    textAnchor="middle"
                    fill="#2B2623"
                    fontSize={11}
                    fontWeight={700}
                    className="tabular-nums"
                  >
                    {p.s.growth.toFixed(1)}%
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </article>

        {/* Right (50%): Komposisi Kategori Produk per Klaster */}
        <article className="bg-surface-card text-on-surface-card border border-outline-variant rounded-card p-6 shadow-sm flex flex-col">
          <header className="mb-4">
            <h2 className="font-headline text-headline-md text-on-surface">
              Komposisi Kategori Produk per Klaster
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
              Distribusi ternormalisasi 100% kategori produk pada Klaster 0–3
            </p>
          </header>

          <div className="relative w-full flex-1 flex flex-col justify-center">
            {compositionRows.map(({ cid, cl, total, entries }) => {
              const isDimmed = donutSelectedCluster !== null && donutSelectedCluster !== cid;
              return (
                <div
                  key={cid}
                  className={`mb-4 last:mb-0 transition-opacity duration-chart-hover ${
                    isDimmed ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-label text-label-sm text-on-surface flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: cl.color }}
                      />
                      Klaster {cid} ({cl.shortName})
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                      {total} obs
                    </span>
                  </div>
                  <div className="w-full h-8 rounded bg-surface-subtle border border-outline-variant overflow-hidden flex">
                    {total === 0 ? (
                      <div className="w-full h-full bg-surface-subtle flex items-center justify-center text-label-sm text-on-surface-variant">
                        Tidak ada data
                      </div>
                    ) : (
                      entries.map(([catName, cnt]) => {
                        const pct = (cnt / total) * 100;
                        const catObj = CATEGORIES.find((c) => c.name === catName);
                        return (
                          <div
                            key={catName}
                            className="h-full transition-opacity duration-chart-hover hover:opacity-85 cursor-pointer border-r border-surface-card last:border-r-0 flex items-center justify-center overflow-hidden"
                            style={{
                              width: `${pct.toFixed(2)}%`,
                              backgroundColor: catObj ? catObj.color : cl.color,
                            }}
                            onMouseMove={(e) =>
                              onShowTooltip(
                                e,
                                <div>
                                  <div className="font-semibold text-surface-card mb-1">
                                    {catName}
                                  </div>
                                  <div className="text-label-sm text-outline mb-1">{cl.name}</div>
                                  <div className="flex justify-between gap-4 tabular-nums">
                                    <span className="text-outline">Porsi Klaster:</span>
                                    <span>
                                      {pct.toFixed(1)}% ({cnt} obs)
                                    </span>
                                  </div>
                                </div>
                              )
                            }
                            onMouseLeave={onHideTooltip}
                          >
                            {pct >= 18 && (
                              <span className="text-[11px] font-semibold text-on-primary px-1 truncate">
                                {catName.split(' ')[0]} {pct.toFixed(0)}%
                              </span>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      </div>
    </section>
  );
};
