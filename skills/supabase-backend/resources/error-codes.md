# Supabase Error Codes Reference

Quick reference for PostgreSQL and PostgREST error codes and how to handle them.

## PostgreSQL Error Codes

### Integrity Constraint Violations (Class 23)

| Code    | Name                  | Meaning                | HTTP Status  | How to Handle                      |
| ------- | --------------------- | ---------------------- | ------------ | ---------------------------------- |
| `23505` | UNIQUE_VIOLATION      | Duplicate key          | 409 Conflict | Show "already exists" message      |
| `23503` | FOREIGN_KEY_VIOLATION | Missing reference      | 400/403      | Check referenced record exists     |
| `23502` | NOT_NULL_VIOLATION    | Required field missing | 400          | Validate input before insert       |
| `23514` | CHECK_VIOLATION       | Constraint failed      | 400          | Validate input against constraints |

### Authorization Errors (Class 42)

| Code    | Name                   | Meaning              | HTTP Status | How to Handle          |
| ------- | ---------------------- | -------------------- | ----------- | ---------------------- |
| `42501` | INSUFFICIENT_PRIVILEGE | RLS denied           | 403         | Check user permissions |
| `42P01` | UNDEFINED_TABLE        | Table doesn't exist  | 500         | Check migrations       |
| `42703` | UNDEFINED_COLUMN       | Column doesn't exist | 500         | Check schema           |

## PostgREST Error Codes

| Code       | Name               | Meaning                       | HTTP Status | How to Handle          |
| ---------- | ------------------ | ----------------------------- | ----------- | ---------------------- |
| `PGRST116` | Not Found          | No rows returned for single() | 404         | Check if record exists |
| `PGRST301` | JWT Expired        | Token expired                 | 401         | Refresh token          |
| `PGRST302` | JWT Invalid        | Token malformed/invalid       | 401         | Re-authenticate        |
| `PGRST103` | Invalid Body       | Request body malformed        | 400         | Check request format   |
| `PGRST202` | Schema Unreachable | Schema not accessible         | 500         | Check Supabase config  |

## Error Handling Examples

### Unique Violation (Duplicate)

```typescript
try {
  await db(client).items.insert({ id: existingId, ... });
} catch (error) {
  const normalized = normalizeError(error);

  if (normalized.code === 'UNIQUE_VIOLATION') {
    return Response.json(
      { error: 'An item with this ID already exists' },
      { status: 409 }
    );
  }

  throw error;
}
```

### Foreign Key Violation

```typescript
try {
  await db(client).items.insert({ org_id: nonExistentOrgId, ... });
} catch (error) {
  const normalized = normalizeError(error);

  if (normalized.code === 'FOREIGN_KEY_VIOLATION') {
    return Response.json(
      { error: 'Organization not found' },
      { status: 400 }
    );
  }

  throw error;
}
```

### RLS Violation

```typescript
try {
  // User trying to access data they don't own
  await db(client).items.select("*").eq("org_id", otherOrgId);
} catch (error) {
  const normalized = normalizeError(error);

  if (normalized.code === "RLS_VIOLATION") {
    return Response.json({ error: "Access denied" }, { status: 403 });
  }

  throw error;
}
```

### Not Found (single() with no results)

```typescript
try {
  const { data } = await db(client).items.select("*").eq("id", itemId).single();
} catch (error) {
  const normalized = normalizeError(error);

  if (normalized.code === "NOT_FOUND") {
    return Response.json({ error: "Item not found" }, { status: 404 });
  }

  throw error;
}
```

### JWT Errors

```typescript
try {
  const user = await requireUser(req);
} catch (error) {
  if (error instanceof AuthError) {
    switch (error.code) {
      case "JWT_EXPIRED":
        return Response.json(
          { error: "Session expired, please login again" },
          { status: 401 },
        );
      case "JWT_INVALID":
        return Response.json(
          { error: "Invalid authentication token" },
          { status: 401 },
        );
      case "UNAUTHORIZED":
        return Response.json(
          { error: "Authentication required" },
          { status: 401 },
        );
    }
  }

  throw error;
}
```

## Generic Error Handler

```typescript
import { normalizeError, errorResponse } from "@jukebox/supabase-backend";

export async function handler(req: Request) {
  try {
    // ... your logic
  } catch (error) {
    // Log for debugging
    const normalized = normalizeError(error);
    console.error("[API Error]", {
      code: normalized.code,
      message: normalized.message,
      status: normalized.status,
    });

    // Return standardized error response
    return errorResponse(error, {
      includeDetails: process.env.NODE_ENV === "development",
    });
  }
}
```

## Error Response Format

All errors are normalized to this format:

```typescript
interface NormalizedError {
  code: string; // Error code (e.g., 'UNIQUE_VIOLATION')
  message: string; // Human-readable message
  status: number; // HTTP status code
  details?: unknown; // Additional details (dev only)
  field?: string; // Field that caused error (if applicable)
}
```

API responses follow this structure:

```json
{
  "error": {
    "code": "UNIQUE_VIOLATION",
    "message": "An item with this ID already exists"
  }
}
```

In development, includes details:

```json
{
  "error": {
    "code": "UNIQUE_VIOLATION",
    "message": "An item with this ID already exists",
    "details": {
      "table": "items",
      "constraint": "items_pkey"
    }
  }
}
```
