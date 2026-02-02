---
name: supabase-backend
version: 1.0.0
description: Standardized Supabase access for all backend surfaces (API, workers, scripts, edge functions). Client factories, auth helpers, typed DB access, storage helpers, and error handling.
triggers:
  - supabase
  - database
  - rls
  - postgres
  - backend
  - api
  - worker
  - edge function
  - service role
  - auth helper
  - db query
owners:
  - "@platform"
  - "@backend"
repo_paths:
  - packages/supabase-backend
  - packages/supabase-types
  - apps/harness
  - supabase/migrations
---

# Supabase Backend Skill

Comprehensive guidance for working with Supabase in the Jukebox backend. This skill covers the `@jukebox/supabase-backend` package - a standardized layer for all Supabase access.

## When to Use This Skill

Activate this skill when:

- **API Development**: Building endpoints that access Supabase
- **Worker Jobs**: Cron jobs, background tasks, queue processors
- **Scripts**: Data migrations, backfills, admin tasks
- **Edge Functions**: Supabase Edge Functions or serverless functions
- **Auth Integration**: Verifying JWTs, extracting users, enforcing roles
- **Database Access**: Queries, inserts, updates with proper typing
- **Storage Operations**: File uploads, signed URLs, deletions
- **RLS Design**: Creating or reviewing Row Level Security policies

## Package Overview

```
packages/supabase-backend/
├── src/
│   ├── index.ts              # Main exports
│   ├── clients/              # Client factories
│   │   └── factory.ts        # createAnonClient, createServiceClient
│   ├── auth/                 # Auth helpers
│   │   ├── jwt.ts            # JWT verification
│   │   ├── user.ts           # getUser, requireUser
│   │   └── roles.ts          # Role/scope enforcement
│   ├── db/                   # Database helpers
│   │   ├── query.ts          # Typed query builders
│   │   └── helpers.ts        # Common query patterns
│   ├── storage/              # Storage helpers
│   │   └── storage.ts        # upload, signedUrl, delete
│   ├── rpc/                  # RPC helpers
│   │   └── rpc.ts            # Typed RPC calls
│   ├── errors/               # Error handling
│   │   └── errors.ts         # Error normalization
│   ├── env/                  # Environment validation
│   │   └── validate.ts       # Env validation
│   └── types.ts              # Package types
├── package.json
└── tsconfig.json
```

## Core Concepts

### Client Hierarchy

```
┌─────────────────────────────────────────────────────────────────┐
│                      CLIENT SELECTION                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   User Request with JWT                                         │
│         │                                                        │
│         ▼                                                        │
│   ┌─────────────────────┐                                       │
│   │  createAnonClient   │◄── DEFAULT: Use for user operations   │
│   │  + user JWT         │    RLS enforced, user-scoped          │
│   └─────────────────────┘                                       │
│                                                                  │
│   Admin/System Operation                                        │
│         │                                                        │
│         ▼                                                        │
│   ┌─────────────────────┐                                       │
│   │ createServiceClient │◄── RESTRICTED: Admin only             │
│   │ (service_role key)  │    Bypasses RLS, full access          │
│   └─────────────────────┘                                       │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### When to Use Which Client

| Use Case                | Client                   | Why                               |
| ----------------------- | ------------------------ | --------------------------------- |
| User API endpoints      | `createAnonClient` + JWT | RLS enforces data isolation       |
| User data queries       | `createAnonClient` + JWT | User can only see their data      |
| Cron jobs               | `createServiceClient`    | No user context, system operation |
| Admin backfills         | `createServiceClient`    | Need cross-user access            |
| Internal APIs (trusted) | `createServiceClient`    | System-to-system calls            |
| Data migrations         | `createServiceClient`    | Need full table access            |

## API Reference

### Client Factory

```typescript
import {
  createAnonClient,
  createServiceClient,
} from "@jukebox/supabase-backend";

// For user-context operations (DEFAULT)
const client = createAnonClient();
// Then set the user's JWT for RLS
client.auth.setSession({ access_token: jwt, refresh_token: "" });

// For admin/system operations (RESTRICTED)
const adminClient = createServiceClient();
// WARNING: This bypasses all RLS policies!
```

### Auth Helpers

```typescript
import { getUser, requireUser, verifyJwt } from "@jukebox/supabase-backend";

// In an API handler
async function handler(req: Request) {
  // Optional user - returns null if not authenticated
  const user = await getUser(req);

  // Required user - throws AuthError if not authenticated
  const user = await requireUser(req);

  // Manual JWT verification
  const payload = await verifyJwt(token);
}
```

### Database Helpers

```typescript
import { db } from "@jukebox/supabase-backend";

// Get typed query builder
const { items, profiles, orgs } = db(client);

// Query with full typing
const myItems = await items
  .select("id, title, status, meta")
  .eq("org_id", orgId)
  .order("created_at", { ascending: false });

// Insert with typing
const newItem = await items.insert({
  title: "New Item",
  qty: 1,
  status: "pending",
  org_id: orgId,
  created_by: userId,
  test_run_id: testRunId,
});
```

### Storage Helpers

```typescript
import { storage } from "@jukebox/supabase-backend";

// Get storage helper
const store = storage(client);

// Upload file
const { path } = await store.upload("avatars", file, {
  contentType: "image/png",
  upsert: true,
});

// Get signed URL
const { signedUrl } = await store.getSignedUrl("avatars", path, {
  expiresIn: 3600,
});

