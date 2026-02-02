/**
 * JWT verification and decoding utilities
 */

import { AuthError } from "../errors/errors";

/**
 * JWT payload structure from Supabase Auth
 */
export interface JwtPayload {
  /** Subject - user ID */
  sub: string;
  /** Audience */
  aud: string;
  /** Issued at timestamp */
  iat: number;
  /** Expiration timestamp */
  exp: number;
  /** Email */
  email?: string;
  /** Phone */
  phone?: string;
  /** Role */
  role?: string;
  /** App metadata */
  app_metadata?: {
    provider?: string;
    providers?: string[];
    [key: string]: unknown;
  };
  /** User metadata */
  user_metadata?: {
    [key: string]: unknown;
  };
  /** Session ID */
  session_id?: string;
  /** Authentication method reference */
  amr?: Array<{ method: string; timestamp: number }>;
}

/**
 * Decode a JWT without verification.
 * Use this only when you trust the source (e.g., after Supabase has verified it).
 *
 * @param token - JWT token string
 * @returns Decoded payload
 */
export function decodeJwt(token: string): JwtPayload {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) {
      throw new AuthError("Invalid JWT format", "JWT_INVALID");
    }

    const payload = parts[1];
    const decoded = Buffer.from(payload, "base64url").toString("utf-8");
    return JSON.parse(decoded) as JwtPayload;
  } catch (error) {
    if (error instanceof AuthError) throw error;
    throw new AuthError("Failed to decode JWT", "JWT_INVALID");
  }
}

/**
 * Verify a JWT token.
 *
 * Note: For production, you should verify against the Supabase JWT secret.
 * This implementation does basic validation; Supabase client handles
 * full verification when you use setSession().
 *
 * @param token - JWT token string
 * @returns Decoded and verified payload
 */
export async function verifyJwt(token: string): Promise<JwtPayload> {
  // Decode first
  const payload = decodeJwt(token);

  // Check expiration
  if (isJwtExpired(payload)) {
    throw new AuthError("JWT has expired", "JWT_EXPIRED");
  }

  // Check required fields
  if (!payload.sub) {
    throw new AuthError("JWT missing subject", "JWT_INVALID");
  }

  if (!payload.aud) {
    throw new AuthError("JWT missing audience", "JWT_INVALID");
  }

  return payload;
}

/**
 * Check if a JWT payload is expired
 *
 * @param payload - JWT payload
 * @param bufferSeconds - Buffer time before actual expiration (default: 30s)
 * @returns true if expired
 */
export function isJwtExpired(payload: JwtPayload, bufferSeconds = 30): boolean {
  const now = Math.floor(Date.now() / 1000);
  return payload.exp < now + bufferSeconds;
}

/**
 * Extract user ID from JWT
 */
export function getUserIdFromJwt(token: string): string {
  const payload = decodeJwt(token);
  if (!payload.sub) {
    throw new AuthError("JWT missing user ID", "JWT_INVALID");
  }
  return payload.sub;
}

/**
 * Get token from Authorization header
 *
 * @param authHeader - Authorization header value
 * @returns Token string or null
 */
export function extractBearerToken(authHeader: string | null): string | null {
  if (!authHeader) return null;

  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0].toLowerCase() !== "bearer") {
    return null;
  }

  return parts[1];
}
