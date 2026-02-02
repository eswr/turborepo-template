/**
 * Typed database query helpers
 */

import type { SupabaseClient } from "../clients/factory";
import type { Database } from "@acme/supabase-types";

type Tables = Database["public"]["Tables"];

/**
 * Query builder for items table
 */
export type ItemsQuery =
  ReturnType<SupabaseClient["from"]> extends infer T
    ? T extends { select: (...args: unknown[]) => unknown }
      ? ReturnType<SupabaseClient["from"]>
      : never
    : never;

/**
 * Database helpers object with typed query builders
 */
export interface DbHelpers {
  /** Items table query builder */
  items: ReturnType<SupabaseClient["from"]>;
  /** Profiles table query builder */
  profiles: ReturnType<SupabaseClient["from"]>;
  /** Orgs table query builder */
  orgs: ReturnType<SupabaseClient["from"]>;
  /** Messages table query builder */
  messages: ReturnType<SupabaseClient["from"]>;
  /** Docs table query builder */
  docs: ReturnType<SupabaseClient["from"]>;
  /** Places table query builder */
  places: ReturnType<SupabaseClient["from"]>;
  /** Item comments table query builder */
  itemComments: ReturnType<SupabaseClient["from"]>;
  /** Audit log table query builder */
  auditLog: ReturnType<SupabaseClient["from"]>;
  /** Raw client for custom queries */
  client: SupabaseClient;
}

/**
 * Create typed database helpers
 *
 * @param client - Supabase client
 * @returns Object with typed query builders for each table
 *
 * @example
 * ```typescript
 * const client = createAnonClient();
 * const { items, profiles } = db(client);
 *
 * // Query with full typing
 * const { data, error } = await items
 *   .select('id, title, status')
 *   .eq('org_id', orgId)
 *   .order('created_at', { ascending: false });
 *
 * // Insert with typing
 * const { data: newItem } = await items.insert({
 *   title: 'New Item',
 *   qty: 1,
 *   status: 'pending',
 *   org_id: orgId,
 *   created_by: userId,
 *   test_run_id: testRunId,
 * });
 * ```
 */
export function db(client: SupabaseClient): DbHelpers {
  return {
    items: client.from("items") as any,
    profiles: client.from("profiles") as any,
    orgs: client.from("orgs") as any,
    messages: client.from("messages") as any,
    docs: client.from("docs") as any,
    places: client.from("places") as any,
    itemComments: client.from("item_comments") as any,
    auditLog: client.from("audit_log") as any,
    client,
  };
}

/**
 * Create a transaction-like context for multiple operations
 *
 * Note: Supabase doesn't support true transactions in the client,
 * but you can use RPC functions for atomic operations.
 *
 * @param client - Supabase client
 * @param operations - Function containing multiple operations
 * @returns Result of operations
 */
export async function withClient<T>(
  client: SupabaseClient,
  operations: (helpers: DbHelpers) => Promise<T>,
): Promise<T> {
  const helpers = db(client);
  return operations(helpers);
}

/**
 * Execute a raw SQL query via RPC
 * Useful for complex queries not supported by the query builder
 *
 * Note: This requires an RPC function that executes raw SQL
 * Only use in trusted contexts (service role)
 */
export async function rawQuery<T = unknown>(
  client: SupabaseClient,
  sql: string,
  params?: Record<string, unknown>,
): Promise<{ data: T[] | null; error: Error | null }> {
  // This would require an RPC function like:
  // CREATE FUNCTION execute_sql(query text, params jsonb)
  // RETURNS jsonb AS $$ ... $$ LANGUAGE plpgsql;
  //
  // For now, we throw to indicate this needs setup
  throw new Error(
    "rawQuery requires an execute_sql RPC function. " +
      "Consider using the query builder or creating a specific RPC function.",
  );
}
