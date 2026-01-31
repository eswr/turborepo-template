# Harness Spec / Conventions

This repo is a **local-first Supabase/Postgres feature test harness**.

## Goals

- Deterministic, reproducible, CI-friendly backend feature testing.
- Same seeded environment usable by a RN app + Detox E2E.
- Clear separation between:
  - **admin/service-role** actions (seed/teardown/schema asserts)
  - **anon/auth** actions (RLS + user-facing behavior)

## Task graph (Turbo)

- `supabase:start` (cache: false)
- `db:migrate` (cache: false)
- `types:gen` (cache: true)
- `seed` (cache: false)
- `test` (cache: false)

The DB-dependent tasks are not cached to avoid false green runs.

## Env contract

Key env vars:

- `TEST_RUN_ID` (required)
- `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL`
- Mobile: `MOBILE_SUPABASE_URL_IOS`, `MOBILE_SUPABASE_URL_ANDROID`
- E2E credentials: `E2E_USER_A_EMAIL/PASSWORD`, `E2E_ADMIN_A_EMAIL/PASSWORD`, `E2E_USER_B_EMAIL/PASSWORD`

## Reports

Harness writes to `apps/harness/reports/`:

- `report-$TEST_RUN_ID.json` (full suite/case results)
- `summary-$TEST_RUN_ID.json` (CI-friendly summary)

Summary includes:

- `suiteTimings`
- `diagnostics`
- `failing` array (includes `meta` when available)

## Suite conventions

- Suites are numbered and executed in a deterministic order.
- Each `testCase()` captures duration even on failure.
- Prefer DB-direct assertions for schema correctness (indexes/policies/constraints).

### Realtime flakiness policy

Realtime is inherently timing-sensitive.

- The backend realtime suite retries once on subscribe/event timeout.
- If you want to quarantine realtime in a noisy environment, use:
  - `REALTIME_MODE=quarantine` (marks as `skip` on timeout/subscribe errors) vs default `required`.

## Mobile E2E conventions

- All interactive elements must have stable `testID` values defined in `src/e2eIds.ts`.
- E2E tests should use Effect wrappers in `apps/mobile/e2e/_effect.ts` and flows in `_flows.ts`.

## CI philosophy

- `ci.yml` runs static gates (`quality`) on every PR.
- `heavy.yml` is manual (`workflow_dispatch`) for backend integration runs.
