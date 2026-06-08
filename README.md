# Ardent Public Clean-Room Demo

This repository contains an original TypeScript/Vite demo for the YC 2026 public clean-room reimplementation assignment for Ardent. It demonstrates database sandboxes for AI agents with synthetic schemas, sandbox provisioning simulation, bounded agent tasks, query history, safety checks, mock integrations, and audit-style activity logs.

## Clean-Room Disclaimer

This is an independent public demo. It is not affiliated with, endorsed by, or sponsored by Ardent, Y Combinator, or any third-party provider. The implementation uses only public assignment context and synthetic product assumptions. It does not copy proprietary code, private data, logos, trademarks, marketing copy, assets, or visual design.

All datasets, schemas, prompts, queries, policy events, integrations, and logs are fictional. The app does not connect to real databases, create credentials, move data, make production changes, provide security advice, or perform live agent execution.

## Features

- Schema and dataset builder with three fictional data domains.
- Sandbox provisioning simulation with isolated branch and scoped credential concepts.
- Agent task runner with bounded prompts, expected SQL plans, risk labels, and mock run states.
- Query/history viewer showing allowed, rewritten, and blocked policy outcomes.
- Safety and policy checks for synthetic lineage, read-only access, destructive SQL, and export review.
- Mock integration catalog for warehouse, ticketing, vault, and agent notebook workflows.
- Seed-data validation script to guard core demo coverage.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the app locally:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Validate seed data:

```bash
npm run validate:data
```

Type-check only:

```bash
npm run typecheck
```

## Project Structure

- `src/App.tsx`: Main interactive demo UI.
- `src/data/demoData.ts`: Synthetic datasets, tasks, policy checks, query history, integrations, and activity logs.
- `src/types.ts`: Shared TypeScript models.
- `scripts/validateSeed.ts`: Validation script for seed-data relationships and workflow coverage.
- `PLAN.md`: Implementation plan and clean-room notes.

## Notes

The demo is intentionally local-only. It is designed to make the concept tangible without touching any live systems, credentials, private repositories, proprietary APIs, or production databases.
