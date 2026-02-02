# Pull Request Template

Use this template when creating PRs in the Jukebox repo.

---

## Description

<!-- What does this PR do? Why is this change needed? -->

## Type of Change

- [ ] Bug fix (non-breaking change fixing an issue)
- [ ] New feature (non-breaking change adding functionality)
- [ ] Breaking change (fix or feature causing existing functionality to change)
- [ ] Refactor (no functional changes)
- [ ] Documentation update
- [ ] Test addition/update

## Related Issues

<!-- Link to related issues: Fixes #123, Relates to #456 -->

## Screenshots/Videos

<!-- For UI changes, add screenshots or videos -->

## Testing Done

<!-- How did you test this? -->

- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] E2E tests added/updated
- [ ] Manual testing performed

### Manual Testing Steps

1. <!-- Step 1 -->
2. <!-- Step 2 -->
3. <!-- Step 3 -->

## Checklist

### Code Quality

- [ ] My code follows the project's style guidelines
- [ ] I have performed a self-review of my code
- [ ] I have commented complex code where necessary
- [ ] My changes generate no new warnings

### TypeScript

- [ ] TypeScript compiles without errors (`turbo run typecheck`)
- [ ] No `any` types unless justified

### Testing

- [ ] I have added tests that prove my fix/feature works
- [ ] New and existing unit tests pass locally
- [ ] E2E test IDs added for new interactive elements

### Design System (UI Changes)

- [ ] Using design tokens (no hardcoded colors/spacing)
- [ ] Using `@jukebox/reanimated-motion` for animations
- [ ] Design system linter passes

### Security

- [ ] No secrets or credentials in code
- [ ] No PII in logs
- [ ] Authorization checked server-side

## Risk Assessment

### What could break?

<!-- List areas that might be affected by this change -->

### Rollback Plan

<!-- How can this be rolled back if issues arise? -->

## Additional Notes

<!-- Any other context for reviewers -->

---

## Reviewer Guide

### Key Areas to Review

1. <!-- Point reviewer to specific areas -->
2. <!-- Highlight tricky logic -->
3. <!-- Note any trade-offs made -->

### Files to Focus On

- `path/to/important/file.ts` - <!-- Why this file is important -->
