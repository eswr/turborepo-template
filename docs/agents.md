# Agents / Dev Notes

## Turbo cache sanity check via git worktrees

Goal: ensure purely deterministic tasks hit cache across worktrees.

```bash
# worktree A
cd supabase-feature-tests
bun install
bun run typecheck

# create worktree B
cd ..
git worktree add ../supabase-feature-tests-wt2 HEAD
cd ../supabase-feature-tests-wt2
bun install

# should hit cache
bun run typecheck
```

Expect Turbo logs indicating cache hits.

## Non-cacheable tasks

The following are intentionally `cache: false`:

- supabase:start
- db:migrate
- seed
- test
- e2e:ios
- e2e:android

Reason: DB state + timing + realtime make false cache hits dangerous.
