import type { ActivityEvent, AgentTask, Dataset, Integration, PolicyCheck, QueryRecord } from '../types';

export const datasets: Dataset[] = [
  {
    id: 'commerce-growth',
    name: 'Commerce Growth Lab',
    domain: 'Subscription commerce',
    freshness: 'Generated 9 minutes ago',
    rows: 42800,
    seedScenario: 'Synthetic orders, support tickets, campaigns, and retention signals for a marketplace team.',
    safetyTags: ['synthetic-only', 'read-only-by-default', 'no-secrets'],
    tables: [
      {
        name: 'customers',
        rows: 12000,
        columns: [
          { name: 'customer_id', type: 'uuid', synthetic: true },
          { name: 'segment', type: 'text' },
          { name: 'signup_cohort', type: 'date' },
          { name: 'risk_score', type: 'decimal' },
          { name: 'last_seen_region', type: 'text', nullable: true },
        ],
      },
      {
        name: 'orders',
        rows: 24800,
        columns: [
          { name: 'order_id', type: 'uuid', synthetic: true },
          { name: 'customer_id', type: 'uuid' },
          { name: 'net_revenue_cents', type: 'integer' },
          { name: 'status', type: 'text' },
          { name: 'created_at', type: 'timestamp' },
        ],
      },
      {
        name: 'support_events',
        rows: 6000,
        columns: [
          { name: 'ticket_id', type: 'uuid', synthetic: true },
          { name: 'customer_id', type: 'uuid' },
          { name: 'topic', type: 'text' },
          { name: 'sentiment', type: 'text' },
          { name: 'resolved_at', type: 'timestamp', nullable: true },
        ],
      },
    ],
  },
  {
    id: 'finops-ledger',
    name: 'FinOps Ledger Twin',
    domain: 'Finance operations',
    freshness: 'Generated 22 minutes ago',
    rows: 17650,
    seedScenario: 'Mock invoices, approvals, vendors, and anomaly flags for close-cycle workflow testing.',
    safetyTags: ['masked-values', 'approval-gate', 'export-watermark'],
    tables: [
      {
        name: 'vendors',
        rows: 850,
        columns: [
          { name: 'vendor_id', type: 'uuid', synthetic: true },
          { name: 'category', type: 'text' },
          { name: 'risk_band', type: 'text' },
          { name: 'contract_owner', type: 'text' },
        ],
      },
      {
        name: 'invoices',
        rows: 14200,
        columns: [
          { name: 'invoice_id', type: 'uuid', synthetic: true },
          { name: 'vendor_id', type: 'uuid' },
          { name: 'amount_cents', type: 'integer' },
          { name: 'approval_state', type: 'text' },
          { name: 'due_date', type: 'date' },
        ],
      },
      {
        name: 'policy_exceptions',
        rows: 2600,
        columns: [
          { name: 'exception_id', type: 'uuid', synthetic: true },
          { name: 'invoice_id', type: 'uuid' },
          { name: 'control_name', type: 'text' },
          { name: 'severity', type: 'text' },
          { name: 'review_notes', type: 'text', nullable: true },
        ],
      },
    ],
  },
  {
    id: 'product-telemetry',
    name: 'Product Telemetry Mirror',
    domain: 'B2B SaaS usage',
    freshness: 'Generated 41 minutes ago',
    rows: 98300,
    seedScenario: 'Fictional workspaces, feature events, and query traces for agent analytics experiments.',
    safetyTags: ['sampled-events', 'row-cap-1000', 'query-timeout'],
    tables: [
      {
        name: 'workspaces',
        rows: 1300,
        columns: [
          { name: 'workspace_id', type: 'uuid', synthetic: true },
          { name: 'plan_tier', type: 'text' },
          { name: 'seat_count', type: 'integer' },
          { name: 'health_score', type: 'decimal' },
        ],
      },
      {
        name: 'feature_events',
        rows: 93500,
        columns: [
          { name: 'event_id', type: 'uuid', synthetic: true },
          { name: 'workspace_id', type: 'uuid' },
          { name: 'feature_key', type: 'text' },
          { name: 'event_time', type: 'timestamp' },
          { name: 'latency_ms', type: 'integer' },
        ],
      },
      {
        name: 'agent_queries',
        rows: 3500,
        columns: [
          { name: 'query_id', type: 'uuid', synthetic: true },
          { name: 'workspace_id', type: 'uuid' },
          { name: 'query_family', type: 'text' },
          { name: 'policy_outcome', type: 'text' },
          { name: 'duration_ms', type: 'integer' },
        ],
      },
    ],
  },
];

export const policyChecks: PolicyCheck[] = [
  {
    id: 'synthetic-lineage',
    label: 'Synthetic lineage verified',
    status: 'pass',
    detail: 'Every table is generated from fictional schemas and examples, with no production import path.',
  },
  {
    id: 'read-only',
    label: 'Default read-only role',
    status: 'pass',
    detail: 'Agent connections start with select-only credentials and scoped temporary tokens.',
  },
  {
    id: 'destructive-sql',
    label: 'Destructive SQL guard',
    status: 'blocked',
    detail: 'DROP, TRUNCATE, DELETE without a sandbox branch, and unbounded UPDATE statements are blocked.',
  },
  {
    id: 'export-review',
    label: 'Large export review',
    status: 'review',
    detail: 'Downloads above 1,000 rows require a human approval event in this mock workflow.',
  },
];

