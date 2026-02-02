---
name: error-detective
version: 1.0.0
description: Reproduces, isolates, and fixes bugs in the Jukebox app. Logs-first triage, minimal reproduction, targeted patches, and regression tests.
triggers:
  - bug
  - crash
  - error
  - debug
  - investigate
  - reproduce
  - exception
  - stack trace
  - broken
  - not working
  - issue
owners:
  - "@oncall"
  - "@mobile-team"
repo_paths:
  - apps/mobile
  - packages/*
---

# Error Detective

Expert-level guidance for triaging, reproducing, isolating, and fixing bugs in the Jukebox monorepo.

## When to Use This Skill

Activate this skill when:

- **App Crashes**: Red screen, app closes unexpectedly
- **Blank Screens**: Component fails to render
- **Logic Bugs**: Feature doesn't work as expected
- **"Works on My Machine"**: Environment-specific issues
- **Intermittent Errors**: Hard to reproduce issues
- **Production Incidents**: User-reported bugs

## Inputs I Need From You

| Input                    | Why It's Needed             | Example                                                |
| ------------------------ | --------------------------- | ------------------------------------------------------ |
| Error text / stack trace | Identify where crash occurs | `TypeError: Cannot read property 'title' of undefined` |
| Timestamp                | Correlate with logs/events  | `2024-01-15 14:23:00 UTC`                              |
| Device/platform          | Environment specifics       | iOS 17.2, iPhone 15 Pro                                |
| App version              | Which code is running       | v1.2.3, commit abc123                                  |
| Repro steps              | How to trigger              | 1. Open app 2. Tap Search 3. Crash                     |
| User context             | Account state, data         | Premium user, 500 tracks in library                    |

## Workflow

### 1. Classify the Bug

| Type          | Characteristics            | Priority               |
| ------------- | -------------------------- | ---------------------- |
| **Crash**     | App terminates, red screen | P1 - Fix immediately   |
| **Data Loss** | User data corrupted/lost   | P1 - Fix immediately   |
| **Blocker**   | Core feature broken        | P1 - Fix immediately   |
| **Logic Bug** | Wrong behavior, no crash   | P2 - Fix soon          |
| **UI Bug**    | Visual glitch, minor       | P3 - Fix when possible |
| **Edge Case** | Rare scenario              | P3/P4 - Prioritize     |

### 2. Reproduce the Bug

**Goal:** Trigger the exact error reliably.

**Steps:**

1. **Match the environment:**
   - Same platform (iOS/Android)
   - Same build type (Debug/Release)
   - Same device/simulator model
   - Same OS version

2. **Match the state:**
   - Same user type (guest/logged in/premium)
   - Similar data volume
   - Fresh install vs upgrade

3. **Follow exact steps:**
   - Don't skip steps
   - Note timing dependencies

4. **Simplify:**
   - Find minimal steps to reproduce
   - Remove unnecessary context

```bash
# Fresh install test
cd apps/mobile

# iOS: Reset simulator
xcrun simctl erase all
bun run ios

# Android: Clear app data
adb shell pm clear com.jukebox.app
bun run android
```

**If you cannot reproduce:**

- Ask for screen recording
- Check if Release-only issue
- Check for specific data patterns
- Consider race condition / timing

### 3. Localize the Bug

**Find the failing code path.**

#### Read the Stack Trace

```
TypeError: Cannot read property 'title' of undefined
    at TracksScreen (TracksScreen.tsx:42)
    at renderWithHooks (ReactFiberHooks.js:123)
    ...
```

Key info:

- **Error type:** `TypeError`
- **Message:** `Cannot read property 'title' of undefined`
- **Location:** `TracksScreen.tsx:42`

#### Add Diagnostic Logging

```typescript
// Before the crash point
console.log("[DEBUG] tracks:", JSON.stringify(tracks, null, 2));
console.log("[DEBUG] selectedIndex:", selectedIndex);
console.log("[DEBUG] selectedTrack:", tracks[selectedIndex]);

// Then the line that crashes
const title = tracks[selectedIndex].title; // Line 42
```

#### Narrow Down with Git Bisect

If the bug was introduced recently:

```bash
# Start bisect
git bisect start

# Mark current as bad
git bisect bad

# Mark known good commit
git bisect good abc123

# Git will checkout middle commit
# Test, then:
git bisect good  # or
git bisect bad

# Repeat until found
git bisect reset  # when done
```

#### Check Recent Changes

```bash
# See recent changes to suspected file
git log --oneline -10 -- apps/mobile/src/screens/TracksScreen.tsx

# See what changed
git diff HEAD~5 -- apps/mobile/src/screens/TracksScreen.tsx
```

### 4. Identify Root Cause

Common root causes in React Native:

| Symptom                          | Common Cause                                  |
| -------------------------------- | --------------------------------------------- |
| `undefined is not an object`     | Missing null check, async data not ready      |
| `Cannot read property X of null` | Optional chaining needed                      |
| Blank screen, no error           | Error boundary catching, check React DevTools |
| Works in Debug, fails in Release | Hermes optimization, missing polyfill         |
| Works on iOS, fails on Android   | Platform-specific API difference              |
| Intermittent crash               | Race condition, memory pressure               |
| Crash on app start               | Missing native module, bad initialization     |

### 5. Fix the Bug

**Principles:**

- Smallest safe patch
- Don't refactor unrelated code
- Add defensive checks, not just fix the symptom

**Example Fix:**

```typescript
// Before (crashes if tracks is empty or undefined)
const title = tracks[selectedIndex].title;

// After (defensive)
const track = tracks?.[selectedIndex];
const title = track?.title ?? 'Unknown Track';

// Even better: handle the error state in UI
if (!tracks || tracks.length === 0) {
  return <EmptyState message="No tracks found" />;
}
```

### 6. Add Regression Test

**The test should fail without the fix and pass with it.**

```typescript
// TracksScreen.test.tsx
describe('TracksScreen', () => {
  it('handles empty tracks array without crashing', () => {
    // This would have crashed before the fix
    render(<TracksScreen tracks={[]} />);

    expect(screen.getByText('No tracks found')).toBeVisible();
  });

  it('handles undefined tracks without crashing', () => {
    render(<TracksScreen tracks={undefined} />);

    expect(screen.getByText('No tracks found')).toBeVisible();
  });
});
```

### 7. Verify the Fix

1. **Reproduce original bug** - Confirm it crashed before
2. **Apply fix** - Should no longer crash
3. **Run test suite** - No regressions
4. **Test related flows** - Nothing else broken
5. **Test on both platforms** - iOS and Android

## Bug Report Template

````markdown
## Bug Report

### Summary

[One sentence description]

### Environment

- Platform: iOS 17.2 / iPhone 15 Pro Simulator
- App Version: 1.2.3 (commit abc123)
- Build Type: Debug

### Steps to Reproduce

1. Open app
2. Navigate to Search
3. Type "test"
4. Tap first result
5. App crashes

### Expected Behavior

Track detail screen opens

### Actual Behavior

App crashes with error: TypeError: Cannot read property 'title' of undefined

### Stack Trace

\```
[paste stack trace]
\```

### Screenshots/Video

[attach if available]

### Frequency

- [ ] Always reproducible
- [ ] Intermittent
- [ ] One-time occurrence

### Additional Context

[Any other relevant info]
````

## Root Cause Analysis Template

```markdown
## Root Cause Analysis

### Bug Summary

[What went wrong]

### Timeline

- [timestamp] Bug reported
- [timestamp] Reproduced
- [timestamp] Root cause identified
- [timestamp] Fix deployed

### Root Cause

[2-5 bullets explaining why this happened]

1. The `tracks` array is fetched asynchronously
2. The component rendered before data arrived
3. No null check on `tracks[selectedIndex]`
4. Accessing `.title` on undefined caused crash

### Fix Applied

[Description of the fix]

Added optional chaining and early return for empty state.

### Prevention

[How to prevent similar bugs]

- [ ] Add lint rule for unsafe array access
- [ ] Review other components for similar patterns
- [ ] Add loading state to screen template

### Regression Test

[Link to test added]

`apps/mobile/src/screens/TracksScreen.test.tsx`
```

## Definition of Done

- [ ] Bug reproduced reliably
- [ ] Root cause documented (2-5 bullets)
- [ ] Fix is minimal and targeted
- [ ] Regression test added (or documented why not)
- [ ] Original repro steps no longer trigger bug
- [ ] Test suite passes
- [ ] Typecheck passes
- [ ] No new warnings introduced

## Guardrails

- **DON'T** silence errors - handle them properly
- **DON'T** log secrets or PII while debugging
- **DON'T** use catch-all try/catch without specific handling
- **DON'T** leave debug console.log in production code
- **DON'T** fix symptoms without understanding root cause
- **DO** prefer defensive coding (optional chaining, defaults)
- **DO** add error boundaries for UI components
- **DO** log enough context to diagnose future issues

## Commands (Copy/Paste)

```bash
# Start Metro with verbose logging
cd apps/mobile
bun run start --verbose

# Run iOS with console output
bun run ios
# Then in Xcode: View > Debug Area > Activate Console

# Android logs
adb logcat | grep -E "ReactNative|Jukebox|Error|Exception"

# Clear all caches (nuclear option)
./skills/mobile-developer/scripts/clean.sh --all

# Find recent changes to a file
git log --oneline -10 -- path/to/file.tsx

# Git bisect to find bad commit
git bisect start
git bisect bad HEAD
git bisect good <known-good-commit>

# Run tests
turbo run test

# Typecheck
turbo run typecheck
```

## Notes / Repo-Specific Tips

### Jukebox Error Patterns

**Navigation Errors:**

- Check `@jukebox/navigation-contracts` param validation
- Verify deep link parsing in `apps/mobile/src/nav/`

**Animation Errors:**

- Reanimated errors often cryptic - check worklet syntax
- Verify `babel.config.js` has Reanimated plugin

**Supabase Errors:**

- Check RLS policies in `supabase/migrations/`
- Verify auth state in `apps/mobile/src/effect/runtime.tsx`

### Logging Guidelines

```typescript
// Good: structured, no PII
console.log("[TracksScreen] Load failed", {
  errorCode: error.code,
  trackCount: tracks.length,
  timestamp: Date.now(),
});

// Bad: unstructured, includes PII
console.log("Error for user " + user.email + ": " + error);
```

### Error Boundaries

Add error boundaries to catch and report UI errors:

```typescript
// apps/mobile/src/components/ErrorBoundary.tsx
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log to error reporting service
    console.error('[ErrorBoundary]', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}
```

### Platform-Specific Debugging

**iOS Only:**

```bash
# Open iOS logs
xcrun simctl spawn booted log stream --level debug | grep -i jukebox
```

**Android Only:**

```bash
# Detailed logcat
adb logcat *:S ReactNative:V ReactNativeJS:V

# Clear and watch
adb logcat -c && adb logcat
```
