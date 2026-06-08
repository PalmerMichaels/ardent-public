import { useState } from 'react';
import {
  activityEvents,
  agentTasks,
  cleanRoomDisclaimer,
  datasets,
  integrations,
  policyChecks,
  queryHistory,
} from './data/demoData';
import type { AgentTask, Dataset, PolicyCheck, QueryRecord } from './types';

type SandboxState = 'draft' | 'provisioning' | 'ready';
type AgentRunState = 'idle' | 'running' | 'complete';

const formatNumber = new Intl.NumberFormat('en-US').format;

const statusLabel = {
  pass: 'Pass',
  review: 'Review',
  blocked: 'Blocked',
} satisfies Record<PolicyCheck['status'], string>;

const policyLabel = {
  allowed: 'Allowed',
  rewritten: 'Rewritten',
  blocked: 'Blocked',
} satisfies Record<QueryRecord['policy'], string>;

function App() {
  const [selectedDatasetId, setSelectedDatasetId] = useState(datasets[0].id);
  const [sandboxState, setSandboxState] = useState<SandboxState>('draft');
  const [selectedTaskId, setSelectedTaskId] = useState(agentTasks[0].id);
  const [agentRunState, setAgentRunState] = useState<AgentRunState>('idle');
  const [historyDatasetFilter, setHistoryDatasetFilter] = useState('all');

  const selectedDataset = datasets.find((dataset) => dataset.id === selectedDatasetId) ?? datasets[0];
  const compatibleTasks = agentTasks.filter((task) => task.datasetId === selectedDataset.id);
  const selectedTask =
    compatibleTasks.find((task) => task.id === selectedTaskId) ?? compatibleTasks[0] ?? agentTasks[0];
  const filteredHistory =
    historyDatasetFilter === 'all'
      ? queryHistory
      : queryHistory.filter((record) => record.datasetId === historyDatasetFilter);

  const provisionSandbox = () => {
    setSandboxState('provisioning');
    window.setTimeout(() => setSandboxState('ready'), 700);
  };

  const runAgentTask = () => {
    setAgentRunState('running');
    window.setTimeout(() => setAgentRunState('complete'), 850);
  };

  const changeDataset = (datasetId: string) => {
    const nextTask = agentTasks.find((task) => task.datasetId === datasetId);
    setSelectedDatasetId(datasetId);
    setSelectedTaskId(nextTask?.id ?? agentTasks[0].id);
    setSandboxState('draft');
    setAgentRunState('idle');
  };

  return (
    <main>
      <section className="hero panel">
        <div>
          <p className="eyebrow">Clean-room public demo</p>
          <h1>Database sandboxes for agent teams</h1>
          <p className="hero-copy">
            Simulate how an engineering team could give AI agents safe, disposable database workspaces for
            analysis tasks without touching production systems or real customer data.
          </p>
          <div className="hero-actions">
            <a href="#builder" className="button primary">
              Build sandbox
            </a>
            <a href="#history" className="button secondary">
              Review query trail
            </a>
          </div>
        </div>
        <div className="hero-card" aria-label="Sandbox summary">
          <span className="card-kicker">Current sandbox</span>
          <strong>{selectedDataset.name}</strong>
          <span>{formatNumber(selectedDataset.rows)} synthetic rows</span>
          <span>{selectedDataset.tables.length} schema tables</span>
        </div>
      </section>

      <section className="notice" aria-label="Clean-room disclaimer">
        <strong>Disclaimer:</strong> {cleanRoomDisclaimer} No real credentials, queries, PHI, financial data,
        payments, or production integrations are used.
      </section>

      <section className="metrics-grid" aria-label="Sandbox metrics">
        <Metric label="Synthetic datasets" value={datasets.length.toString()} detail="Local seed fixtures" />
        <Metric label="Policy checks" value={policyChecks.length.toString()} detail="Pass, review, and block states" />
        <Metric label="Tracked queries" value={queryHistory.length.toString()} detail="Mock audit history" />
        <Metric label="Mock integrations" value={integrations.length.toString()} detail="No live external services" />
      </section>

      <section id="builder" className="workspace-grid">
        <div className="panel dataset-panel">
          <SectionHeader eyebrow="Schema and dataset builder" title="Choose a sandbox source" />
          <div className="dataset-list">
            {datasets.map((dataset) => (
              <button
                className={`dataset-option ${dataset.id === selectedDataset.id ? 'selected' : ''}`}
                key={dataset.id}
                onClick={() => changeDataset(dataset.id)}
                type="button"
              >
                <span>{dataset.name}</span>
                <small>{dataset.domain}</small>
              </button>
            ))}
          </div>
          <div className="dataset-detail">
            <p>{selectedDataset.seedScenario}</p>
            <div className="tag-row">
              {selectedDataset.safetyTags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="panel provisioning-panel">
          <SectionHeader eyebrow="Provisioning simulation" title="Disposable branch controls" />
          <div className="provision-card">
            <div>
              <span className={`state-pill ${sandboxState}`}>{sandboxState}</span>
              <h3>{selectedDataset.name}</h3>
              <p>{selectedDataset.freshness}</p>
            </div>
            <button className="button primary" onClick={provisionSandbox} type="button">
              {sandboxState === 'ready' ? 'Re-provision sandbox' : 'Provision sandbox'}
            </button>
          </div>
          <ul className="check-list">
            <li>Creates an isolated branch seeded from synthetic fixtures.</li>
            <li>Issues scoped read-only credentials for agent tasks.</li>
            <li>Records policy decisions, query rewrites, and reviewer handoffs.</li>
          </ul>
        </div>
      </section>

      <section className="panel schema-panel">
        <SectionHeader eyebrow="Schema map" title={`${selectedDataset.name} tables`} />
        <div className="schema-grid">
          {selectedDataset.tables.map((table) => (
            <article className="table-card" key={table.name}>
              <div>
                <h3>{table.name}</h3>
                <span>{formatNumber(table.rows)} rows</span>
              </div>
              <dl>
                {table.columns.map((column) => (
                  <div key={`${table.name}-${column.name}`}>
                    <dt>{column.name}</dt>
                    <dd>
                      {column.type}
                      {column.nullable ? ' nullable' : ''}
                      {column.synthetic ? ' synthetic' : ''}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="workspace-grid">
        <div className="panel">
          <SectionHeader eyebrow="Agent task runner" title="Run a bounded database task" />
          <label className="field-label" htmlFor="task-select">
            Task template
          </label>
          <select
            id="task-select"
            value={selectedTask.id}
            onChange={(event) => {
              setSelectedTaskId(event.target.value);
              setAgentRunState('idle');
            }}
          >
            {compatibleTasks.map((task) => (
              <option key={task.id} value={task.id}>
                {task.title}
              </option>
            ))}
          </select>
          <AgentTaskCard task={selectedTask} runState={agentRunState} />
          <button className="button primary wide" onClick={runAgentTask} disabled={sandboxState !== 'ready'} type="button">
            {sandboxState === 'ready' ? 'Run mock agent' : 'Provision sandbox first'}
          </button>
        </div>

        <div className="panel">
          <SectionHeader eyebrow="Safety and policy checks" title="Guardrail decisions" />
          <div className="policy-stack">
            {policyChecks.map((check) => (
              <article className="policy-card" key={check.id}>
                <div>
                  <span className={`policy-dot ${check.status}`} />
                  <strong>{check.label}</strong>
                </div>
                <span className={`policy-status ${check.status}`}>{statusLabel[check.status]}</span>
                <p>{check.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="history" className="panel history-panel">
        <div className="section-row">
          <SectionHeader eyebrow="Query and history viewer" title="Audit trail of sandbox work" />
          <label className="inline-filter">
            Dataset
            <select value={historyDatasetFilter} onChange={(event) => setHistoryDatasetFilter(event.target.value)}>
              <option value="all">All datasets</option>
              {datasets.map((dataset) => (
                <option key={dataset.id} value={dataset.id}>
                  {dataset.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="query-list">
          {filteredHistory.map((record) => (
            <article className="query-card" key={record.id}>
              <div className="query-meta">
                <span>{record.timestamp}</span>
                <span>{record.actor}</span>
                <span className={`query-policy ${record.policy}`}>{policyLabel[record.policy]}</span>
              </div>
              <code>{record.statement}</code>
              <div className="query-stats">
                <span>{record.durationMs} ms</span>
                <span>{formatNumber(record.rowsReturned)} rows</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="workspace-grid bottom-grid">
        <div className="panel">
          <SectionHeader eyebrow="Mock integrations" title="Connection catalog" />
          <div className="integration-list">
            {integrations.map((integration) => (
              <article className="integration-card" key={integration.id}>
                <span>{integration.category}</span>
                <h3>{integration.name}</h3>
                <p>{integration.description}</p>
                <strong>{integration.status.replace('-', ' ')}</strong>
              </article>
            ))}
          </div>
        </div>
        <div className="panel">
          <SectionHeader eyebrow="Activity feed" title="Reviewer-ready event log" />
          <ol className="activity-list">
            {activityEvents.map((event) => (
              <li key={event.id}>
                <time>{event.at}</time>
                <div>
                  <strong>{event.actor}</strong>
                  <p>{event.action}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  );
}

function Metric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <article className="metric panel">
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{detail}</p>
    </article>
  );
}

function AgentTaskCard({ task, runState }: { task: AgentTask; runState: AgentRunState }) {
  return (
    <article className="agent-card">
      <div className="agent-header">
        <span className={`risk ${task.riskLevel}`}>{task.riskLevel} risk</span>
        <span>{task.estimatedMinutes} min estimate</span>
      </div>
      <h3>{task.title}</h3>
      <p>{task.prompt}</p>
      <div className="query-plan">
        <strong>Expected query plan</strong>
        {task.expectedQueries.map((query) => (
          <code key={query}>{query}</code>
        ))}
      </div>
      <div className={`run-result ${runState}`}>
        {runState === 'idle' && 'Waiting for a provisioned sandbox.'}
        {runState === 'running' && 'Mock agent is planning, checking policy, and executing bounded queries.'}
        {runState === 'complete' && task.resultSummary}
      </div>
    </article>
  );
}

export default App;
