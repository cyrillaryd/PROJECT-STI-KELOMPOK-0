import React, { useMemo } from 'react';
import { CLUSTERS, STRATEGY_PLAYBOOKS } from '../data/ecommerceData';
import type { ClusterId, Observation } from '../types';

interface StrategicActionPlanProps {
  allData: Observation[];
  activeSegment: ClusterId;
  onSelectSegment: (cid: ClusterId) => void;
  onAskAIAboutSegment: (cid: ClusterId) => void;
}

export const StrategicActionPlan: React.FC<StrategicActionPlanProps> = ({
  allData,
  activeSegment,
  onSelectSegment,
  onAskAIAboutSegment,
}) => {
  const segmentStats = useMemo(() => {
    return ([0, 1, 2, 3] as ClusterId[]).map((cid) => {
      const cl = CLUSTERS[cid];
      const rows = allData.filter((d) => d.cluster === cid);
      const n = Math.max(1, rows.length);
      const avgRev = rows.reduce((s, d) => s + d.revenue, 0) / n;
      const avgGrowth = rows.reduce((s, d) => s + d.growth, 0) / n;
      const avgArpu = rows.reduce((s, d) => s + d.arpu, 0) / n;
      const avgPen = rows.reduce((s, d) => s + d.penetration, 0) / n;
      return { cid, cl, avgRev, avgGrowth, avgArpu, avgPen };
    });
  }, [allData]);

  const playbook = STRATEGY_PLAYBOOKS[activeSegment];
  const activeCluster = CLUSTERS[activeSegment];
  const pillars = [playbook.marketing, playbook.pricing, playbook.operations];

  const dynamicCategories = useMemo(() => {
    const rows = allData.filter((d) => d.cluster === activeSegment);
    if (rows.length === 0) return playbook.categories;
    const byCategory = new Map<string, number[]>();
    rows.forEach((d) => {
      const yrs = byCategory.get(d.category) ?? [];
      yrs.push(d.year);
      byCategory.set(d.category, yrs);
    });
    return Array.from(byCategory.entries())
      .sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))
      .map(([cat, yrs]) => {
        const sorted = Array.from(new Set(yrs)).sort((a, b) => a - b);
        const ranges: string[] = [];
        let start = sorted[0];
        let end = sorted[0];
        for (let i = 1; i < sorted.length; i++) {
          if (sorted[i] === end + 1) {
            end = sorted[i];
          } else {
            ranges.push(start === end ? `${start}` : `${start}–${end}`);
            start = sorted[i];
            end = sorted[i];
          }
        }
        ranges.push(start === end ? `${start}` : `${start}–${end}`);
        return `${cat} (${ranges.join(', ')})`;
      });
  }, [allData, activeSegment, playbook.categories]);

  return (
    <section
      role="tabpanel"
      id="panel-page-3"
      aria-labelledby="tab-page-3"
      tabIndex={0}
      className="page-panel-active flex flex-col gap-7"
    >
      {/* 1. Top Interactive Segment Selector (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
        {segmentStats.map(({ cid, cl, avgRev, avgGrowth, avgArpu, avgPen }) => {
          const isActive = activeSegment === cid;
          return (
            <button
              key={cid}
              type="button"
              onClick={() => onSelectSegment(cid)}
              className={`text-left bg-surface-card text-on-surface-card rounded-card p-5 shadow-sm cursor-pointer transition-colors duration-state-change ease-state-change flex flex-col justify-between ${
                isActive
                  ? `border-2 ${cl.borderClass} bg-surface-card`
                  : 'border border-outline-variant hover:bg-surface-subtle'
              }`}
            >
              <header className="flex items-start justify-between gap-2 mb-3 w-full">
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 font-label text-label-sm ${cl.textClass} uppercase`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${cl.dotClass}`} />
                    Klaster {cid} • {cl.shortName}
                  </span>
                  <h3 className="font-title text-title-md text-on-surface mt-1">{cl.role}</h3>
                </div>
                {isActive && (
                  <span
                    className={`material-symbols-outlined text-[20px] ${cl.textClass}`}
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                )}
              </header>

              <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-outline-variant w-full">
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    Rata-rata Pendapatan
                  </span>
                  <span className="font-title text-title-md text-on-surface tabular-nums">
                    ${avgRev.toFixed(2)}B
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    Rata-rata Pertumbuhan
                  </span>
                  <span className="font-title text-title-md text-on-surface tabular-nums">
                    {avgGrowth.toFixed(2)}%
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    Rata-rata ARPU
                  </span>
                  <span className="font-title text-title-md text-on-surface tabular-nums">
                    ${avgArpu.toFixed(2)}
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    Penetrasi
                  </span>
                  <span className="font-title text-title-md text-on-surface tabular-nums">
                    {avgPen.toFixed(2)}%
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* 2. Middle 3-Column Strategy Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {pillars.map((pillar) => (
          <article
            key={pillar.title}
            className="bg-surface-card text-on-surface-card border border-outline-variant rounded-card p-6 shadow-sm flex flex-col justify-between"
          >
            <div>
              <header className="flex items-start justify-between gap-3 mb-4 pb-3 border-b border-outline-variant">
                <div>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                    {pillar.subtitle}
                  </p>
                </div>
                <span
                  className={`w-9 h-9 rounded-md ${activeCluster.tintClass} ${activeCluster.textClass} inline-flex items-center justify-center shrink-0`}
                >
                  <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                    {pillar.icon}
                  </span>
                </span>
              </header>
              <ul className="flex flex-col gap-3">
                {pillar.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span
                      className={`material-symbols-outlined text-[16px] ${activeCluster.textClass} mt-0.5 shrink-0`}
                      aria-hidden="true"
                    >
                      arrow_right_alt
                    </span>
                    <span className="font-body text-body-md text-on-surface text-pretty">
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <footer className="mt-5 pt-3 border-t border-outline-variant flex items-center justify-between">
              <span className={`font-label text-label-sm ${activeCluster.textClass}`}>
                {activeCluster.shortName}
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant">
                Panduan 2020–2024
              </span>
            </footer>
          </article>
        ))}
      </div>

      {/* 3. Bottom "Kategori Produk yang Termasuk" Strip */}
      <article className="bg-surface-card text-on-surface-card border border-outline-variant rounded-card p-6 shadow-sm">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-[20px] text-deep-olive" aria-hidden="true">
              category
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              Kategori Produk yang Termasuk
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-mono-sm text-on-surface-variant">
              {dynamicCategories.length} penugasan kategori di {activeCluster.shortName}
            </span>
            <button
              type="button"
              onClick={() => onAskAIAboutSegment(activeSegment)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-deep-olive-tint text-deep-olive border border-outline-variant font-label text-label-sm transition-colors duration-state-change hover:bg-primary-container"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                auto_awesome
              </span>
              <span>Bedah {activeCluster.shortName} dengan AI</span>
            </button>
          </div>
        </header>

        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          {dynamicCategories.map((cat) => (
            <span
              key={cat}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full ${activeCluster.tintClass} ${activeCluster.textClass} border border-outline-variant font-label text-label-lg`}
            >
              <span className={`w-2 h-2 rounded-full ${activeCluster.dotClass}`} />
              {cat}
            </span>
          ))}
        </div>

        <div className="p-4 rounded-md bg-surface-subtle border border-outline-variant flex items-start gap-3">
          <span
            className="material-symbols-outlined text-[18px] text-deep-olive mt-0.5 shrink-0"
            aria-hidden="true"
          >
            lightbulb
          </span>
          <p className="font-body text-body-md text-on-surface">{playbook.note}</p>
        </div>
      </article>
    </section>
  );
};
