export type ClusterId = 0 | 1 | 2 | 3;

export type PageId = 1 | 2 | 3;

export type SortKey = 'category' | 'revenue' | 'growth' | 'arpu';
export type SortDir = 'asc' | 'desc';

export interface ClusterMeta {
  id: ClusterId;
  shortName: string;
  name: string;
  role: string;
  color: string;
  tintClass: string;
  textClass: string;
  borderClass: string;
  dotClass: string;
  proportion: number;
}

export interface CategoryMeta {
  name: string;
  color: string;
}

export interface Observation {
  category: string;
  year: number;
  cluster: ClusterId;
  revenue: number;
  growth: number;
  arpu: number;
  penetration: number;
  pca1: number;
  pca2: number;
}

export interface StrategyPillar {
  title: string;
  subtitle: string;
  icon: string;
  bullets: string[];
}

export interface StrategyPlaybook {
  title: string;
  subtitle: string;
  marketing: StrategyPillar;
  pricing: StrategyPillar;
  operations: StrategyPillar;
  categories: string[];
  note: string;
}

export interface DashboardFilters {
  year: string;
  segment: string;
  category: string;
}

export interface TooltipState {
  visible: boolean;
  x: number;
  y: number;
  content: React.ReactNode;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}