// Delete file
await store.remove("avatars", [path]);
```

### RPC Helpers

```typescript
import { rpc } from "@jukebox/supabase-backend";

// Call a database function
const result = await rpc(client).searchDocs({
  p_query: "search term",
});

// Call with typed parameters
const itemId = await rpc(client).createItemWithAudit({
  p_title: "New Item",
  p_qty: 1,
  p_status: "pending",
  p_tags: ["tag1", "tag2"],
  p_meta: { key: "value" },
});
```

### Error Handling

```typescript
import {
  SupabaseError,
  isSupabaseError,
  normalizeError,
} from "@jukebox/supabase-backend";

try {
  await db(client).items.insert(data);
} catch (error) {
  const normalized = normalizeError(error);

  switch (normalized.code) {
    case "UNIQUE_VIOLATION":
      // Handle duplicate
      break;
    case "FOREIGN_KEY_VIOLATION":
      // Handle missing reference
      break;
    case "RLS_VIOLATION":
      // Handle permission denied
      break;
    default:
      // Log and rethrow
      throw normalized;
  }
}
```

## Workflow

### 1. Setting Up a New Backend Surface

```typescript
// api/handler.ts
import {
  createAnonClient,
  requireUser,
  db,
  normalizeError,
} from "@jukebox/supabase-backend";

export async function handler(req: Request) {
  try {
    // 1. Get authenticated user
    const user = await requireUser(req);

    // 2. Create client with user context
    const client = createAnonClient();
    await client.auth.setSession({
      access_token:
        req.headers.get("authorization")?.replace("Bearer ", "") ?? "",
      refresh_token: "",
    });

    // 3. Query with RLS (user can only see their data)
    const { data, error } = await db(client)
      .items.select("*")
      .eq("created_by", user.id);

    if (error) throw error;

    return Response.json(data);
  } catch (error) {
    const normalized = normalizeError(error);
    return Response.json(
      { error: normalized.message },
      { status: normalized.status },
    );
  }
}
```

### 2. Admin/Worker Job

```typescript
// workers/cleanup.ts
import { createServiceClient, db } from "@jukebox/supabase-backend";

// Document: This is an admin operation that bypasses RLS
// Reason: Cron job needs cross-user access for cleanup
export async function cleanupOldItems() {
  const client = createServiceClient();

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  // Service client bypasses RLS - can delete across all users
  const { data, error } = await db(client)
    .items.delete()
    .lt("updated_at", thirtyDaysAgo.toISOString())
    .eq("status", "archived");

  if (error) throw error;

  console.log(`Cleaned up ${data?.length ?? 0} old items`);
}
```

### 3. Type Generation

```bash
# Generate types from local Supabase
cd packages/supabase-types
bun run types:gen

# Or from project in CI
supabase gen types typescript --project-id YOUR_PROJECT_ID > src/database.types.ts
```

## Definition of Done

When implementing Supabase backend code:

- [ ] Using correct client (anon vs service role)
- [ ] User context set for anon client operations
- [ ] Errors normalized and handled
- [ ] Types used throughout (no `any`)
- [ ] RLS policy reviewed for new tables
- [ ] Service role usage documented and justified
- [ ] Environment variables validated
- [ ] Tests cover error paths

## Guardrails

### Service Role Rules

**ONLY use `createServiceClient()` for:**

1. Cron/worker jobs (no user context)
2. Admin backfill scripts
3. Trusted internal service-to-service calls
4. Data migrations

**NEVER use `createServiceClient()` for:**

1. User-initiated API endpoints
2. Operations where user context is available
3. Anything exposed to client requests

### Code Review Checklist

When reviewing Supabase code:

- [ ] Is service role actually needed, or could anon + JWT work?
- [ ] Are RLS policies tested with different user contexts?
- [ ] Is error handling present for all DB operations?
- [ ] Are types properly narrowed (no `any` on query results)?
- [ ] Is user extracted/verified before DB access?

## Commands (Copy/Paste)

```bash
# Generate types
cd packages/supabase-types
bun run types:gen

# Start local Supabase
bun run supabase:start

# Apply migrations
bun run db:migrate

# Validate environment
bun run packages/supabase-backend/scripts/validate-env.ts

# Run tests
cd packages/supabase-backend
bun run test

# Typecheck
turbo run typecheck
```

## Notes / Repo-Specific Tips

### Environment Variables

Required in `.env`:

```
SUPABASE_URL=http://127.0.0.1:54321
SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

### RLS Policy Patterns

See `skills/supabase-backend/resources/policies.md` for:

- Standard policy patterns
- Multi-tenant isolation
- Role-based access
- Common pitfalls

### Error Codes

| PostgREST Code | Normalized Code         | Meaning           |
| -------------- | ----------------------- | ----------------- |
| `23505`        | `UNIQUE_VIOLATION`      | Duplicate key     |
| `23503`        | `FOREIGN_KEY_VIOLATION` | Missing reference |
| `42501`        | `RLS_VIOLATION`         | Permission denied |
| `PGRST301`     | `JWT_EXPIRED`           | Token expired     |
| `PGRST302`     | `JWT_INVALID`           | Invalid token     |

### Testing with Different Users

```typescript
// In tests, create clients for different user contexts
const userAClient = createAnonClient();
await userAClient.auth.setSession({ access_token: userAJwt });

const userBClient = createAnonClient();
await userBClient.auth.setSession({ access_token: userBJwt });

// User A should not see User B's data
const { data: userAData } = await db(userAClient).items.select("*");
// userAData only contains User A's items
```
