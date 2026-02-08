# Supabase Feature Harness (local)

## Prereqs

- Bun installed
- supabase-cli installed
- Xcode (iOS) + Android Studio/SDK (Android)
- Node present (RN/Detox toolchains still use it)

## First-time setup

```bash
cd supabase-feature-tests
cp .env.example .env

# One-shot backend setup + run
bun run backend:all
```

(Expanded form)

```bash
# Start Supabase stack
bun run supabase:start

# Apply migrations
bun run db:migrate

# Generate DB types
bun run types:gen

# Seed deterministic orgs/users
bun run seed

# Run backend harness tests
bun run test
```

## E2E (Detox)

### iOS

```bash
bun run mobile:build:ios:detox
bun run e2e:ios
```

### Android

Android emulator must reach host Supabase via `10.0.2.2`.

```bash
bun run mobile:build:android:detox
bun run e2e:android
```

## Additional quality gates

```bash
bun run lint
bun run typecheck
```

CI (GitHub Actions): `.github/workflows/ci.yml` runs `fmt:check` + `lint` + `typecheck`.

## Reports / diagnostics

Backend harness writes:

- `apps/harness/reports/report-$TEST_RUN_ID.json`
- `apps/harness/reports/summary-$TEST_RUN_ID.json`

The summary includes:

- `suiteTimings` (ms)
- `diagnostics` (Supabase URL, DB host/port/db/user, Node version, git SHA)

For a human-friendly view:

```bash
cd apps/harness
bun run report:pretty
```

## Troubleshooting

- **No `rg` (ripgrep)**: use `scripts/grep.sh <pattern> [path]` as a portable fallback.
- **Android can’t reach Supabase**: ensure app uses `http://10.0.2.2:54321` (shown via `debug.supabaseUrl` label in app).
- **RLS tests failing**: ensure tests use anon/auth client; admin client is only for seed/teardown.
- **Realtime not receiving**: verify `ALTER PUBLICATION supabase_realtime ADD TABLE ...` ran in migrations.

Supabase start fails with `failed to stat parent ... overlayfs/snapshots/.../fs`:
This is Docker Desktop/containerd snapshot corruption. Try, in order:
1. Restart Docker Desktop.
2. `docker system prune -a --volumes` (removes all local images/containers/volumes).
3. Docker Desktop → Troubleshoot → "Clean / Purge data" or "Reset to factory defaults".
- **Detox flaky selectors**: all interactive elements must have stable `testID` from `src/e2eIds.ts`.

## Turbo cache sanity check (worktrees)

See `docs/agents.md`.
