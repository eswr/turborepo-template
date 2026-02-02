# RLS Policies and Service Role Guidelines

This document defines the rules for Row Level Security (RLS) policies and when to use service role vs anon client.

## The Golden Rule

**Default to anon client + user JWT. Let RLS do its job.**

Service role bypasses ALL security. Use it only when there's no user context.

## Client Selection Decision Tree

```
Is there a user context?
├── YES → Use createAnonClient() + user JWT
│         RLS will enforce data isolation
│
└── NO → Is this a trusted system operation?
         ├── Cron job → Use createServiceClient()
         ├── Admin script → Use createServiceClient()
         ├── Internal API → Use createServiceClient()
         └── Data migration → Use createServiceClient()
```

## Service Role: Allowed Use Cases

### 1. Cron/Worker Jobs

```typescript
// ✅ ALLOWED: No user context
// workers/cleanup.ts

// Document why service role is needed
// Reason: Scheduled cleanup job, no user context
const client = createServiceClient();

// This operation affects all orgs
await db(client)
  .items.delete()
  .lt("updated_at", thirtyDaysAgo)
  .eq("status", "archived");
```

### 2. Admin Backfill Scripts

```typescript
// ✅ ALLOWED: Admin operation affecting multiple users
// scripts/backfill-profiles.ts

// Reason: One-time migration, needs cross-org access
const client = createServiceClient();

// Backfill display_name from user metadata
const { data: profiles } = await db(client).profiles.select("*");
for (const profile of profiles) {
  // Update without RLS restrictions
}
```

### 3. Internal Service-to-Service Calls

```typescript
// ✅ ALLOWED: Trusted internal endpoint
// api/internal/sync.ts

// Reason: Called only from internal services with shared secret
function verifyInternalSecret(req: Request) {
  const secret = req.headers.get("x-internal-secret");
  if (secret !== process.env.INTERNAL_SECRET) {
    throw new AuthError("Invalid internal secret");
  }
}

export async function syncData(req: Request) {
  verifyInternalSecret(req);

  // Reason: Internal sync, verified by shared secret
  const client = createServiceClient();
  // ...
}
```

## Service Role: NEVER Use For

### 1. User-Initiated API Endpoints

```typescript
// ❌ FORBIDDEN: User request should use anon + JWT
// api/items/list.ts

export async function listItems(req: Request) {
  // BAD: Bypasses RLS, user could see all data!
  const client = createServiceClient();

  // GOOD: Use anon client with user context
  const user = await requireUser(req);
  const client = await createClientWithToken(
    req.headers.get("authorization")!.replace("Bearer ", ""),
  );

  // RLS ensures user only sees their data
  const { data } = await db(client).items.select("*");
}
```

### 2. When User Context Exists

```typescript
// ❌ FORBIDDEN: User context available
export async function handler(req: Request) {
  const user = await requireUser(req);

  // BAD: We have user context but using service role
  const client = createServiceClient();

  // GOOD: Use user's token
  const client = await createClientWithToken(userToken);
}
```

## RLS Policy Patterns

### 1. User-Scoped Data

```sql
-- Users can only see their own items
CREATE POLICY "Users see own items"
ON items FOR SELECT
USING (created_by = auth.uid());

-- Users can only update their own items
CREATE POLICY "Users update own items"
ON items FOR UPDATE
USING (created_by = auth.uid());
```

### 2. Org-Scoped Data (Multi-tenant)

```sql
-- Users can see items in their org
CREATE POLICY "Users see org items"
ON items FOR SELECT
USING (
  org_id IN (
    SELECT org_id FROM profiles WHERE user_id = auth.uid()
  )
);
```

### 3. Role-Based Access

```sql
-- Only admins can delete
CREATE POLICY "Admins can delete"
ON items FOR DELETE
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE user_id = auth.uid()
    AND org_id = items.org_id
    AND role = 'admin'
  )
);
```

