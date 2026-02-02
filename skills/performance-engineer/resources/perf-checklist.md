# Performance Checklist

Quick reference checklist for performance reviews and optimization work.

## Pre-Optimization Checklist

- [ ] Issue reproduced on Release build (not Debug)
- [ ] Metric defined and baseline measured
- [ ] Profiling tool selected and working
- [ ] Minimal reproduction case identified

## Mobile Performance Checklist

### Startup Time

- [ ] No heavy sync operations in app initialization
- [ ] Splash screen covers initial load
- [ ] Large modules loaded lazily
- [ ] Bundle size under budget (< 10MB)

### Rendering Performance

- [ ] List components use FlatList/SectionList (not ScrollView + map)
- [ ] List items wrapped in React.memo
- [ ] Stable `keyExtractor` and `renderItem` references
- [ ] `removeClippedSubviews` enabled for long lists
- [ ] No inline object/array literals in render

### Animation Performance

- [ ] Animations use Reanimated (not Animated API with JS driver)
- [ ] Animation values are `useSharedValue` not `useState`
- [ ] Worklet functions have `'worklet'` directive
- [ ] No JS thread work during animations
- [ ] Using `@jukebox/reanimated-motion` presets

### Memory

- [ ] Images sized appropriately (not loading full-res for thumbnails)
- [ ] Cleanup functions in useEffect for listeners/subscriptions
- [ ] No circular references in state
- [ ] Large data paginated, not loaded all at once

### Network

- [ ] API responses cached where appropriate
- [ ] Images use caching headers
- [ ] Parallel requests batched
- [ ] No N+1 query patterns on client

## Backend Performance Checklist

### Database

- [ ] Queries use indexes (check EXPLAIN ANALYZE)
- [ ] No N+1 query patterns
- [ ] Large results paginated
- [ ] Frequently accessed data cached
- [ ] RLS policies not adding excessive overhead

### API

- [ ] Response payloads minimal (select only needed fields)
- [ ] Slow endpoints identified and optimized
- [ ] Connection pooling configured
- [ ] Timeouts set appropriately

## Post-Optimization Checklist

- [ ] Before/after metrics documented
- [ ] Change is minimal and focused
- [ ] No functional regressions introduced
- [ ] Tests pass
- [ ] Typecheck passes
- [ ] PR description includes performance data

## Metrics Reference

| Metric           | Target  | Concerning |
| ---------------- | ------- | ---------- |
| Cold start (TTI) | < 2s    | > 4s       |
| JS thread FPS    | 60      | < 30       |
| UI thread FPS    | 60      | < 45       |
| Memory (iOS)     | < 200MB | > 400MB    |
| Memory (Android) | < 150MB | > 300MB    |
| Bundle size      | < 10MB  | > 20MB     |
| API p50          | < 100ms | > 500ms    |
| API p95          | < 500ms | > 2s       |
| DB query         | < 50ms  | > 200ms    |
