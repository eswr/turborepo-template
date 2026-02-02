/**
 * User extraction and authentication helpers
 */

import { AuthError } from "../errors/errors";
import {
  decodeJwt,
  extractBearerToken,
  isJwtExpired,
  type JwtPayload,
} from "./jwt";

/**
 * Authenticated user information
 */
export interface AuthUser {
  /** User ID (from JWT sub claim) */
  id: string;
  /** Email address */
  email?: string;
  /** Phone number */
  phone?: string;
  /** User role */
  role?: string;
  /** App metadata */
  appMetadata?: Record<string, unknown>;
  /** User metadata */
  userMetadata?: Record<string, unknown>;
  /** Raw JWT payload */
  jwt: JwtPayload;
}

/**
 * Result of authentication attempt
 */
export interface AuthResult {
  /** Authenticated user or null */
  user: AuthUser | null;
  /** Error if authentication failed */
  error: AuthError | null;
}

/**
 * Request-like object with headers
 */
interface RequestLike {
  headers:
    | {
        get(name: string): string | null;
      }
    | Headers
    | Map<string, string>;
}

/**
 * Get header value from various header types
 */
function getHeader(
  headers: RequestLike["headers"],
  name: string,
): string | null {
  if (headers instanceof Headers) {
    return headers.get(name);
  }
  if (headers instanceof Map) {
    return headers.get(name) ?? null;
  }
  if (typeof headers.get === "function") {
    return headers.get(name);
  }
  return null;
}

/**
 * Get user from request if authenticated, or null if not.
 * Does not throw on missing/invalid auth.
 *
 * @param req - Request object with headers
 * @returns User if authenticated, null otherwise
 *
 * @example
 * ```typescript
 * const user = await getUser(req);
 * if (user) {
 *   // User is authenticated
 *   console.log('User ID:', user.id);
 * } else {
 *   // Anonymous request
 * }
 * ```
 */
export async function getUser(req: RequestLike): Promise<AuthUser | null> {
  try {
    const authHeader = getHeader(req.headers, "authorization");
    const token = extractBearerToken(authHeader);

    if (!token) {
      return null;
    }

    return getUserFromToken(token);
  } catch {
    return null;
  }
}

/**
 * Get user from token string
 *
 * @param token - JWT token
 * @returns AuthUser
 * @throws AuthError if token is invalid or expired
 */
export function getUserFromToken(token: string): AuthUser {
  const jwt = decodeJwt(token);

  if (isJwtExpired(jwt)) {
    throw new AuthError("Token has expired", "JWT_EXPIRED");
  }

  if (!jwt.sub) {
    throw new AuthError("Token missing user ID", "JWT_INVALID");
  }

  return {
    id: jwt.sub,
    email: jwt.email,
    phone: jwt.phone,
    role: jwt.role,
    appMetadata: jwt.app_metadata,
    userMetadata: jwt.user_metadata,
    jwt,
  };
}

/**
 * Require authenticated user. Throws if not authenticated.
 *
 * @param req - Request object with headers
 * @returns Authenticated user
 * @throws AuthError if not authenticated
 *
 * @example
 * ```typescript
 * try {
 *   const user = await requireUser(req);
 *   // User is guaranteed to be authenticated
 *   console.log('User ID:', user.id);
 * } catch (error) {
 *   // Handle auth error
 *   return Response.json({ error: 'Unauthorized' }, { status: 401 });
 * }
 * ```
 */
export async function requireUser(req: RequestLike): Promise<AuthUser> {
  const authHeader = getHeader(req.headers, "authorization");
  const token = extractBearerToken(authHeader);

  if (!token) {
    throw new AuthError("No authorization token provided", "UNAUTHORIZED");
  }

  return getUserFromToken(token);
}

/**
 * Try to authenticate and return result (never throws)
 *
 * @param req - Request object with headers
 * @returns AuthResult with user or error
 *
 * @example
 * ```typescript
 * const { user, error } = await tryAuth(req);
 * if (error) {
 *   // Handle specific error
 *   if (error.code === 'JWT_EXPIRED') {
 *     return Response.json({ error: 'Token expired' }, { status: 401 });
 *   }
 * }
 * ```
 */
export async function tryAuth(req: RequestLike): Promise<AuthResult> {
  try {
    const user = await requireUser(req);
    return { user, error: null };
  } catch (error) {
    if (error instanceof AuthError) {
      return { user: null, error };
    }
    return {
      user: null,
      error: new AuthError("Authentication failed", "UNAUTHORIZED"),
    };
  }
}