### 4. Public Read, Authenticated Write

```sql
-- Anyone can read public items
CREATE POLICY "Public read"
ON items FOR SELECT
USING (is_public = true);

-- Only authenticated users can create
CREATE POLICY "Auth users create"
ON items FOR INSERT
WITH CHECK (auth.uid() IS NOT NULL);
```

## RLS Policy Checklist

Before deploying a new table:

- [ ] RLS is enabled: `ALTER TABLE x ENABLE ROW LEVEL SECURITY;`
- [ ] SELECT policy exists
- [ ] INSERT policy exists (if needed)
- [ ] UPDATE policy exists (if needed)
- [ ] DELETE policy exists (if needed)
- [ ] Policies tested with different user contexts
- [ ] No `USING (true)` policies (unless intentionally public)

## Common RLS Pitfalls

### 1. Forgetting to Enable RLS

```sql
-- BAD: Table has no RLS
CREATE TABLE secret_data (...);

-- GOOD: Always enable RLS
CREATE TABLE secret_data (...);
ALTER TABLE secret_data ENABLE ROW LEVEL SECURITY;
```

### 2. Overly Permissive Policies

```sql
-- BAD: Anyone can see everything
CREATE POLICY "read_all" ON items FOR SELECT USING (true);

-- GOOD: Scope to user's org
CREATE POLICY "read_org" ON items FOR SELECT
USING (org_id IN (SELECT org_id FROM profiles WHERE user_id = auth.uid()));
```

### 3. Missing INSERT Check

```sql
-- BAD: Users can insert into any org
CREATE POLICY "insert" ON items FOR INSERT
WITH CHECK (true);

-- GOOD: Users can only insert into their org
CREATE POLICY "insert" ON items FOR INSERT
WITH CHECK (
  org_id IN (SELECT org_id FROM profiles WHERE user_id = auth.uid())
);
```

### 4. Forgetting Foreign Key Tables

```sql
-- If items has RLS, item_comments should too!
ALTER TABLE item_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "read_comments" ON item_comments FOR SELECT
USING (
  item_id IN (
    SELECT id FROM items
    -- This will be filtered by items' RLS
  )
);
```

## Code Review Checklist for Service Role Usage

When reviewing code that uses `createServiceClient()`:

1. **Is service role actually necessary?**
   - Is there a user context that could be used instead?
   - Could the operation be done with anon client + JWT?

2. **Is the reason documented?**
   - Comment explaining why service role is needed
   - Reference to ticket/issue if applicable

3. **Is access properly restricted?**
   - For internal APIs: Is there authentication?
   - For scripts: Is it running in a trusted environment?

4. **What's the blast radius?**
   - If this goes wrong, what data could be affected?
   - Is there audit logging?

## Testing RLS Policies

```typescript
// Test that RLS properly isolates users
describe("RLS Isolation", () => {
  it("User A cannot see User B items", async () => {
    // Create clients for different users
    const clientA = await createClientWithToken(userAToken);
    const clientB = await createClientWithToken(userBToken);

    // User B creates an item
    await db(clientB).items.insert({
      title: "User B Item",
      // ...
    });

    // User A queries items
    const { data } = await db(clientA).items.select("*");

    // User A should NOT see User B's item
    expect(data).not.toContainEqual(
      expect.objectContaining({ title: "User B Item" }),
    );
  });
});
```

## Summary

| Context                | Client                     | RLS      |
| ---------------------- | -------------------------- | -------- |
| User API request       | `createAnonClient()` + JWT | Enforced |
| Background worker      | `createServiceClient()`    | Bypassed |
| Admin script           | `createServiceClient()`    | Bypassed |
| Internal service       | `createServiceClient()`    | Bypassed |
| Edge Function (user)   | `createAnonClient()` + JWT | Enforced |
| Edge Function (system) | `createServiceClient()`    | Bypassed |

**When in doubt, use anon client + JWT.**
