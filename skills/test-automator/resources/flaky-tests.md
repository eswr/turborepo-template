# Flaky Tests Guide

How to identify, diagnose, and fix flaky tests in the Jukebox monorepo.

## What is a Flaky Test?

A test that sometimes passes and sometimes fails without any code changes. Flakiness erodes trust in CI and wastes developer time.

## Common Causes

### 1. Timing Dependencies

**Symptom:** Test passes locally but fails in CI (or vice versa)

**Cause:** Hardcoded timeouts or race conditions

```typescript
// FLAKY: Assumes operation completes in 100ms
await delay(100);
expect(result).toBe(expected);

// STABLE: Wait for actual condition
await waitFor(() => {
  expect(result).toBe(expected);
});
```

### 2. Animation Timing

**Symptom:** UI tests fail intermittently on assertions after interactions

**Cause:** Animation not complete when assertion runs

```typescript
// FLAKY: Animation may not be done
fireEvent.press(button);
expect(screen.getByText("Complete")).toBeVisible();

// STABLE: Wait for animation
fireEvent.press(button);
await waitFor(
  () => {
    expect(screen.getByText("Complete")).toBeVisible();
  },
  { timeout: 2000 },
);
```

### 3. Network Dependencies

**Symptom:** Tests fail with timeout errors or unexpected data

**Cause:** Tests hitting real network or mock not set up correctly

```typescript
// FLAKY: Real network call
const data = await fetchTracks();

// STABLE: Mocked response
jest.mock("./api", () => ({
  fetchTracks: jest.fn().mockResolvedValue(mockTracks),
}));
```

### 4. Shared State

**Symptom:** Tests pass individually but fail when run together

**Cause:** Tests modifying shared state without cleanup

```typescript
// FLAKY: Modifies global state
beforeAll(() => {
  globalState.user = testUser;
});

// STABLE: Clean up after each test
afterEach(() => {
  globalState.reset();
});
```

### 5. Date/Time Dependencies

**Symptom:** Tests fail at certain times of day or on certain dates

**Cause:** Tests depend on real time

```typescript
// FLAKY: Uses real date
const isExpired = checkExpiry(item);

// STABLE: Mock the clock
beforeEach(() => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date("2024-01-15"));
});

afterEach(() => {
  jest.useRealTimers();
});
```

### 6. Random/Non-Deterministic Data

**Symptom:** Test failures seem random, assertion values unexpected

**Cause:** Using `Math.random()` or UUIDs without seeding

```typescript
// FLAKY: Random ID
const id = generateId(); // Uses Math.random()
expect(result.id).toBeDefined();

// STABLE: Deterministic mock
jest.mock("./utils", () => ({
  generateId: () => "fixed-test-id",
}));
```

## Diagnosis Steps

### 1. Reproduce Locally

Run the test multiple times:

```bash
# Run test 10 times
for i in {1..10}; do
  bun run test -- path/to/test.ts && echo "PASS $i" || echo "FAIL $i"
done
```

### 2. Check for Timing Issues

Add verbose logging around suspect areas:

```typescript
console.log("Before action:", Date.now());
await performAction();
console.log("After action:", Date.now());
```

### 3. Isolate the Test

Run the single test in isolation:

```bash
bun run test -- --testNamePattern="specific test name"
```

Then run with other tests:

```bash
bun run test -- path/to/test.ts
```

If it passes alone but fails with others, look for shared state.

### 4. Check CI Environment

Compare CI vs local:

- CPU/memory differences
- Network latency
- Timezone differences
- Parallelization settings

## Fix Patterns

### Use `waitFor` Instead of Fixed Delays

```typescript
// Instead of:
await delay(500);
expect(screen.getByText("Loaded")).toBeVisible();

// Use:
await waitFor(
  () => {
    expect(screen.getByText("Loaded")).toBeVisible();
  },
  { timeout: 5000 },
);
```

### Use `findBy*` Instead of `getBy*` for Async

```typescript
// Instead of:
await waitFor(() => {
  expect(screen.getByText("Result")).toBeVisible();
});

// Use:
expect(await screen.findByText("Result")).toBeVisible();
```

### Mock Timers Properly

```typescript
describe("with fake timers", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("handles delayed operations", async () => {
    const callback = jest.fn();
    scheduleCallback(callback, 1000);

    jest.advanceTimersByTime(1000);

    expect(callback).toHaveBeenCalled();
  });
});
```

### Isolate Test State

```typescript
describe("UserService", () => {
  let service: UserService;

  beforeEach(() => {
    // Fresh instance for each test
    service = new UserService();
  });

  afterEach(() => {
    // Clean up
    service.dispose();
    jest.clearAllMocks();
  });
});
```

### Use Deterministic Fixtures

```typescript
// __fixtures__/tracks.ts
export const mockTracks = [
  {
    id: "track-1",
    title: "Test Track 1",
    duration: 180,
    // All fields explicitly defined
  },
  {
    id: "track-2",
    title: "Test Track 2",
    duration: 240,
  },
];
```

## E2E (Detox) Specific

### Synchronization Issues

```typescript
// FLAKY: Doesn't wait for app to be ready
await element(by.id("button")).tap();

// STABLE: Ensure element is visible first
await waitFor(element(by.id("button")))
  .toBeVisible()
  .withTimeout(5000);
await element(by.id("button")).tap();
```

### Animation Waits

```typescript
// Wait for animations to settle
await device
  .waitFor(element(by.id("animated-view")))
  .toBeVisible()
  .withTimeout(3000);
```

### Network Requests

```typescript
// Mock API responses for determinism
beforeAll(async () => {
  await device.launchApp({
    newInstance: true,
    launchArgs: { mockNetwork: true },
  });
});
```

## Flakiness Prevention Checklist

Before merging a new test:

- [ ] Test passes 10/10 runs locally
- [ ] No hardcoded `setTimeout` / `delay`
- [ ] Uses `waitFor` / `findBy*` for async
- [ ] Mocks external dependencies
- [ ] Cleans up state in `afterEach`
- [ ] Uses deterministic fixtures
- [ ] No dependency on real time
- [ ] No dependency on test execution order

## Quarantine Strategy

If a test is flaky and blocking CI:

1. Add `it.skip` with explanation:

```typescript
// TODO: Fix flaky test - see issue #123
it.skip("should handle edge case", async () => {
  // ...
});
```

2. File an issue with:
   - Failure rate (X/10 runs)
   - CI logs
   - Suspected cause
   - Reproduction steps

3. Fix within 1 sprint or delete the test
