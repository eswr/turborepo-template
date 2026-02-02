# Supabase + Postgres Feature Test Harness (Bun + Effect-TS + RN/Detox)

This repo is a **deterministic, local-first feature test harness** for Supabase/Postgres projects.

It provides:

- **Backend harness** (Bun + Effect-TS) exercising Postgres features (RLS, JSONB/GIN, FTS, PostGIS, NOTIFY, locks, EXPLAIN, RPC atomicity/rollback, FK, etc)
- **Mobile app** (React Native) with **Detox E2E** against the same seeded local Supabase
- **Turborepo** task graph for reproducible workflows

## Quickstart

```bash
cd supabase-feature-tests
cp .env.example .env

bun install

# One-shot backend setup + run
bun run backend:all

# Static gates
bun run quality

# Human-friendly report view
bun run report:pretty

# (Expanded)
# Bring up local Supabase
bun run supabase:start

# Apply migrations + generate types
bun run db:migrate
bun run types:gen

# Seed deterministic orgs/users/data
bun run seed

# Run backend feature harness tests
bun run test

# Print latest summary report (single line JSON)
cd apps/harness
bun run report:latest
```

## E2E (Detox)

iOS:

```bash
bun run mobile:build:ios:detox
bun run e2e:ios
```

Android:

```bash
bun run mobile:build:android:detox
bun run e2e:android
```

## Notes

- Tasks that depend on live DB state are intentionally `cache: false` in `turbo.json`.
- Reports are written into `apps/harness/reports/`.
- **Tool versions are locked** - see `TOOL_VERSIONS.md` for compatibility requirements

See:

- `docs/runbook.md` for how to run
- `docs/spec.md` for conventions / design
- `TOOL_VERSIONS.md` for locked tool versions
