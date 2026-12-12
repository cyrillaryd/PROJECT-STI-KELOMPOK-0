import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AIAnalystDrawer } from './components/AIAnalystDrawer';
import { ClusterPCA } from './components/ClusterPCA';
import { Header } from './components/Header';
import { MarketOverview } from './components/MarketOverview';
import { StrategicActionPlan } from './components/StrategicActionPlan';
import { Tooltip } from './components/Tooltip';
import { CLUSTERS, DATA } from './data/ecommerceData';
import { fetchLiveSheetData } from './services/sheetDataService';
import type { ClusterId, DashboardFilters, Observation, PageId, TooltipState } from './types';

export function App() {
  const [activePage, setActivePage] = useState<PageId>(1);
  const [dataset, setDataset] = useState<Observation[]>(DATA);
  const [dataSource, setDataSource] = useState<'live' | 'local'>('local');
  const [syncing, setSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const [filters, setFilters] = useState<DashboardFilters>({
    year: 'all',
    segment: 'all',
    category: 'all',
  });
  const [highlightedCategory, setHighlightedCategory] = useState<string | null>(null);
  const [donutSelectedCluster, setDonutSelectedCluster] = useState<ClusterId | null>(null);
  const [activeStrategySegment, setActiveStrategySegment] = useState<ClusterId>(0);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInitialPrompt, setAiInitialPrompt] = useState<string | null>(null);

  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    x: 0,
    y: 0,
    content: null,
  });

  const syncFromGoogleSheets = useCallback(async () => {
    setSyncing(true);
    try {
      const { observations } = await fetchLiveSheetData();
      if (observations.length > 0) {
        setDataset(observations);
        setDataSource('live');
        setLastSyncedAt(
          new Date().toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
          })
        );
      }
    } catch {
      // Keep current dataset (graceful offline fallback)
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    void syncFromGoogleSheets();
  }, [syncFromGoogleSheets]);

  const filteredData = useMemo(() => {
    return dataset.filter((d) => {
      if (filters.year !== 'all' && d.year !== Number(filters.year)) return false;
      if (filters.segment !== 'all' && d.cluster !== Number(filters.segment)) return false;
      if (filters.category !== 'all' && d.category !== filters.category) return false;
      return true;
    });
  }, [dataset, filters]);

  const handleChangeFilter = useCallback((key: keyof DashboardFilters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    if (key === 'segment' && value !== 'all') {
      setActiveStrategySegment(Number(value) as ClusterId);
    }
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters({ year: 'all', segment: 'all', category: 'all' });
    setHighlightedCategory(null);
    setDonutSelectedCluster(null);
  }, []);

  const handleShowTooltip = useCallback((e: React.MouseEvent, content: React.ReactNode) => {
    setTooltip({
      visible: true,
      x: e.clientX,
      y: e.clientY,
      content,
    });
  }, []);

  const handleHideTooltip = useCallback(() => {
    setTooltip((prev) => (prev.visible ? { ...prev, visible: false } : prev));
  }, []);

  const handleSelectPage = useCallback((page: PageId) => {
    setActivePage(page);
    setTooltip((prev) => ({ ...prev, visible: false }));
  }, []);

  const handleAskAIAboutSegment = useCallback((cid: ClusterId) => {
    const cl = CLUSTERS[cid];
    setAiInitialPrompt(
      `Bedah secara mendalam ${cl.name} (Klaster ${cid}): apa kekuatan utama, risiko terbesar, dan 3 langkah taktis 90 hari ke depan untuk kategori-kategori di dalamnya?`
    );
    setAiOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activePage={activePage}
        onSelectPage={handleSelectPage}
        filters={filters}
        onChangeFilter={handleChangeFilter}
        onResetFilters={handleResetFilters}
        filteredCount={filteredData.length}
        totalCount={dataset.length}
        onOpenAI={() => setAiOpen(true)}
        dataSource={dataSource}
        syncing={syncing}
        lastSyncedAt={lastSyncedAt}
        onSyncSheet={() => void syncFromGoogleSheets()}
      />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-6 lg:px-8 py-7">
        {activePage === 1 && (
          <MarketOverview
            data={filteredData}
            highlightedCategory={highlightedCategory}
            onToggleHighlightCategory={(cat) =>
              setHighlightedCategory((prev) => (prev === cat ? null : cat))
            }
            onShowTooltip={handleShowTooltip}
            onHideTooltip={handleHideTooltip}
          />
        )}

        {activePage === 2 && (
          <ClusterPCA
            data={filteredData}
            donutSelectedCluster={donutSelectedCluster}
            onSelectDonutCluster={setDonutSelectedCluster}
            onShowTooltip={handleShowTooltip}
            onHideTooltip={handleHideTooltip}
          />
        )}

        {activePage === 3 && (
          <StrategicActionPlan
            allData={dataset}
            activeSegment={activeStrategySegment}
            onSelectSegment={setActiveStrategySegment}
            onAskAIAboutSegment={handleAskAIAboutSegment}
          />
        )}
      </main>

      <Tooltip tooltip={tooltip} />

      <AIAnalystDrawer
        open={aiOpen}
        onClose={() => setAiOpen(false)}
        filteredData={filteredData}
        filters={filters}
        initialPrompt={aiInitialPrompt}
        onConsumeInitialPrompt={() => setAiInitialPrompt(null)}
      />
    </div>
  );
}

export default App;
