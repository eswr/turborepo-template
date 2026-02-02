# Common Commands

Copy-paste reference for all skills in this repo.

## Root Level (Turborepo)

```bash
# Install all dependencies
bun install

# Run tasks across all packages
turbo run build
turbo run typecheck
turbo run lint
turbo run test
```

## Mobile App (`apps/mobile/`)

```bash
cd apps/mobile

# Development
bun run start                  # Start Metro bundler
bun run start --reset-cache    # Clear Metro cache
bun run ios                    # Run on iOS simulator
bun run android                # Run on Android emulator

# Quality
bun run lint                   # ESLint
bun run typecheck              # TypeScript check

# E2E Testing (Detox)
bun run mobile:build:ios:detox       # Build iOS for Detox
bun run mobile:build:android:detox   # Build Android for Detox
bun run e2e:ios                      # Run iOS E2E
bun run e2e:android                  # Run Android E2E
bun run e2e:ios:failed               # Re-run failed iOS tests
```

## Backend / Supabase

```bash
# From repo root
bun run supabase:start         # Start local Supabase
bun run db:migrate             # Apply migrations
bun run types:gen              # Generate TypeScript types
bun run seed                   # Seed test data
bun run test                   # Run harness tests
bun run backend:all            # All of the above in sequence
```

## Design System Packages

```bash
# Extract Figma tokens
cd packages/figma-token-extractor
bun run extract --input figma.json --node-id "11:1011"

# Build Gluestack theme
cd packages/gluestack-theme-builder
bun run build-theme

# Lint design system usage
cd packages/design-system-linter
bun run lint -i "apps/mobile/src/**/*.tsx"
```

## Skill Scripts

```bash
# Mobile developer skill
./skills/mobile-developer/scripts/doctor.sh
./skills/mobile-developer/scripts/clean.sh --dry-run
./skills/mobile-developer/scripts/verify-reanimated.sh
```

## Git Operations

```bash
# Status and diff
git status
git diff
git diff --staged

# Commit
git add <files>
git commit -m "message"

# PR creation (GitHub CLI)
gh pr create --title "Title" --body "Description"
```

## Debugging

```bash
# iOS logs (run in separate terminal)
xcrun simctl spawn booted log stream --level debug | grep -i "jukebox\|react\|metro"

# Android logs
adb logcat | grep -E "ReactNative|Jukebox"

# Metro with verbose logging
bun run start --verbose

# Clear all caches
./skills/mobile-developer/scripts/clean.sh --all
```

## Profiling

```bash
# Node profiling (for harness/backend)
node --prof <entry>
node --trace-gc <entry>

# React Native (check Flipper or RN Perf Monitor in dev menu)
```

## Dependency Audit

```bash
# Check for vulnerabilities
bun pm audit

# List outdated packages
bun outdated
```
