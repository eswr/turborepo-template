# Code Review Checklist

Quick reference checklist for reviewing PRs in the Jukebox monorepo.

## Before Starting

- [ ] Read PR description and linked issues
- [ ] Understand the goal (what problem is solved?)
- [ ] Check PR size (request split if > 500 lines)
- [ ] Note any screenshots/videos for UI changes

## Correctness

### Logic

- [ ] Code does what it claims to do
- [ ] Business logic is correct
- [ ] No obvious bugs

### Edge Cases

- [ ] Empty arrays/objects handled
- [ ] Null/undefined handled
- [ ] Zero/negative numbers handled
- [ ] First/last item edge cases
- [ ] Large inputs handled

### Error Handling

- [ ] API errors caught and handled
- [ ] User-friendly error messages
- [ ] Errors don't crash the app
- [ ] Errors are logged appropriately

### Async Code

- [ ] Promises awaited correctly
- [ ] No race conditions
- [ ] Loading states shown
- [ ] Cleanup on unmount

## Architecture

### Patterns

- [ ] Follows existing code patterns
- [ ] Files in correct locations
- [ ] Naming consistent with codebase
- [ ] No copy-paste code (DRY)

### Separation of Concerns

- [ ] Components not doing too much
- [ ] Business logic separated from UI
- [ ] API calls in appropriate layer
- [ ] No tight coupling

### TypeScript

- [ ] Types are accurate
- [ ] No `any` unless justified
- [ ] No unnecessary type assertions
- [ ] Interfaces for complex objects

## Performance

### React/RN Specific

- [ ] No inline objects in render
- [ ] Callbacks memoized (useCallback)
- [ ] Expensive values memoized (useMemo)
- [ ] List items wrapped in React.memo
- [ ] FlatList used for long lists

### Animations

- [ ] Using Reanimated (not Animated)
- [ ] Animations run on UI thread
- [ ] useSharedValue for animated values
- [ ] No JS thread work in animations

### Network

- [ ] No N+1 queries
- [ ] Appropriate caching
- [ ] Minimal payload sizes
- [ ] Batched requests where possible

## Tests

### Coverage

- [ ] New code has tests
- [ ] Edge cases tested
- [ ] Error paths tested
- [ ] Regression test for bug fixes

### Quality

- [ ] Tests are not flaky
- [ ] Tests are readable
- [ ] Tests don't test implementation details
- [ ] Appropriate test level (unit/integration/E2E)

### E2E

- [ ] testIDs added for interactive elements
- [ ] IDs follow naming convention
- [ ] Critical flows have E2E coverage

## Security

### Auth & Access

- [ ] Authorization checked server-side
- [ ] No IDOR vulnerabilities
- [ ] Sensitive operations require auth
- [ ] RLS policies correct (if Supabase)

### Data Handling

- [ ] No secrets in code
- [ ] No PII in logs
- [ ] Input validated/sanitized
- [ ] Secure storage for sensitive data

### Dependencies

- [ ] New deps are necessary
- [ ] Deps have good security record
- [ ] No known vulnerabilities

## Design System (UI Changes)

### Tokens

- [ ] Colors from token scale
- [ ] Spacing from token scale
- [ ] Typography from token scale
- [ ] No hardcoded values

### Components

- [ ] Using design system components
- [ ] Consistent with existing UI
- [ ] Accessible (touch targets, contrast)
- [ ] Loading/error/empty states

### Animations

- [ ] Using @jukebox/reanimated-motion
- [ ] Consistent with app feel
- [ ] Not distracting

## Documentation

- [ ] Complex code has comments
- [ ] Public functions documented
- [ ] README updated if needed
- [ ] Breaking changes noted

## Final Checks

- [ ] No console.log left in code
- [ ] No commented-out code
- [ ] No TODOs without tickets
- [ ] TypeScript compiles (`turbo run typecheck`)
- [ ] Linting passes (`turbo run lint`)
- [ ] Tests pass (`turbo run test`)

## Review Outcome

- [ ] **Approve** - Good to merge
- [ ] **Request Changes** - Must fix blocking issues
- [ ] **Comment** - Questions/suggestions only
