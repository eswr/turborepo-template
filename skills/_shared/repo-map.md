# Jukebox Repository Map

Quick reference for agents navigating this monorepo.

## Monorepo Tool

- **Turborepo 2.3** - Task orchestration and caching
- **Bun 1.3.8** - Package manager and runtime
- Config: `turbo.json` at repo root

## Applications

| Path            | Description           | Tech                         |
| --------------- | --------------------- | ---------------------------- |
| `apps/mobile/`  | React Native Expo app | Expo 54, RN 0.81.5, React 19 |
| `apps/harness/` | Backend test harness  | Effect-TS, Supabase          |

## Packages

| Path                                | Package Name                     | Purpose                   |
| ----------------------------------- | -------------------------------- | ------------------------- |
| `packages/ui/`                      | @jukebox/ui                      | Design tokens, Typography |
| `packages/figma-token-extractor/`   | @jukebox/figma-token-extractor   | Figma -> tokens           |
| `packages/gluestack-theme-builder/` | @jukebox/gluestack-theme-builder | Tokens -> theme           |
| `packages/reanimated-motion/`       | @jukebox/reanimated-motion       | Animation recipes         |
| `packages/navigation-contracts/`    | @jukebox/navigation-contracts    | Type-safe navigation      |
| `packages/design-system-linter/`    | @jukebox/design-system-linter    | Token enforcement         |
| `packages/shared/`                  | @acme/shared                     | Shared utilities          |
| `packages/platform/`                | @acme/platform                   | Platform abstractions     |
| `packages/supabase-types/`          | @acme/supabase-types             | DB type definitions       |

## Test Locations

| Type    | Location                       | Tool          |
| ------- | ------------------------------ | ------------- |
| E2E     | `apps/mobile/e2e/`             | Detox 20.47.0 |
| Unit    | `apps/mobile/src/**/*.test.ts` | Jest 29       |
| Harness | `apps/harness/`                | Effect-TS     |

## Key Config Files

| Purpose            | File                             |
| ------------------ | -------------------------------- |
| Metro bundler      | `apps/mobile/metro.config.js`    |
| Babel (Reanimated) | `apps/mobile/babel.config.js`    |
| Detox              | `apps/mobile/detox.config.js`    |
| E2E test IDs       | `apps/mobile/src/e2eIds.ts`      |
| TypeScript         | `tsconfig.json` (root + per-app) |

## Backend

- **Supabase** (local dev via `supabase start`)
- Migrations: `supabase/migrations/`
- Types generated to: `packages/supabase-types/`

## CI Entry Points

- Turborepo tasks: `turbo run <task>`
- Non-cached tasks: `supabase:start`, `db:migrate`, `seed`, `test`, `e2e:ios`, `e2e:android`
- Cached tasks: `build`, `typecheck`, `lint`, `types:gen`

## Environment Variables

See `docs/spec.md` for full env contract. Key vars:

- `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- `TEST_RUN_ID` (required for harness)
- `E2E_USER_A_EMAIL/PASSWORD` (E2E credentials)
