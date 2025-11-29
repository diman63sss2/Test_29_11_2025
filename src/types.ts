export type OfferStatus = 'active' | 'stopped' | 'paused';

export interface Platform {
  id: string;
  name: string;
  color: string;
}

export interface Offer {
  id: string;
  name: string;
  status: OfferStatus;
  launchDate: string;
  balance: number;
  spent: number;
  platforms: Platform[];
}

export interface Metric {
  value: number;
  change: number;
  changeType: 'increase' | 'decrease';
  previousValue: number;
}

export interface CurrentMetrics {
  expenses: Metric;
  clicks: Metric;
  cpc: Metric;
  cpa: Metric;
}

export interface MockData {
  currentMetrics: CurrentMetrics;
  offers: Offer[];
}

export type SortField = 'name' | 'launchDate' | 'balance' | 'spent' | 'status';
export type SortDirection = 'asc' | 'desc';

export interface SortState {
  field: SortField | null;
  direction: SortDirection;
}

export interface OfferDetails {
  launchDate: string;
  category: string;
  object: string;
  goal: string;
  tracker: string;
  geo: string[];
}

