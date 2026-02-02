---
name: performance-engineer
version: 1.0.0
description: Find and fix performance bottlenecks in apps/mobile (React Native) and backend services. Profiling, measurement, and targeted optimizations.
triggers:
  - slow
  - performance
  - profiling
  - fps
  - memory
  - startup time
  - jank
  - lag
  - battery
  - bundle size
  - re-render
  - optimization
owners:
  - "@mobile-team"
  - "@platform"
repo_paths:
  - apps/mobile
  - packages/*
---

# Performance Engineer

Expert-level guidance for identifying and resolving performance issues in the Jukebox React Native app and backend services.

## When to Use This Skill

Activate this skill when:

- **Mobile Performance**: Slow app startup, janky scrolling/animations, high memory usage, battery drain
- **Backend Performance**: API latency spikes, slow queries, high CPU, event loop stalls
- **Pre-release Checks**: Performance regression verification before releases
- **Optimization Requests**: User reports "the app feels slow" or similar

## Inputs I Need From You

| Input             | Why It's Needed                       |
| ----------------- | ------------------------------------- |
| Platform + device | iOS/Android, device model, OS version |
| Repro steps       | How to trigger the slow behavior      |
| Build type        | Debug vs Release, Hermes on/off       |
| Screen/video      | Visual evidence of the issue          |
| Logs              | Metro console, Xcode/Logcat snippets  |
| Timestamps        | When it started, how long it takes    |

## Workflow

### 1. Define the Metric

**Mobile Metrics:**
| Metric | Target | Tool |
|--------|--------|------|
| Cold start (TTI) | < 2s | Stopwatch / Performance Monitor |
| JS thread FPS | 60 fps | RN Perf Monitor |
| UI thread FPS | 60 fps | RN Perf Monitor |
| Memory peak | < 300MB | Xcode Instruments / Android Profiler |
| Bundle size | < 10MB | Metro bundle output |

**Backend Metrics:**
| Metric | Target | Tool |
|--------|--------|------|
| p50 latency | < 100ms | Logs / APM |
| p95 latency | < 500ms | Logs / APM |
| DB query time | < 50ms | Supabase dashboard |
| Memory usage | Stable | Node --trace-gc |

### 2. Reproduce and Isolate

1. **Confirm on Release build** - Debug builds have overhead
2. **Minimal scenario** - Single screen or single endpoint
3. **Fresh install** - Rule out cached state issues
4. **Compare baselines** - Previous version, different device

```bash
# Build release for iOS
cd apps/mobile
npx expo run:ios --configuration Release

# Build release for Android
npx expo run:android --variant release
```

### 3. Profile

#### Mobile Profiling

**React Native Performance Monitor** (in-app):

1. Shake device or Cmd+D (iOS sim) / Cmd+M (Android emu)
2. Enable "Performance Monitor"
3. Watch JS/UI thread FPS

**Flipper** (if configured):

1. Open Flipper desktop app
2. Connect to running app
3. Use React DevTools for component profiling
4. Check Network plugin for slow requests

**Xcode Instruments** (iOS):

1. Product > Profile > Time Profiler
2. Record during slow scenario
3. Look for hotspots in JS bridge calls

**Android Studio Profiler**:

1. View > Tool Windows > Profiler
2. Attach to process
3. Check CPU, Memory, Network

#### Common Mobile Bottlenecks

| Symptom                     | Likely Cause            | Solution                           |
| --------------------------- | ----------------------- | ---------------------------------- |
| Low JS FPS during scroll    | Expensive renders       | Memoization, virtualization        |
| Low UI FPS during animation | JS-driven animation     | Use Reanimated worklets            |
| High memory                 | Large images, leaks     | Optimize images, cleanup listeners |
| Slow startup                | Large bundle, sync init | Code splitting, lazy loading       |

#### Backend Profiling

```bash
# Node CPU profiling
node --prof apps/harness/dist/index.js
node --prof-process isolate-*.log > profile.txt

# Memory / GC tracking
node --trace-gc apps/harness/dist/index.js

# Supabase query analysis
# Check Supabase dashboard > Database > Query Performance
```

### 4. Optimize (Small, Measurable Changes)

#### Mobile Optimizations

**Reduce Re-renders:**

```typescript
// Before: new object every render
<FlatList data={items} renderItem={({ item }) => <Item {...item} />} />

// After: memoized component + stable reference
const MemoItem = React.memo(Item);
const renderItem = useCallback(({ item }) => <MemoItem {...item} />, []);
<FlatList data={items} renderItem={renderItem} />
```

**Use Reanimated for Animations:**

```typescript
// Before: JS-driven (blocks JS thread)
Animated.timing(opacity, { toValue: 1, useNativeDriver: true }).start();

// After: Reanimated worklet (runs on UI thread)
import { useSharedValue, withTiming } from "react-native-reanimated";
const opacity = useSharedValue(0);
opacity.value = withTiming(1);
```

**Virtualize Long Lists:**

```typescript
// Use FlatList with proper optimization props
<FlatList
  data={items}
  renderItem={renderItem}
  keyExtractor={keyExtractor}
  removeClippedSubviews={true}
  maxToRenderPerBatch={10}
  windowSize={5}
  initialNumToRender={10}
  getItemLayout={getItemLayout} // if fixed height
/>
```

**Optimize Images:**

```typescript
// Use appropriate size, not full resolution
<Image
  source={{ uri: imageUrl }}
  style={{ width: 100, height: 100 }}
  resizeMode="cover"
/>

// Consider expo-image for better caching
import { Image } from 'expo-image';
```

#### Backend Optimizations

**Add Database Indexes:**

```sql
-- Check for missing indexes
EXPLAIN ANALYZE SELECT * FROM tracks WHERE artist_id = '...';

-- Add index
CREATE INDEX idx_tracks_artist_id ON tracks(artist_id);
```

**Reduce N+1 Queries:**

```typescript
// Before: N+1 queries
const tracks = await supabase.from("tracks").select("*");
for (const track of tracks) {
  const artist = await supabase
    .from("artists")
    .select("*")
    .eq("id", track.artist_id);
}

// After: Single query with join
const tracks = await supabase.from("tracks").select("*, artist:artists(*)");
```

### 5. Validate

1. **Re-measure** the same scenario with the same method
2. **Document before/after** with numbers
3. **Check for regressions** in other areas
4. **Add performance budget** if appropriate

```markdown
## Performance Fix Summary

**Issue:** FlatList scroll janky on tracks screen
**Root cause:** Re-rendering all items on every scroll due to unstable renderItem

**Before:** JS FPS dropped to 15-20 during scroll
**After:** JS FPS stable at 58-60 during scroll

**Change:** Memoized TrackItem component, stabilized renderItem callback
**Files changed:** apps/mobile/src/screens/TracksScreen.tsx
```

## Definition of Done

- [ ] Clear "before vs after" metrics documented
- [ ] Change is narrow and justified (no speculative refactors)
- [ ] No functional regressions
- [ ] Tests pass (`turbo run test`)
- [ ] Typecheck passes (`turbo run typecheck`)
- [ ] Performance improvement is reproducible

## Guardrails

- **NO** speculative refactors - only optimize proven hotspots
- **NO** disabling security/validation for speed
- **NO** premature micro-optimizations
- **NO** removing error handling to "speed things up"
- **ALWAYS** profile on Release builds for accurate numbers
- **ALWAYS** measure before and after with same methodology

## Commands (Copy/Paste)

```bash
# Start Metro with cache clear
cd apps/mobile && bun run start --reset-cache

# Run iOS release build
cd apps/mobile && npx expo run:ios --configuration Release

# Run Android release build
cd apps/mobile && npx expo run:android --variant release

# Check bundle size
cd apps/mobile && npx react-native bundle \
  --platform ios \
  --entry-file index.js \
  --bundle-output /tmp/bundle.js \
  --sourcemap-output /tmp/bundle.map \
  --dev false

# Node profiling
node --prof <entry>
node --prof-process isolate-*.log > profile.txt

# Typecheck all
turbo run typecheck

# Run tests
turbo run test
```

## Notes / Repo-Specific Tips

### Jukebox-Specific Performance Concerns

1. **Vinyl Animation** - Must use Reanimated worklets (see `@jukebox/reanimated-motion`)
2. **Neon Effects** - Shadow/glow effects are expensive; limit usage
3. **Audio Streaming** - Separate concern from UI performance
4. **Large Libraries** - Paginate, don't load all tracks at once

### React Native 0.81.5 + Hermes

- Hermes is enabled by default - good for startup time
- Profile with Hermes-specific tools when available
- Check Metro config for tree-shaking settings

### Animation Performance Checklist

- [ ] Using `useSharedValue` not `useState` for animated values
- [ ] Animation callbacks have `'worklet'` directive
- [ ] Using `withSpring`/`withTiming` from Reanimated
- [ ] Not triggering JS renders during animation
- [ ] Using `@jukebox/reanimated-motion` presets
