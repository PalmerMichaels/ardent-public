import {
  agentTasks,
  datasets,
  integrations,
  policyChecks,
  queryHistory,
} from '../src/data/demoData';

const datasetIds = new Set(datasets.map((dataset) => dataset.id));
const failures: string[] = [];

if (datasets.length < 3) {
  failures.push('Expected at least three synthetic datasets.');
}

for (const dataset of datasets) {
  if (!dataset.name || !dataset.domain || !dataset.seedScenario) {
    failures.push(`Dataset ${dataset.id} is missing required descriptive fields.`);
  }

  if (dataset.tables.length < 2) {
    failures.push(`Dataset ${dataset.id} should include at least two schema tables.`);
  }

  for (const table of dataset.tables) {
    if (table.columns.length < 3) {
      failures.push(`Table ${dataset.id}.${table.name} should include at least three columns.`);
    }
  }
}

for (const task of agentTasks) {
  if (!datasetIds.has(task.datasetId)) {
    failures.push(`Agent task ${task.id} references unknown dataset ${task.datasetId}.`);
  }

  if (task.expectedQueries.length === 0) {
    failures.push(`Agent task ${task.id} should include expected queries.`);
  }
}

for (const record of queryHistory) {
  if (!datasetIds.has(record.datasetId)) {
    failures.push(`Query record ${record.id} references unknown dataset ${record.datasetId}.`);
  }
}

if (!policyChecks.some((check) => check.status === 'blocked')) {
  failures.push('Policy checks should demonstrate a blocked safety decision.');
}

if (!integrations.every((integration) => integration.status !== undefined)) {
  failures.push('Every mock integration should include a status.');
}

if (failures.length > 0) {
  console.error('Seed validation failed:');
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(
  `Validated ${datasets.length} datasets, ${agentTasks.length} agent tasks, ${queryHistory.length} query records, ${policyChecks.length} policy checks, and ${integrations.length} mock integrations.`,
);
