# Testing Pyramid

Guide for choosing the right test level in the Jukebox monorepo.

## The Pyramid

```
              /\
             /  \
            / E2E \        <- Few: Critical user journeys
           /-------\           (5-10 tests)
          /         \
         / Integration \   <- Some: Component + data interaction
        /---------------\      (50-100 tests)
       /                 \
      /       Unit        \ <- Many: Pure logic, utilities
     /-----------------------\   (200+ tests)
```

## When to Use Each Level

### Unit Tests

**Test these with unit tests:**

- Pure functions (no side effects)
- Utility functions (`formatDuration`, `parseDeepLink`)
- Reducers / state logic
- Hooks (with `@testing-library/react-hooks`)
- Validators (`validateParams`)
- Transformers (token transformers)

**Characteristics:**

- No external dependencies
- Runs in milliseconds
- Test many edge cases
- Easy to write and maintain

**Example:**

```typescript
// formatDuration.test.ts
describe("formatDuration", () => {
  test.each([
    [0, "0:00"],
    [59, "0:59"],
    [60, "1:00"],
    [3661, "1:01:01"],
  ])("formatDuration(%i) = %s", (input, expected) => {
    expect(formatDuration(input)).toBe(expected);
  });
});
```

### Integration Tests

**Test these with integration tests:**

- React components with state
- Components that fetch data
- Components with complex user interaction
- API contract verification
- Component + hook combinations

**Characteristics:**

- May mock external services (network, storage)
- Runs in seconds
- Tests component behavior, not implementation
- Uses React Testing Library

**Example:**

```typescript
// TracksScreen.test.tsx
describe('TracksScreen', () => {
  it('displays tracks from API', async () => {
    // Mock the API response
    server.use(
      rest.get('/api/tracks', (req, res, ctx) => {
        return res(ctx.json(mockTracks));
      })
    );

    render(<TracksScreen />);

    await waitFor(() => {
      expect(screen.getByText('Track Title')).toBeVisible();
    });
  });
});
```

### E2E Tests

**Test these with E2E tests:**

- Critical user journeys (auth, checkout, playback)
- Cross-screen navigation flows
- Real device behavior
- Production-like scenarios

**Characteristics:**

- Runs against real app (simulator/device)
- Slowest (minutes per test)
- Most expensive to maintain
- Only test critical paths

**Example:**

```typescript
// auth.e2e.ts
describe("User Authentication", () => {
  it("completes full login flow", async () => {
    await element(by.id("login-email")).typeText("user@test.com");
    await element(by.id("login-password")).typeText("password");
    await element(by.id("login-submit")).tap();
    await expect(element(by.id("home-screen"))).toBeVisible();
  });
});
```

## Decision Matrix

| Question                    | Unit   | Integration | E2E  |
| --------------------------- | ------ | ----------- | ---- |
| Does it have side effects?  | No     | Maybe       | Yes  |
| Does it interact with UI?   | No     | Yes         | Yes  |
| Does it need real device?   | No     | No          | Yes  |
| Is it a critical user flow? | N/A    | Maybe       | Yes  |
| How many edge cases?        | Many   | Some        | Few  |
| How fast should it run?     | <100ms | <5s         | <60s |

## Anti-Patterns

### Too Many E2E Tests

```
// BAD: Testing validation logic in E2E
it('shows error for invalid email', async () => {
  await element(by.id('email')).typeText('notanemail');
  await element(by.id('submit')).tap();
  await expect(element(by.id('error'))).toHaveText('Invalid email');
});

// GOOD: Test validation in unit test
test('validateEmail returns error for invalid email', () => {
  expect(validateEmail('notanemail')).toEqual({ valid: false, error: 'Invalid email' });
});
```

### Testing Implementation Details

```typescript
// BAD: Testing internal state
it('sets loading to true', () => {
  const { result } = renderHook(() => useData());
  expect(result.current.loading).toBe(true);
});

// GOOD: Testing behavior
it('shows loading indicator while fetching', async () => {
  render(<DataScreen />);
  expect(screen.getByTestId('loading')).toBeVisible();
  await waitFor(() => {
    expect(screen.queryByTestId('loading')).toBeNull();
  });
});
```

### Snapshot Abuse

```typescript
// BAD: Snapshot of dynamic content
it('renders correctly', () => {
  const tree = render(<UserProfile user={user} />).toJSON();
  expect(tree).toMatchSnapshot(); // Will break on any change
});

// GOOD: Assert specific behavior
it('displays user name', () => {
  render(<UserProfile user={user} />);
  expect(screen.getByText(user.name)).toBeVisible();
});
```

## Coverage Guidelines

| Area              | Target         | Priority |
| ----------------- | -------------- | -------- |
| Utilities/helpers | 90%+           | High     |
| Hooks             | 80%+           | High     |
| Components        | 70%+           | Medium   |
| Screens           | 60%+           | Medium   |
| E2E flows         | Critical paths | High     |

Focus coverage on:

1. Business logic
2. Error handling
3. Edge cases
4. User-facing behavior
