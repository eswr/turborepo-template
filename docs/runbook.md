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

## Troubleshooting
- **Android can’t reach Supabase**: ensure app uses `http://10.0.2.2:54321` (shown via `debug.supabaseUrl` label in app).
- **RLS tests failing**: ensure tests use anon/auth client; admin client is only for seed/teardown.
- **Realtime not receiving**: verify `ALTER PUBLICATION supabase_realtime ADD TABLE ...` ran in migrations.
- **Detox flaky selectors**: all interactive elements must have stable `testID` from `src/e2eIds.ts`.

## Turbo cache sanity check (worktrees)
See `docs/agents.md`.
