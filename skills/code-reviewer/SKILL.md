---
name: code-reviewer
version: 1.0.0
description: Reviews diffs for correctness, readability, architecture fit, test coverage, and regression risk across the Jukebox monorepo.
triggers:
  - review
  - PR
  - pull request
  - diff
  - code quality
  - architecture
  - refactor
  - merge
owners:
  - "@eng-leads"
  - "@mobile-team"
repo_paths:
  - apps/mobile
  - packages/*
---

# Code Reviewer

Expert-level code review guidance for the Jukebox monorepo. Reviews focus on correctness, maintainability, performance, and security.

## When to Use This Skill

Activate this skill when:

- **PR Review**: Before merging any pull request
- **High-Risk Changes**: Auth, payments, data access, playback logic
- **Refactors**: Architectural changes or large refactors
- **New Contributors**: Code from developers new to the codebase
- **Confidence Check**: When code "works" but you want a second opinion

## Inputs I Need From You

| Input                | Why It's Needed         |
| -------------------- | ----------------------- |
| PR link or diff      | The code to review      |
| Context / motivation | Why this change exists  |
| Risk areas           | What might break        |
| Screenshots/video    | For UI changes          |
| Related issues       | Linked bugs or features |

## Workflow

### 1. Understand the Intent

Before looking at code, understand:

- **What problem is solved?**
- **What is NOT in scope?** (prevent scope creep in review)
- **What are the acceptance criteria?**
- **Is there a design doc or spec?**

### 2. Review for Correctness

Check for bugs and logical errors:

| Check               | Questions to Ask                              |
| ------------------- | --------------------------------------------- |
| Edge cases          | Empty arrays? Null/undefined? Zero? Negative? |
| Error handling      | What if the API fails? Network timeout?       |
| Async ordering      | Race conditions? Missing await?               |
| Boundary conditions | Off-by-one? First/last item?                  |
| State transitions   | Can we get into invalid states?               |
| Timezone/locale     | Does date handling work globally?             |

```typescript
// Example: Missing edge case
function getFirstTrack(tracks: Track[]) {
  return tracks[0].title; // Crashes if tracks is empty!
}

// Suggested fix
function getFirstTrack(tracks: Track[]) {
  return tracks[0]?.title ?? "No tracks";
}
```

### 3. Review for Architecture Fit

Check alignment with repo patterns:

| Area             | Jukebox Pattern                                        |
| ---------------- | ------------------------------------------------------ |
| Folder structure | Screens in `screens/`, hooks in `hooks/`, etc.         |
| State management | Effect-TS for backend, React hooks for UI              |
| Styling          | Design tokens from `@jukebox/ui`, no hardcoded colors  |
| Animations       | `@jukebox/reanimated-motion` presets                   |
| Navigation       | `@jukebox/navigation-contracts` for screen definitions |
| Testing          | testIDs for E2E, Jest for unit/integration             |

**Red flags:**

- New patterns that diverge from existing code without justification
- Copy-pasted code that should be abstracted
- God components (too many responsibilities)
- Tight coupling between unrelated modules

### 4. Review for Performance

| Check            | Warning Signs                                     |
| ---------------- | ------------------------------------------------- |
| Re-renders       | Inline objects/functions in render, missing memo  |
| List performance | Using ScrollView + map instead of FlatList        |
| Animations       | Using Animated API instead of Reanimated worklets |
| Bundle size      | Large new dependencies, un-tree-shaken imports    |
| Network          | N+1 queries, missing caching, large payloads      |

```typescript
// Performance anti-pattern: inline object in render
<Button style={{ marginTop: 10 }} />

// Better: defined outside or memoized
const styles = StyleSheet.create({ button: { marginTop: 10 } });
<Button style={styles.button} />
```

### 5. Review for Test Coverage

| Change Type          | Expected Tests                                 |
| -------------------- | ---------------------------------------------- |
| New utility function | Unit tests with edge cases                     |
| New component        | Integration tests for behavior                 |
| New screen           | Integration + E2E for critical flow            |
| Bug fix              | Regression test that would have caught the bug |
| API change           | Contract tests                                 |

**Questions:**

- Are new code paths tested?
- Do tests cover the failure modes?
- Are test IDs added for E2E selectors?

### 6. Security & Privacy Quick Scan

| Check            | What to Look For                                       |
| ---------------- | ------------------------------------------------------ |
| Auth             | Is authorization checked server-side, not just client? |
| Secrets          | No API keys, tokens, passwords in code                 |
| Logging          | No PII (emails, names, IDs) in logs                    |
| Input validation | Sanitized inputs, no SQL injection, no XSS             |
| Data exposure    | Only necessary fields returned from API                |

```typescript
// Security anti-pattern: logging sensitive data
console.log("User logged in:", { email, password }); // NEVER log passwords!

// Better
console.log("User logged in:", { userId: user.id });
```

### 7. Provide Actionable Feedback

Structure your review:

#### Must Fix (Blocking)

- Bugs that will cause crashes or data loss
- Security vulnerabilities
- Breaking changes to public APIs
- Missing required tests for high-risk code

#### Should Fix (Non-Blocking)

- Performance improvements
- Code clarity improvements
- Minor edge cases
- Test coverage gaps for low-risk code

#### Nice to Have (Optional)

- Style preferences
- Alternative approaches to consider
- Future refactoring suggestions

**Good feedback format:**

````markdown
**[Must Fix]** Missing null check on line 42

The `tracks` array might be empty, causing a crash on `tracks[0].title`.

Suggested fix:
\```typescript
const firstTitle = tracks[0]?.title ?? 'No tracks';
\```
````

## Review Checklist Template

```markdown
## Code Review: [PR Title]

### Summary

[1-2 sentence summary of what this PR does]

### Review Status: [ ] Approved / [ ] Changes Requested

### Correctness

- [ ] Logic is sound
- [ ] Edge cases handled
- [ ] Error handling appropriate
- [ ] No race conditions

### Architecture

- [ ] Follows repo patterns
- [ ] No unnecessary coupling
- [ ] Appropriate abstraction level

### Performance

- [ ] No re-render issues
- [ ] Lists virtualized
- [ ] Animations on UI thread

### Tests

- [ ] New code is tested
- [ ] Edge cases covered
- [ ] Test IDs for E2E

### Security

- [ ] Auth checks server-side
- [ ] No secrets in code
- [ ] No PII in logs

### Must Fix

- [ item ]

### Should Fix

- [ item ]

### Nice to Have

- [ item ]
```

## Definition of Done

A complete review includes:

- [ ] Summary of what the PR does
- [ ] Approval status: Approve / Request Changes
- [ ] Top 3 risks identified (if any)
- [ ] Blocking issues clearly marked
- [ ] Suggested fixes for blocking issues
- [ ] All checklist items addressed

## Guardrails

- **DON'T** request refactors unless they materially reduce risk
- **DON'T** enforce personal style preferences as blocking
- **DON'T** review in one giant comment - comment inline where relevant
- **DON'T** approve without actually reading the code
- **DO** acknowledge what's done well
- **DO** explain the "why" behind suggestions
- **DO** offer to pair if the feedback is complex

## Commands (Copy/Paste)

```bash
# Fetch PR branch locally
git fetch origin pull/123/head:pr-123
git checkout pr-123

# Run quality checks
turbo run lint
turbo run typecheck
turbo run test

# Check for type errors in changed files
git diff main --name-only | xargs -I{} tsc --noEmit {}

# Run design system linter
cd packages/design-system-linter
bun run lint -i "apps/mobile/src/**/*.tsx"
```

## Notes / Repo-Specific Tips

### Jukebox Code Patterns

**Navigation:**

- Screen contracts in `@jukebox/navigation-contracts`
- Param validation at runtime in development
- Deep links follow `/entity/:id` pattern

**Styling:**

- Tokens from `packages/ui/src/tokens/`
- No hardcoded colors (use `colors.primary[500]`)
- Spacing from scale (4, 8, 12, 16, 24, 32)

**Animations:**

- Always use Reanimated worklets
- Preset hooks from `@jukebox/reanimated-motion`
- No JS thread work during animations

**Testing:**

- Test IDs centralized in `apps/mobile/src/e2eIds.ts`
- E2E tests in `apps/mobile/e2e/`
- Minimum 44px touch targets

### Common Review Findings

1. **Missing testID** on interactive elements
2. **Hardcoded colors** instead of tokens
3. **Inline styles** causing re-renders
4. **Missing loading/error states** in async UI
5. **Overly permissive TypeScript** (any, type assertions)
6. **Missing null checks** on optional data
7. **Console.log left in code** (should be removed or proper logging)

### PR Size Guidelines

| Lines Changed | Guidance                                 |
| ------------- | ---------------------------------------- |
| < 100         | Easy to review thoroughly                |
| 100-300       | Reasonable, may need focused review      |
| 300-500       | Consider splitting if possible           |
| > 500         | Request smaller PRs for effective review |
