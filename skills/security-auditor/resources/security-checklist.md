# Security Checklist

Comprehensive security checklist for the Jukebox app.

## Authentication

### User Authentication

- [ ] Password minimum length enforced (8+ characters)
- [ ] Password complexity requirements (if any)
- [ ] Rate limiting on login attempts
- [ ] Account lockout after failed attempts
- [ ] Secure password reset flow
- [ ] Email verification required

### Session Management

- [ ] Session timeout configured
- [ ] Session invalidation on logout
- [ ] Session invalidation on password change
- [ ] Secure session storage (not localStorage/AsyncStorage)
- [ ] Token refresh mechanism
- [ ] Refresh token rotation

### Multi-Factor Authentication

- [ ] 2FA option available (if required)
- [ ] Backup codes for 2FA recovery
- [ ] Remember device option (secure implementation)

## Authorization

### Access Control

- [ ] Default deny policy
- [ ] Principle of least privilege
- [ ] Role-based access control (if needed)
- [ ] Server-side authorization checks
- [ ] No client-only authorization

### Supabase RLS

- [ ] RLS enabled on ALL tables
- [ ] Policies use `auth.uid()` for user scoping
- [ ] No overly permissive policies (e.g., `USING (true)`)
- [ ] Service role key NEVER in client code
- [ ] Tested with different user contexts

### API Security

- [ ] Endpoints require authentication (where needed)
- [ ] Authorization checked for each request
- [ ] No IDOR vulnerabilities
- [ ] Rate limiting on sensitive endpoints

## Data Protection

### Sensitive Data Handling

- [ ] PII encrypted at rest
- [ ] PII encrypted in transit (HTTPS)
- [ ] Minimal PII collection
- [ ] Data retention policy defined
- [ ] Right to deletion implemented (GDPR)

### Secrets Management

- [ ] No secrets in source code
- [ ] No secrets in logs
- [ ] Secrets in environment variables / secret manager
- [ ] Different secrets per environment
- [ ] Secret rotation procedure defined

### Storage Security

- [ ] Sensitive data in SecureStore (not AsyncStorage)
- [ ] File storage with appropriate ACLs
- [ ] Uploaded files validated and scanned
- [ ] No sensitive data in URL parameters

## Input Validation

### Client-Side

- [ ] Input validation on forms
- [ ] Type checking with TypeScript
- [ ] Deep link params validated

### Server-Side

- [ ] All input validated server-side
- [ ] SQL injection prevented (parameterized queries)
- [ ] XSS prevented (output encoding)
- [ ] Path traversal prevented
- [ ] File upload validation

## Mobile Security (React Native)

### Build Security

- [ ] Debug disabled in release builds
- [ ] ProGuard/R8 enabled (Android)
- [ ] Hermes enabled (bytecode)
- [ ] Console.log stripped in production

### Runtime Security

- [ ] Root/jailbreak detection (if needed)
- [ ] Screenshot prevention on sensitive screens (if needed)
- [ ] Clipboard cleared for sensitive data
- [ ] No sensitive data in app state restoration

### Network Security

- [ ] HTTPS only (no HTTP)
- [ ] Certificate pinning (optional, high-security)
- [ ] No data in URL query strings
- [ ] Proper error handling (no stack traces to user)

## Logging & Monitoring

### Logging

- [ ] Security events logged (login, logout, access denied)
- [ ] No PII in logs
- [ ] No secrets in logs
- [ ] Log injection prevented
- [ ] Logs centralized and protected

### Monitoring

- [ ] Failed login monitoring
- [ ] Anomaly detection (if applicable)
- [ ] Alerting for security events
- [ ] Regular log review

## Dependencies

### Dependency Management

- [ ] Regular dependency audits (`bun pm audit`)
- [ ] No known critical vulnerabilities
- [ ] Dependencies from trusted sources
- [ ] Lock file committed
- [ ] Dependency update process defined

### Third-Party Services

- [ ] Vendor security reviewed
- [ ] Data sharing agreements
- [ ] API keys scoped appropriately
- [ ] Fallback for service outages

## Incident Response

### Preparation

- [ ] Incident response plan documented
- [ ] Security contacts defined
- [ ] Communication templates ready
- [ ] Rollback procedures tested

### Detection

- [ ] Security monitoring in place
- [ ] Alerting configured
- [ ] Log access available

## Compliance

### Privacy

- [ ] Privacy policy current
- [ ] Cookie consent (if web)
- [ ] Data processing agreements
- [ ] GDPR compliance (if EU users)

### Platform Requirements

- [ ] App Store guidelines compliance
- [ ] Play Store guidelines compliance
- [ ] Platform security requirements met

## Review & Testing

### Security Testing

- [ ] Static analysis (linting)
- [ ] Dependency scanning
- [ ] Manual security review
- [ ] Penetration testing (periodic)

### Code Review

- [ ] Security-focused code review
- [ ] Auth changes get extra review
- [ ] Data access changes get extra review

## Checklist Usage

### Pre-Release

Run through full checklist before major releases.

### PR Review

For security-sensitive PRs, check relevant sections:

- Auth changes → Authentication, Authorization sections
- New endpoints → API Security, Input Validation sections
- New storage → Data Protection, Storage Security sections

### Periodic Review

Schedule quarterly review of full checklist.
