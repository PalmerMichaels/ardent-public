export type RiskLevel = 'low' | 'medium' | 'high';

export type Dataset = {
  id: string;
  name: string;
  domain: string;
  freshness: string;
  rows: number;
  tables: TableSchema[];
  seedScenario: string;
  safetyTags: string[];
};

export type TableSchema = {
  name: string;
  rows: number;
  columns: ColumnSchema[];
};

export type ColumnSchema = {
  name: string;
  type: string;
  nullable?: boolean;
  synthetic?: boolean;
};

export type PolicyCheck = {
  id: string;
  label: string;
  status: 'pass' | 'review' | 'blocked';
  detail: string;
};

export type AgentTask = {
  id: string;
  title: string;
  prompt: string;
  datasetId: string;
  estimatedMinutes: number;
  riskLevel: RiskLevel;
  expectedQueries: string[];
  resultSummary: string;
};

export type QueryRecord = {
  id: string;
  timestamp: string;
  actor: string;
  datasetId: string;
  statement: string;
  policy: 'allowed' | 'rewritten' | 'blocked';
  durationMs: number;
  rowsReturned: number;
};

export type Integration = {
  id: string;
  name: string;
  category: string;
  status: 'mock-connected' | 'available' | 'needs-review';
  description: string;
};

export type ActivityEvent = {
  id: string;
  at: string;
  actor: string;
  action: string;
};
