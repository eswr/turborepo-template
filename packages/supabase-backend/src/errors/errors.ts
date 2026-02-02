/**
 * Error handling and normalization
 *
 * Maps PostgREST and Supabase errors to a consistent error model
 */

/**
 * Known error codes
 */
export type ErrorCode =
  // Auth errors
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "JWT_EXPIRED"
  | "JWT_INVALID"
  // Database errors
  | "UNIQUE_VIOLATION"
  | "FOREIGN_KEY_VIOLATION"
  | "CHECK_VIOLATION"
  | "NOT_NULL_VIOLATION"
  | "RLS_VIOLATION"
  | "NOT_FOUND"
  | "CONFLICT"
  // Storage errors
  | "UPLOAD_FAILED"
  | "DOWNLOAD_FAILED"
  | "DELETE_FAILED"
  | "SIGNED_URL_FAILED"
  | "SIGNED_URLS_FAILED"
  | "LIST_FAILED"
  | "MOVE_FAILED"
  | "COPY_FAILED"
  // RPC errors
  | "RPC_FAILED"
  // Generic
  | "UNKNOWN";

/**
 * Normalized error interface
 */
export interface NormalizedError {
  /** Error code */
  code: ErrorCode;
  /** Human-readable message */
  message: string;
  /** HTTP status code */
  status: number;
  /** Original error details */
  details?: unknown;
  /** Field that caused the error (if applicable) */
  field?: string;
}

/**
 * Base Supabase error class
 */
export class SupabaseError extends Error {
  code: ErrorCode;
  status: number;
  details?: unknown;
  field?: string;

  constructor(
    message: string,
    code: ErrorCode = "UNKNOWN",
    status = 500,
    details?: unknown,
  ) {
    super(message);
    this.name = "SupabaseError";
    this.code = code;
    this.status = status;
    this.details = details;
  }

  toJSON(): NormalizedError {
    return {
      code: this.code,
      message: this.message,
      status: this.status,
      details: this.details,
      field: this.field,
    };
  }
}

/**
 * Authentication error
 */
export class AuthError extends SupabaseError {
  constructor(message: string, code: ErrorCode = "UNAUTHORIZED") {
    const status =
      code === "FORBIDDEN"
        ? 403
        : code === "JWT_EXPIRED" || code === "JWT_INVALID"
          ? 401
          : 401;
    super(message, code, status);
    this.name = "AuthError";
  }
}

/**
 * Database error
 */
export class DatabaseError extends SupabaseError {
  constructor(message: string, code: ErrorCode = "UNKNOWN", details?: unknown) {
    const status =
      code === "NOT_FOUND"
        ? 404
        : code === "UNIQUE_VIOLATION" || code === "CONFLICT"
          ? 409
          : code === "RLS_VIOLATION" || code === "FOREIGN_KEY_VIOLATION"
            ? 403
            : 500;
    super(message, code, status, details);
    this.name = "DatabaseError";
  }
}

/**
 * Storage error
 */
export class StorageError extends SupabaseError {
  constructor(message: string, code: ErrorCode, details?: unknown) {
    super(message, code, 500, details);
    this.name = "StorageError";
  }
}

/**
 * RPC error
 */
export class RpcError extends SupabaseError {
  constructor(
    message: string,
    code: ErrorCode = "RPC_FAILED",
    details?: unknown,
  ) {
    super(message, code, 500, details);
    this.name = "RpcError";
  }
}

/**
 * PostgreSQL error code mapping
 */
const PG_ERROR_MAP: Record<string, { code: ErrorCode; status: number }> = {
  // Integrity constraint violations
  "23505": { code: "UNIQUE_VIOLATION", status: 409 },
  "23503": { code: "FOREIGN_KEY_VIOLATION", status: 403 },
  "23502": { code: "NOT_NULL_VIOLATION", status: 400 },
  "23514": { code: "CHECK_VIOLATION", status: 400 },
  // Permission errors
  "42501": { code: "RLS_VIOLATION", status: 403 },
  // Not found
  PGRST116: { code: "NOT_FOUND", status: 404 },
};

/**
 * PostgREST error code mapping
 */
const PGRST_ERROR_MAP: Record<string, { code: ErrorCode; status: number }> = {
  PGRST116: { code: "NOT_FOUND", status: 404 },
  PGRST301: { code: "JWT_EXPIRED", status: 401 },
  PGRST302: { code: "JWT_INVALID", status: 401 },
};

/**
 * Check if an error is a Supabase error
 */
export function isSupabaseError(error: unknown): error is SupabaseError {
  return error instanceof SupabaseError;
}

/**
 * Normalize any error to a consistent format
 *
 * @param error - Any error
 * @returns Normalized error
 *
 * @example
 * ```typescript
 * try {
 *   await db(client).items.insert(data);
 * } catch (error) {
 *   const normalized = normalizeError(error);
 *
 *   switch (normalized.code) {
 *     case 'UNIQUE_VIOLATION':
 *       return Response.json({ error: 'Item already exists' }, { status: 409 });
 *     case 'RLS_VIOLATION':
 *       return Response.json({ error: 'Permission denied' }, { status: 403 });
 *     default:
 *       console.error('Database error:', normalized);
 *       return Response.json({ error: 'Internal error' }, { status: 500 });
 *   }
 * }
 * ```
 */
export function normalizeError(error: unknown): NormalizedError {
  // Already normalized
  if (error instanceof SupabaseError) {
    return error.toJSON();
  }

  // Supabase/PostgREST error object
  if (error && typeof error === "object") {
    const err = error as Record<string, unknown>;

    // Check for PostgreSQL error code
    if (typeof err.code === "string" && err.code in PG_ERROR_MAP) {
      const mapped = PG_ERROR_MAP[err.code];
      return {
        code: mapped.code,
        message: (err.message as string) || "Database error",
        status: mapped.status,
        details: err.details,
      };
    }

    // Check for PostgREST error code
    if (typeof err.code === "string" && err.code in PGRST_ERROR_MAP) {
      const mapped = PGRST_ERROR_MAP[err.code];
      return {
        code: mapped.code,
        message: (err.message as string) || "Request error",
        status: mapped.status,
        details: err.details,
      };
    }

    // Generic error with message
    if (err.message) {
      return {
        code: "UNKNOWN",
        message: err.message as string,
        status: (err.status as number) || (err.statusCode as number) || 500,
        details: err,
      };
    }
  }

  // Standard Error
  if (error instanceof Error) {
    return {
      code: "UNKNOWN",
      message: error.message,
      status: 500,
      details: { stack: error.stack },
    };
  }

  // Unknown error type
  return {
    code: "UNKNOWN",
    message: "An unknown error occurred",
    status: 500,
    details: error,
  };
}

/**
 * Create an error response for API handlers
 */
export function errorResponse(
  error: unknown,
  options?: { includeDetails?: boolean },
): Response {
  const normalized = normalizeError(error);

  const body: Record<string, unknown> = {
    error: {
      code: normalized.code,
      message: normalized.message,
    },
  };

  if (options?.includeDetails && normalized.details) {
    body.error = {
      ...(body.error as object),
      details: normalized.details,
    };
  }

  return new Response(JSON.stringify(body), {
    status: normalized.status,
    headers: { "Content-Type": "application/json" },
  });
}
