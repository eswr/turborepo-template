# Threat Model Template

Use this template to document the threat model for the Jukebox app.

---

## System Overview

### Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         JUKEBOX SYSTEM                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   ┌──────────────┐                                              │
│   │   Mobile     │                                              │
│   │   App (RN)   │◄────────────────────────────────────────┐    │
│   └──────┬───────┘                                         │    │
│          │ HTTPS                                           │    │
│          ▼                                                 │    │
│   ┌──────────────┐         ┌──────────────┐              │    │
│   │   Supabase   │◄───────►│   Postgres   │              │    │
│   │   Edge API   │         │   Database   │              │    │
│   └──────┬───────┘         └──────────────┘              │    │
│          │                        │                       │    │
│          │                        │ RLS Policies          │    │
│          │                        ▼                       │    │
│          │                 ┌──────────────┐              │    │
│          │                 │   Storage    │              │    │
│          │                 │   (Media)    │──────────────┘    │
│          │                 └──────────────┘                    │
│          │                                                      │
│          ▼                                                      │
│   ┌──────────────┐         ┌──────────────┐                    │
│   │   Auth       │         │   3rd Party  │                    │
│   │   Service    │         │   APIs       │                    │
│   └──────────────┘         └──────────────┘                    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Components

| Component  | Technology              | Purpose        |
| ---------- | ----------------------- | -------------- |
| Mobile App | React Native / Expo     | User interface |
| API Layer  | Supabase Edge Functions | Business logic |
| Database   | PostgreSQL              | Data storage   |
| Auth       | Supabase Auth           | Authentication |
| Storage    | Supabase Storage        | Media files    |

## Trust Boundaries

### Boundary 1: Mobile App ↔ API

- **Trust Level:** Untrusted → Trusted
- **Data Crossing:** Auth tokens, user input, API requests
- **Validation Required:** All input, auth tokens

### Boundary 2: API ↔ Database

- **Trust Level:** Trusted → Trusted (but isolated)
- **Data Crossing:** SQL queries, results
- **Validation Required:** RLS policies enforce access control

### Boundary 3: App ↔ External APIs

- **Trust Level:** Untrusted → External
- **Data Crossing:** API keys, user data
- **Validation Required:** Response validation, rate limiting

## Assets

### High Value Assets

| Asset            | Description              | Impact if Compromised |
| ---------------- | ------------------------ | --------------------- |
| Auth Tokens      | User session credentials | Account takeover      |
| User Credentials | Email/password           | Account takeover      |
| User Data        | Profiles, preferences    | Privacy violation     |
| Payment Info     | If applicable            | Financial loss        |
| API Keys         | 3rd party service keys   | Service abuse         |

### Medium Value Assets

| Asset             | Description          | Impact if Compromised |
| ----------------- | -------------------- | --------------------- |
| Playlists         | User-created content | Data loss             |
| Listening History | User activity        | Privacy violation     |
| Search History    | User queries         | Privacy violation     |

## Threat Actors

| Actor          | Motivation            | Capability |
| -------------- | --------------------- | ---------- |
| Script Kiddie  | Curiosity, mischief   | Low        |
| Malicious User | Data theft, abuse     | Medium     |
| Competitor     | Business intelligence | Medium     |
| Cybercriminal  | Financial gain        | High       |
| Nation State   | Surveillance          | Very High  |

## STRIDE Analysis

### Spoofing (Identity)

| Threat            | Likelihood | Impact | Mitigation                     |
| ----------------- | ---------- | ------ | ------------------------------ |
| Stolen auth token | Medium     | High   | Secure storage, token rotation |
| Phishing          | Medium     | High   | User education, 2FA            |
| Fake deep links   | Low        | Medium | Link validation                |

### Tampering (Data)

| Threat                  | Likelihood | Impact | Mitigation             |
| ----------------------- | ---------- | ------ | ---------------------- |
| Modified API requests   | Medium     | Medium | Server-side validation |
| Local storage tampering | Low        | Low    | Validate on use        |
| Man-in-the-middle       | Low        | High   | HTTPS, cert pinning    |

### Repudiation (Actions)

| Threat               | Likelihood | Impact | Mitigation    |
| -------------------- | ---------- | ------ | ------------- |
| Deny payment         | Low        | Medium | Audit logging |
| Deny account actions | Low        | Low    | Audit logging |

### Information Disclosure

| Threat                 | Likelihood | Impact | Mitigation       |
| ---------------------- | ---------- | ------ | ---------------- |
| PII in logs            | Medium     | High   | Log sanitization |
| Verbose error messages | Medium     | Low    | Generic errors   |
| IDOR                   | Medium     | High   | RLS policies     |

### Denial of Service

| Threat              | Likelihood | Impact | Mitigation         |
| ------------------- | ---------- | ------ | ------------------ |
| API abuse           | Medium     | Medium | Rate limiting      |
| Resource exhaustion | Low        | Medium | Quotas, monitoring |

### Elevation of Privilege

| Threat            | Likelihood | Impact   | Mitigation      |
| ----------------- | ---------- | -------- | --------------- |
| Admin access      | Low        | Critical | Role validation |
| Other user's data | Medium     | High     | RLS policies    |

## Risk Matrix

```
Impact
   ▲
   │ Critical │  [Admin    │  [Account  │
   │          │  Access]   │  Takeover] │
   │──────────┼────────────┼────────────┤
   │ High     │  [IDOR]    │  [Token    │
   │          │            │  Theft]    │
   │──────────┼────────────┼────────────┤
   │ Medium   │  [Verbose  │  [API      │
   │          │  Errors]   │  Abuse]    │
   │──────────┼────────────┼────────────┤
   │ Low      │  [Local    │            │
   │          │  Tamper]   │            │
   └──────────┴────────────┴────────────►
              Low        Medium      High
                     Likelihood
```

## Mitigation Summary

### Implemented

- [x] HTTPS everywhere
- [x] Supabase Auth for authentication
- [x] RLS policies on all tables
- [x] Secure token storage (SecureStore)
- [x] Input validation (navigation contracts)

### Planned

- [ ] Rate limiting on auth endpoints
- [ ] 2FA option for users
- [ ] Audit logging for sensitive actions
- [ ] Certificate pinning (evaluate)

### Accepted Risks

- API keys in mobile app (obfuscated, limited access)
- Debug builds without ProGuard (dev only)

## Review Schedule

- Full threat model review: Annually
- After major architecture changes
- After security incidents
