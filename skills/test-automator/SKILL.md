---
name: test-automator
version: 1.0.0
description: Creates, stabilizes, and runs automated tests (unit/integration/E2E) for apps/mobile and shared packages using Jest and Detox.
triggers:
  - test
  - e2e
  - detox
  - coverage
  - flaky
  - automation
  - jest
  - unit test
  - integration test
  - test failure
owners:
  - "@qa"
  - "@mobile-team"
repo_paths:
  - apps/mobile
  - apps/mobile/e2e
  - packages/*
---

# Test Automator

Expert-level guidance for creating, running, and stabilizing automated tests in the Jukebox monorepo.

## When to Use This Skill

Activate this skill when:

- **New Feature Testing**: You need repeatable coverage for a feature or bugfix
- **Flaky Tests**: CI is red due to test flakiness
- **E2E Automation**: You need to automate a user workflow (auth, playback, search, etc.)
- **Test Strategy**: You're unsure what level of test to write
- **Coverage Gaps**: You want to increase test coverage

## Inputs I Need From You

| Input                     | Why It's Needed                         |
| ------------------------- | --------------------------------------- |
| Feature spec / bug report | Defines what behavior to test           |
| Acceptance criteria       | Defines "done" for the test             |
| Test level preference     | Unit / Integration / E2E                |
| Environment needs         | Staging mocks, test accounts, seed data |
| Existing test context     | Related tests that already exist        |

## Workflow

### 1. Choose Test Level

| Level           | When to Use                                  | Location                 | Speed  |
| --------------- | -------------------------------------------- | ------------------------ | ------ |
| **Unit**        | Pure functions, utilities, reducers, hooks   | `*.test.ts` near source  | Fast   |
| **Integration** | Component + data layer, API contracts        | `*.test.tsx` near source | Medium |
| **E2E**         | Critical user flows, cross-screen navigation | `apps/mobile/e2e/`       | Slow   |

**Testing Pyramid Guidance:**

```
         /\
        /E2E\     <- Few: critical flows only
       /------\
      /Integr. \   <- Some: component behavior
     /----------\
    /   Unit     \  <- Many: pure logic
   /--------------\
```

### 2. Write Tests Where the Code Lives

```
apps/mobile/src/
  screens/
    TracksScreen.tsx
    TracksScreen.test.tsx    <- Integration test
  utils/
    formatDuration.ts
    formatDuration.test.ts   <- Unit test
  hooks/
    usePlayback.ts
    usePlayback.test.ts      <- Hook test

apps/mobile/e2e/
  auth.e2e.ts                <- E2E: login flow
  playback.e2e.ts            <- E2E: play track flow
```

### 3. Make Tests Deterministic

#### Avoid Flakiness Sources

| Flakiness Source | Solution                         |
| ---------------- | -------------------------------- |
| Real timers      | Use `jest.useFakeTimers()`       |
| Network calls    | Mock with `jest.mock()` or MSW   |
| Animations       | Disable or await completion      |
| Random data      | Use fixed seeds/fixtures         |
| Async timing     | Use proper `waitFor` / `findBy*` |

#### Use Stable Selectors (E2E)

```typescript
// apps/mobile/src/e2eIds.ts
export const e2eIds = {
  // Auth
  loginEmailInput: "auth-email-input",
  loginPasswordInput: "auth-password-input",
  loginSubmitButton: "auth-submit-button",

  // Playback
  playButton: "playback-play-button",
  pauseButton: "playback-pause-button",
  vinylRecord: "playback-vinyl",

  // Navigation
  navTabItems: "nav-tab-items",
  navTabSearch: "nav-tab-search",
};
```

```tsx
// In component
<Pressable testID={e2eIds.playButton} onPress={handlePlay}>
```

### 4. Unit Test Pattern

```typescript
// apps/mobile/src/utils/formatDuration.test.ts
import { formatDuration } from "./formatDuration";

describe("formatDuration", () => {
  it("formats seconds to mm:ss", () => {
    expect(formatDuration(65)).toBe("1:05");
  });

  it("handles zero", () => {
    expect(formatDuration(0)).toBe("0:00");
  });

  it("handles hours", () => {
    expect(formatDuration(3661)).toBe("1:01:01");
  });

  it("handles negative values gracefully", () => {
    expect(formatDuration(-1)).toBe("0:00");
  });
});
```

### 5. Integration Test Pattern

```typescript
// apps/mobile/src/screens/TracksScreen.test.tsx
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react-native';
import { TracksScreen } from './TracksScreen';
import { mockTracks } from '../__fixtures__/tracks';

// Mock the data layer
jest.mock('../hooks/useTracks', () => ({
  useTracks: () => ({
    tracks: mockTracks,
    loading: false,
    error: null,
  }),
}));

describe('TracksScreen', () => {
  it('renders track list', () => {
    render(<TracksScreen />);

    expect(screen.getByText(mockTracks[0].title)).toBeVisible();
    expect(screen.getByText(mockTracks[1].title)).toBeVisible();
  });

  it('plays track when tapped', async () => {
    const onPlay = jest.fn();
    render(<TracksScreen onPlay={onPlay} />);

    fireEvent.press(screen.getByText(mockTracks[0].title));

    await waitFor(() => {
      expect(onPlay).toHaveBeenCalledWith(mockTracks[0].id);
    });
  });

  it('shows loading state', () => {
    jest.mocked(useTracks).mockReturnValue({
      tracks: [],
      loading: true,
      error: null,
    });

    render(<TracksScreen />);

    expect(screen.getByTestId('loading-indicator')).toBeVisible();
  });
});
```

### 6. E2E Test Pattern (Detox)

```typescript
// apps/mobile/e2e/auth.e2e.ts
import { device, element, by, expect } from "detox";

describe("Authentication", () => {
  beforeAll(async () => {
    await device.launchApp({ newInstance: true });
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it("should login with valid credentials", async () => {
    // Enter credentials
    await element(by.id("auth-email-input")).typeText("test@example.com");
    await element(by.id("auth-password-input")).typeText("password123");

    // Submit
    await element(by.id("auth-submit-button")).tap();

    // Verify navigation to main screen
    await expect(element(by.id("nav-tab-items"))).toBeVisible();
  });

  it("should show error for invalid credentials", async () => {
    await element(by.id("auth-email-input")).typeText("wrong@example.com");
    await element(by.id("auth-password-input")).typeText("wrongpassword");
    await element(by.id("auth-submit-button")).tap();

    await expect(element(by.id("auth-error-message"))).toBeVisible();
  });

  it("should handle empty fields", async () => {
    await element(by.id("auth-submit-button")).tap();

    await expect(element(by.id("auth-email-error"))).toBeVisible();
  });
});
```

### 7. Run Tests Locally Before CI

```bash
# Unit/Integration tests
cd apps/mobile
bun run test

# Run specific test file
bun run test -- TracksScreen.test.tsx

# Run with coverage
bun run test -- --coverage

# E2E (iOS)
bun run mobile:build:ios:detox
bun run e2e:ios

# E2E (Android)
bun run mobile:build:android:detox
bun run e2e:android
```

### 8. Fix Flaky Tests

**Diagnosis Steps:**

1. Run test 10x locally: `for i in {1..10}; do bun run test -- <testfile>; done`
2. Check for timing dependencies (look for `setTimeout`, `setInterval`)
3. Check for animation waits
4. Check for network/async dependencies

**Common Fixes:**

```typescript
// Bad: relies on timing
await new Promise((resolve) => setTimeout(resolve, 1000));
expect(result).toBe(expected);

// Good: wait for condition
await waitFor(() => {
  expect(result).toBe(expected);
});
```

```typescript
// Bad: animation might not complete
fireEvent.press(button);
expect(screen.getByText("Done")).toBeVisible();

// Good: wait for animation to settle
fireEvent.press(button);
await waitFor(
  () => {
    expect(screen.getByText("Done")).toBeVisible();
  },
  { timeout: 2000 },
);
```

## Definition of Done

- [ ] Tests run locally in one command
- [ ] Tests are deterministic (pass 10/10 times)
- [ ] Assertions match acceptance criteria
- [ ] Flake risk assessed (timers, network, animations)
- [ ] Test IDs added for E2E selectors
- [ ] Fixtures centralized (not duplicated)
- [ ] CI passes

## Guardrails

- **DON'T** test implementation details - test behavior
- **DON'T** abuse snapshots for dynamic UI
- **DON'T** add `sleep` / hard waits - use proper async patterns
- **DON'T** skip tests without a comment explaining why
- **DON'T** mock everything - some integration is valuable
- **DO** keep tests focused (one behavior per test)
- **DO** use descriptive test names that explain the scenario

## Commands (Copy/Paste)

```bash
# Install dependencies
bun install

# Run all tests (Turborepo)
turbo run test

# Run mobile unit/integration tests
cd apps/mobile
bun run test
bun run test -- --watch
bun run test -- --coverage
bun run test -- TracksScreen.test.tsx

# Build for E2E
bun run mobile:build:ios:detox
bun run mobile:build:android:detox

# Run E2E tests
bun run e2e:ios
bun run e2e:android
bun run e2e:ios:failed  # Re-run failed tests

# Typecheck
turbo run typecheck
```

## Notes / Repo-Specific Tips

### Existing Test Setup

- **Jest** configured in `apps/mobile/package.json`
- **Detox** configured in `apps/mobile/detox.config.js`
- **E2E IDs** centralized in `apps/mobile/src/e2eIds.ts`

### Test Accounts

See `docs/spec.md` for E2E test credentials:

- `E2E_USER_A_EMAIL` / `E2E_USER_A_PASSWORD`
- `E2E_ADMIN_A_EMAIL` / `E2E_ADMIN_A_PASSWORD`

### Detox Tips

1. iOS Simulator must be booted before running
2. Android emulator must be running with ADB connected
3. Use `--reuse` flag to skip rebuild: `detox test -c ios.sim.debug --reuse`
4. Check `detox.config.js` for available configurations

### Fixture Organization

```
apps/mobile/src/
  __fixtures__/
    tracks.ts       # Mock track data
    users.ts        # Mock user data
    responses.ts    # Mock API responses
```

### Animation Testing

When testing components with Reanimated animations:

1. Animations run on UI thread, may need longer timeouts
2. Consider mocking `@jukebox/reanimated-motion` hooks in unit tests
3. For E2E, just wait for animation to complete

```typescript
// Mock animations in unit tests
jest.mock("@jukebox/reanimated-motion", () => ({
  usePressAnimation: () => ({
    animatedStyle: {},
    handlePressIn: jest.fn(),
    handlePressOut: jest.fn(),
  }),
}));
```
