/**
 * Supabase client factory
 *
 * Creates typed Supabase clients for different use cases:
 * - Anon client: For user-context operations with RLS
 * - Service client: For admin operations that bypass RLS
 */

import {
  createClient,
  type SupabaseClient as BaseSupabaseClient,
} from "@supabase/supabase-js";
import type { Database } from "@acme/supabase-types";
import { getEnv, requireEnv } from "../env/validate";

/**
 * Typed Supabase client
 */
export type SupabaseClient = BaseSupabaseClient<Database>;

/**
 * Anon client type (for documentation purposes)
 * Uses anon key, respects RLS policies
 */
export type AnonClient = SupabaseClient;

/**
 * Service client type (for documentation purposes)
 * Uses service_role key, bypasses RLS
 */
export type ServiceClient = SupabaseClient;

/**
 * Client options
 */
export interface ClientOptions {
  /** Custom Supabase URL */
  url?: string;
  /** Custom auth settings */
  auth?: {
    persistSession?: boolean;
    autoRefreshToken?: boolean;
    detectSessionInUrl?: boolean;
  };
}

/**
 * Creates an anonymous Supabase client.
 *
 * USE THIS BY DEFAULT for user-context operations.
 * RLS policies will be enforced based on the JWT.
 *
 * @example
 * ```typescript
 * const client = createAnonClient();
 *
 * // Set user session for RLS
 * await client.auth.setSession({
 *   access_token: userJwt,
 *   refresh_token: '',
 * });
 *
 * // Now queries respect RLS
 * const { data } = await client.from('items').select('*');
 * ```
 */
export function createAnonClient(options: ClientOptions = {}): AnonClient {
  const url = options.url ?? requireEnv("SUPABASE_URL");
  const key = requireEnv("SUPABASE_ANON_KEY");

  return createClient<Database>(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
      ...options.auth,
    },
  });
}

/**
 * Creates a service role Supabase client.
 *
 * ⚠️ WARNING: This client BYPASSES all RLS policies!
 *
 * ONLY use for:
 * - Cron/worker jobs
 * - Admin backfills
 * - Trusted internal endpoints
 * - Data migrations
 *
 * NEVER use for user-initiated requests!
 *
 * @example
 * ```typescript
 * // Document why service role is needed
 * // Reason: Cron job needs cross-user access for cleanup
 * const adminClient = createServiceClient();
 *
 * // This bypasses RLS - can see all data!
 * const { data } = await adminClient.from('items').select('*');
 * ```
 */
export function createServiceClient(
  options: ClientOptions = {},
): ServiceClient {
  const url = options.url ?? requireEnv("SUPABASE_URL");
  const key = requireEnv("SUPABASE_SERVICE_ROLE_KEY");

  return createClient<Database>(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
      ...options.auth,
    },
  });
}

/**
 * Creates a client with a specific JWT token already set.
 * Convenience wrapper around createAnonClient + setSession.
 *
 * @example
 * ```typescript
 * const client = await createClientWithToken(userJwt);
 * // Ready to query with user context
 * const { data } = await client.from('items').select('*');
 * ```
 */
export async function createClientWithToken(
  accessToken: string,
  options: ClientOptions = {},
): Promise<AnonClient> {
  const client = createAnonClient(options);

  await client.auth.setSession({
    access_token: accessToken,
    refresh_token: "",
  });

  return client;
}

/**
 * Creates a client for a specific environment (useful for testing)
 */
export function createClientForEnv(
  env: "local" | "staging" | "production",
  useServiceRole = false,
): SupabaseClient {
  const envUrls: Record<string, string> = {
    local: "http://127.0.0.1:54321",
    staging: getEnv("SUPABASE_STAGING_URL") ?? "",
    production: getEnv("SUPABASE_PRODUCTION_URL") ?? "",
  };

  const url = envUrls[env];
  if (!url) {
    throw new Error(`No Supabase URL configured for environment: ${env}`);
  }

  if (useServiceRole) {
    return createServiceClient({ url });
  }

  return createAnonClient({ url });
}
