# Bug Triage Template

Use this template when triaging bug reports.

---

## Bug Triage: [Bug Title]

### Report Information

- **Reporter:**
- **Date Reported:**
- **Platform:** iOS / Android / Both
- **App Version:**
- **Build Type:** Debug / Release

### Severity Assessment

| Factor      | Rating                                |
| ----------- | ------------------------------------- |
| User Impact | None / Low / Medium / High / Critical |
| Frequency   | Rare / Occasional / Frequent / Always |
| Workaround  | Yes / No                              |
| Data Loss   | Yes / No                              |
| Security    | Yes / No                              |

**Overall Priority:** P1 / P2 / P3 / P4

### Reproduction Status

- [ ] Reproduced locally
- [ ] Cannot reproduce - need more info
- [ ] Cannot reproduce - likely environment-specific
- [ ] Intermittent - reproduced X/10 times

### Required Information

- [ ] Stack trace provided
- [ ] Steps to reproduce provided
- [ ] Device/OS information provided
- [ ] Screenshots/video provided
- [ ] User account info (if relevant)

### Missing Information

Request from reporter:

-

### Classification

- [ ] Crash / Exception
- [ ] Logic / Behavior Bug
- [ ] UI / Visual Bug
- [ ] Performance Issue
- [ ] Data Issue
- [ ] Environment Issue

### Affected Area

- [ ] Authentication
- [ ] Navigation
- [ ] Playback
- [ ] Search
- [ ] Library
- [ ] Profile
- [ ] Settings
- [ ] Other: \_\_\_

### Initial Analysis

**Suspected Cause:**

**Files to Investigate:**

-

**Related Bugs/PRs:**

-

### Assignment

- **Owner:**
- **Target Fix:**
- **Blocked By:**

### Notes

---

## Quick Triage Decision Tree

```
Is it a crash?
├── Yes → P1 (if affects many users) or P2
└── No
    ├── Is core feature broken?
    │   ├── Yes → P1/P2
    │   └── No
    │       ├── Is there data loss?
    │       │   ├── Yes → P1
    │       │   └── No
    │       │       ├── Is there a workaround?
    │       │       │   ├── No → P2/P3
    │       │       │   └── Yes → P3/P4
    │       │       └──
    │       └──
    └──
```

## Priority Definitions

| Priority | Response Time | Fix Time    | Criteria                     |
| -------- | ------------- | ----------- | ---------------------------- |
| P1       | Immediate     | < 24h       | Crashes, data loss, security |
| P2       | < 4h          | < 1 week    | Core feature broken          |
| P3       | < 1 day       | Next sprint | Non-blocking bug             |
| P4       | Best effort   | Backlog     | Minor issues                 |
