---
name: security-auditor
version: 1.0.0
description: Audits authentication, authorization, secrets management, dependency vulnerabilities, and common mobile/web security issues for the Jukebox app.
triggers:
  - security
  - auth
  - authentication
  - authorization
  - secrets
  - vulnerability
  - audit
  - RLS
  - permissions
  - OWASP
  - CVE
owners:
  - "@security"
  - "@platform"
repo_paths:
  - apps/mobile
  - packages/*
  - supabase/migrations
---

# Security Auditor

Expert-level security auditing guidance for the Jukebox monorepo, covering mobile app security, API security, and infrastructure.

## When to Use This Skill

Activate this skill when:

- **Pre-Release Audits**: Before major releases
- **Auth Changes**: Adding/modifying authentication or authorization
- **Payment Features**: Any payment or billing functionality
- **File Uploads**: User-uploaded content handling
- **Admin Features**: Administrative or privileged operations
- **Incident Response**: After security reports or suspected breaches
- **Dependency Updates**: Updating dependencies with known CVEs

## Inputs I Need From You

| Input                   | Why It's Needed           |
| ----------------------- | ------------------------- |
| Architecture overview   | Understand attack surface |
| Auth provider details   | How users authenticate    |
| API surfaces            | What endpoints exist      |
| Secret locations        | Where secrets are stored  |
| Compliance requirements | PII, GDPR, etc.           |
| Recent changes          | Focus audit on new code   |

## Workflow

### 1. Quick Threat Model

Map the attack surface:

```
┌─────────────────────────────────────────────────────────────────┐
│                      THREAT MODEL                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Entry Points:                                                   │
│  ┌────────────┐    ┌────────────┐    ┌────────────┐            │
│  │ Mobile App │    │ API Server │    │ Webhooks   │            │
│  │ (RN/Expo)  │    │ (Supabase) │    │            │            │
│  └─────┬──────┘    └─────┬──────┘    └─────┬──────┘            │
│        │                 │                 │                    │
│  ┌─────▼─────────────────▼─────────────────▼─────┐              │
│  │              Trust Boundary                    │              │
│  └─────┬─────────────────┬─────────────────┬─────┘              │
│        │                 │                 │                    │
│  Assets:                                                        │
│  ┌────────────┐    ┌────────────┐    ┌────────────┐            │
│  │ Auth Tokens│    │ User Data  │    │ Media URLs │            │
│  │ API Keys   │    │ Playlists  │    │ Payments   │            │
│  └────────────┘    └────────────┘    └────────────┘            │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

**Key Questions:**

- Who can access what?
- What's the impact if X is compromised?
- Where are the trust boundaries?

### 2. Authentication & Authorization Audit

#### Client-Side (Mobile App)

| Check                        | Pass/Fail | Notes                             |
| ---------------------------- | --------- | --------------------------------- |
| Tokens stored securely       |           | Use SecureStore, not AsyncStorage |
| Tokens not logged            |           | Check console.log statements      |
| Auth state cleared on logout |           | All tokens, cached data           |
| Biometric auth if available  |           | Optional but recommended          |
| Session timeout configured   |           | Auto-logout after inactivity      |

```typescript
// INSECURE: Storing token in AsyncStorage
import AsyncStorage from "@react-native-async-storage/async-storage";
await AsyncStorage.setItem("authToken", token); // BAD

// SECURE: Use expo-secure-store
import * as SecureStore from "expo-secure-store";
await SecureStore.setItemAsync("authToken", token); // GOOD
```

#### Server-Side (Supabase)

| Check                        | Pass/Fail | Notes                                      |
| ---------------------------- | --------- | ------------------------------------------ |
| RLS enabled on all tables    |           | `ALTER TABLE x ENABLE ROW LEVEL SECURITY;` |
| RLS policies restrictive     |           | Default deny, explicit allow               |
| No IDOR vulnerabilities      |           | User can only access own data              |
| Service role key not exposed |           | Only on server, never in client            |
| anon key has minimal access  |           | Only public data                           |

```sql
-- Check RLS status
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public';

-- Example secure RLS policy
CREATE POLICY "Users can only read own tracks"
ON tracks FOR SELECT
USING (auth.uid() = user_id);

-- Example INSECURE policy (allows access to all)
CREATE POLICY "Anyone can read all tracks"
ON tracks FOR SELECT
USING (true); -- BAD: No restriction
```

### 3. Secrets & Storage Audit

#### Secrets Inventory

| Secret               | Location             | Rotation  | Notes                      |
| -------------------- | -------------------- | --------- | -------------------------- |
| Supabase anon key    | `.env`, secure in CI | N/A       | Public, but limited access |
| Supabase service key | CI secrets only      | Quarterly | Never in client code       |
| API keys (3rd party) | CI secrets           | As needed |                            |
| JWT secret           | Supabase managed     |           |                            |

#### Check for Leaked Secrets

```bash
# Search for potential secrets in codebase
grep -r "sk_live\|pk_live\|api_key\|apikey\|secret" --include="*.ts" --include="*.tsx" --include="*.js" .

# Check for hardcoded URLs with keys
grep -r "supabase.*key=" --include="*.ts" --include="*.tsx" .

# Check .env files aren't committed
git ls-files | grep -E "\.env$|\.env\.local$"
```

#### Secure Storage on Device

```typescript
// For sensitive data (tokens, keys)
import * as SecureStore from "expo-secure-store";

// For non-sensitive preferences
import AsyncStorage from "@react-native-async-storage/async-storage";

// NEVER store these in AsyncStorage:
// - Auth tokens
// - API keys
// - User passwords
// - Payment info
```

### 4. Dependency Audit

```bash
# Check for known vulnerabilities
bun pm audit

# Or with npm
npm audit

# Check outdated packages
bun outdated
```

#### Risk Assessment

| Severity | Action                         |
| -------- | ------------------------------ |
| Critical | Fix immediately, block release |
| High     | Fix before release             |
| Medium   | Fix within sprint              |
| Low      | Track in backlog               |

### 5. Transport & Content Security

#### HTTPS

- [ ] All API calls use HTTPS
- [ ] No HTTP fallback
- [ ] Certificate pinning (optional, for high-security apps)

```typescript
// Check for HTTP usage
// Search codebase for "http://" URLs
grep -r "http://" --include="*.ts" --include="*.tsx" apps/mobile/
```

#### Input Validation

```typescript
// INSECURE: No validation
const search = userInput;
await supabase.from("tracks").select().ilike("title", `%${search}%`);

// SECURE: Sanitized input
const sanitized = userInput.replace(/[%_]/g, "\\$&"); // Escape SQL wildcards
await supabase.from("tracks").select().ilike("title", `%${sanitized}%`);
```

#### Deep Link Validation

```typescript
// Using @jukebox/navigation-contracts
import { parseDeepLink, validateParams } from "@jukebox/navigation-contracts";

const parsed = parseDeepLink(incomingUrl);
if (parsed) {
  const validation = validateParams(parsed.screen, parsed.params);
  if (!validation.valid) {
    // Reject malformed deep link
    console.error("Invalid deep link params", validation.errors);
    return;
  }
  // Safe to navigate
}
```

### 6. Mobile-Specific Security

#### React Native / Expo

| Check                     | Status | Notes                      |
| ------------------------- | ------ | -------------------------- |
| Hermes enabled            |        | Bytecode harder to reverse |
| Debug disabled in release |        | `__DEV__` checks           |
| Console.log stripped      |        | Use babel plugin           |
| ProGuard/R8 (Android)     |        | Code obfuscation           |

#### Sensitive Data Handling

```typescript
// INSECURE: Logging sensitive data
console.log("User:", user); // May include PII

// SECURE: Log only IDs
console.log("User action", { userId: user.id, action: "login" });
```

### 7. Generate Security Report

```markdown
## Security Audit Report

**Date:** YYYY-MM-DD
**Auditor:** @username
**Scope:** [What was audited]

### Summary

- Critical: X
- High: X
- Medium: X
- Low: X

### Findings

#### [CRITICAL] Finding Title

**Location:** `path/to/file.ts:42`
**Description:** What's wrong
**Impact:** What could happen
**Remediation:** How to fix
**Status:** Open / In Progress / Fixed

#### [HIGH] Finding Title

...

### Recommendations

1. Immediate actions
2. Short-term improvements
3. Long-term improvements

### Pass/Fail Checklist

- [x] RLS enabled on all tables
- [x] Secrets not in codebase
- [ ] Dependency vulnerabilities addressed
- [x] Auth tokens stored securely
```

## Security Checklist

### Pre-Release Checklist

- [ ] No secrets in codebase (`grep` check)
- [ ] Dependencies audited (`bun pm audit`)
- [ ] RLS policies reviewed
- [ ] Auth flows tested (login, logout, session expiry)
- [ ] Error messages don't leak info
- [ ] Logging doesn't include PII
- [ ] Debug code removed
- [ ] HTTPS only

### Auth Flow Checklist

- [ ] Password requirements enforced
- [ ] Rate limiting on login
- [ ] Session timeout configured
- [ ] Logout clears all tokens
- [ ] Refresh token rotation
- [ ] Failed login attempts logged

### Data Access Checklist

- [ ] Users can only access own data
- [ ] Admin actions require admin role
- [ ] Sensitive operations require re-auth
- [ ] Data deletion is complete

## Definition of Done

- [ ] Threat model documented
- [ ] All critical/high findings have remediation plan
- [ ] Findings ranked by severity
- [ ] Each finding has clear remediation steps
- [ ] Owners assigned to critical items
- [ ] Follow-up audit scheduled

## Guardrails

- **DON'T** propose security through obscurity
- **DON'T** disable security for convenience
- **DON'T** store secrets in code or logs
- **DON'T** trust client-side validation alone
- **DON'T** skip RLS policies "for performance"
- **DO** assume client code can be reverse-engineered
- **DO** validate all inputs server-side
- **DO** use principle of least privilege
- **DO** log security events (login, logout, access denied)

## Commands (Copy/Paste)

```bash
# Check for secrets in code
grep -r "password\|secret\|api_key\|apikey\|token" \
  --include="*.ts" --include="*.tsx" --include="*.js" \
  --exclude-dir=node_modules .

# Check for committed .env files
git ls-files | grep -E "\.env"

# Dependency audit
bun pm audit

# Check RLS status (requires psql access)
psql $DATABASE_URL -c "SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname = 'public';"

# Search for HTTP URLs
grep -r "http://" --include="*.ts" --include="*.tsx" apps/mobile/

# Check for console.log with sensitive data patterns
grep -r "console.log.*password\|console.log.*token\|console.log.*email" \
  --include="*.ts" --include="*.tsx" apps/mobile/

# Lint and typecheck
turbo run lint
turbo run typecheck
```

## Notes / Repo-Specific Tips

### Jukebox Security Context

**Supabase RLS:**

- Check `supabase/migrations/` for RLS policies
- Every table should have RLS enabled
- Policies should use `auth.uid()` for user scoping

**Auth Flow:**

- Supabase Auth handles tokens
- Check token storage in `apps/mobile/src/effect/runtime.tsx`
- Ensure logout clears all cached user data

**Deep Links:**

- Validated via `@jukebox/navigation-contracts`
- Never trust params from external sources
- Validate before navigating

### Common Vulnerabilities in RN Apps

1. **Insecure Storage** - Using AsyncStorage for tokens
2. **Logging Sensitive Data** - Console.log in production
3. **Missing Input Validation** - SQL injection via search
4. **IDOR** - Accessing other users' data via ID manipulation
5. **Missing Auth Checks** - Client-side only authorization
6. **Hardcoded Secrets** - API keys in source code

### Security Resources

- [OWASP Mobile Top 10](https://owasp.org/www-project-mobile-top-10/)
- [React Native Security Best Practices](https://reactnative.dev/docs/security)
- [Supabase Security](https://supabase.com/docs/guides/auth/row-level-security)
