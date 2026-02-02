/**
 * @jukebox/supabase-backend
 *
 * Standardized Supabase access for all backend surfaces.
 * Provides client factories, auth helpers, typed DB access,
 * storage helpers, and error normalization.
 *
 * @example
 * ```typescript
 * import {
 *   createAnonClient,
 *   createServiceClient,
 *   requireUser,
 *   db,
 *   storage,
 *   normalizeError,
 * } from '@jukebox/supabase-backend';
 *
 * // For user-context operations (DEFAULT)
 * const client = createAnonClient();
 * const user = await requireUser(req);
 *
 * // Query with RLS
 * const items = await db(client).items.select('*');
 *
 * // For admin operations (RESTRICTED)
 * const adminClient = createServiceClient();
 * ```
 */

// Re-export types from supabase-types
export type { Database, Json } from "@acme/supabase-types";

// Export package types
export * from "./types";

// Client factories
export {
  createAnonClient,
  createServiceClient,
  createClientWithToken,
  type SupabaseClient,
  type AnonClient,
  type ServiceClient,
} from "./clients/factory";

// Auth helpers
export {
  verifyJwt,
  decodeJwt,
  isJwtExpired,
  type JwtPayload,
} from "./auth/jwt";

export {
  getUser,
  requireUser,
  getUserFromToken,
  type AuthUser,
  type AuthResult,
} from "./auth/user";

export {
  requireRole,
  hasRole,
  requireScope,
  hasScope,
  type UserRole,
} from "./auth/roles";

// Database helpers
export { db, type DbHelpers } from "./db/query";

export {
  paginate,
  findById,
  findOne,
  exists,
  count,
  type PaginationOptions,
  type PaginatedResult,
} from "./db/helpers";

// Storage helpers
export {
  storage,
  type StorageHelpers,
  type UploadOptions,
  type SignedUrlOptions,
} from "./storage/storage";

// RPC helpers
export { rpc, type RpcHelpers } from "./rpc/rpc";

// Error handling
export {
  SupabaseError,
  AuthError,
  DatabaseError,
  StorageError,
  RpcError,
  normalizeError,
  isSupabaseError,
  type ErrorCode,
  type NormalizedError,
} from "./errors/errors";

// Environment validation
export {
  validateEnv,
  getEnv,
  requireEnv,
  type EnvConfig,
} from "./env/validate";