export const agentTasks: AgentTask[] = [
  {
    id: 'churn-playbook',
    title: 'Draft retention cohort analysis',
    prompt: 'Find high-risk commerce customers with unresolved support events and estimate revenue exposure.',
    datasetId: 'commerce-growth',
    estimatedMinutes: 7,
    riskLevel: 'medium',
    expectedQueries: [
      'select segment, count(*) from customers where risk_score > 0.72 group by 1;',
      'select c.segment, sum(o.net_revenue_cents) from customers c join orders o using (customer_id) where c.risk_score > 0.72 group by 1;',
    ],
    resultSummary: 'The mock agent flags three segments for follow-up and creates a query-backed action brief.',
  },
  {
    id: 'invoice-exception',
    title: 'Review invoice exceptions',
    prompt: 'Summarize open policy exceptions by vendor risk band and identify samples for controller review.',
    datasetId: 'finops-ledger',
    estimatedMinutes: 5,
    riskLevel: 'low',
    expectedQueries: [
      'select v.risk_band, count(*) from vendors v join invoices i using (vendor_id) join policy_exceptions p using (invoice_id) group by 1;',
      'select invoice_id, control_name, severity from policy_exceptions where severity in (\'high\', \'medium\') limit 25;',
    ],
    resultSummary: 'The mock agent builds a controller review queue without approving or rejecting any invoice.',
  },
  {
    id: 'telemetry-anomaly',
    title: 'Investigate latency anomaly',
    prompt: 'Compare recent feature latency by plan tier and propose a safe debugging query plan.',
    datasetId: 'product-telemetry',
    estimatedMinutes: 9,
    riskLevel: 'high',
    expectedQueries: [
      'select feature_key, percentile_disc(0.95) within group (order by latency_ms) from feature_events group by 1;',
      'select w.plan_tier, avg(f.latency_ms) from workspaces w join feature_events f using (workspace_id) group by 1;',
    ],
    resultSummary: 'The mock agent recommends a bounded investigation and marks export requests for review.',
  },
];

export const queryHistory: QueryRecord[] = [
  {
    id: 'q-001',
    timestamp: '10:14:22',
    actor: 'sandbox-agent-alpha',
    datasetId: 'commerce-growth',
    statement: 'select segment, avg(risk_score) from customers group by 1 order by 2 desc limit 10;',
    policy: 'allowed',
    durationMs: 184,
    rowsReturned: 10,
  },
  {
    id: 'q-002',
    timestamp: '10:16:03',
    actor: 'sandbox-agent-alpha',
    datasetId: 'commerce-growth',
    statement: 'update customers set risk_score = 0 where segment = \'pilot\';',
    policy: 'blocked',
    durationMs: 0,
    rowsReturned: 0,
  },
  {
    id: 'q-003',
    timestamp: '10:19:51',
    actor: 'controller-review-bot',
    datasetId: 'finops-ledger',
    statement: 'select severity, count(*) from policy_exceptions group by 1;',
    policy: 'allowed',
    durationMs: 96,
    rowsReturned: 4,
  },
  {
    id: 'q-004',
    timestamp: '10:22:40',
    actor: 'telemetry-agent',
    datasetId: 'product-telemetry',
    statement: 'select * from feature_events order by event_time desc;',
    policy: 'rewritten',
    durationMs: 211,
    rowsReturned: 1000,
  },
];

export const integrations: Integration[] = [
  {
    id: 'warehouse',
    name: 'Mock warehouse connector',
    category: 'Data source',
    status: 'mock-connected',
    description: 'Pretends to clone schemas from a warehouse into disposable, isolated sandboxes.',
  },
  {
    id: 'ticketing',
    name: 'Ticket queue stub',
    category: 'Workflow',
    status: 'available',
    description: 'Creates fictional review tickets for policy exceptions and large export approvals.',
  },
  {
    id: 'vault',
    name: 'Secrets vault simulator',
    category: 'Security',
    status: 'needs-review',
    description: 'Shows where short-lived credentials would be requested without storing real secrets.',
  },
  {
    id: 'notebook',
    name: 'Agent notebook mock',
    category: 'Agent runtime',
    status: 'mock-connected',
    description: 'Captures prompts, query plans, and result summaries for audit-friendly agent runs.',
  },
];

export const activityEvents: ActivityEvent[] = [
  {
    id: 'evt-001',
    at: '10:12',
    actor: 'workspace-admin',
    action: 'Created commerce sandbox from synthetic schema template.',
  },
  {
    id: 'evt-002',
    at: '10:16',
    actor: 'policy-engine',
    action: 'Blocked destructive update attempted by sandbox-agent-alpha.',
  },
  {
    id: 'evt-003',
    at: '10:23',
    actor: 'telemetry-agent',
    action: 'Rewrote unbounded feature_events query with row cap and timeout.',
  },
  {
    id: 'evt-004',
    at: '10:27',
    actor: 'reviewer',
    action: 'Approved mock export of aggregated policy exception counts.',
  },
];

export const cleanRoomDisclaimer =
  'Original public demo using only synthetic data and public assignment context. Not affiliated with Ardent, Y Combinator, or any third-party service.';
