/**
 * RPC (Remote Procedure Call) helpers
 *
 * Provides typed wrappers for Supabase database functions
 */

import type { SupabaseClient } from "../clients/factory";
import type { Database } from "@acme/supabase-types";
import { RpcError } from "../errors/errors";

type Functions = Database["public"]["Functions"];
type FunctionName = keyof Functions;

/**
 * RPC helpers interface with typed function calls
 */
export interface RpcHelpers {
  /**
   * Search documents
   */
  searchDocs(params: { p_query: string }): Promise<
    Array<{
      id: string;
      rank: number;
      title: string;
    }>
  >;

  /**
   * Create item with audit log
   */
  createItemWithAudit(params: {
    p_title: string;
    p_qty: number;
    p_status: Database["public"]["Enums"]["item_status"];
    p_tags: string[];
    p_meta: Record<string, unknown>;
    p_test_run_id?: string;
  }): Promise<string>;

  /**
   * Search places within radius
   */
  searchPlacesWithinRadius(params: {
    p_lat: number;
    p_lon: number;
    p_radius_m: number;
  }): Promise<Array<Database["public"]["Tables"]["places"]["Row"]>>;

  /**
   * Call any RPC function by name
   */
  call<T = unknown>(
    functionName: string,
    params?: Record<string, unknown>,
  ): Promise<T>;
}

/**
 * Create RPC helpers
 *
 * @param client - Supabase client
 * @returns RPC helper object
 *
 * @example
 * ```typescript
 * const rpcHelpers = rpc(client);
 *
 * // Search documents
 * const results = await rpcHelpers.searchDocs({
 *   p_query: 'search term',
 * });
 *
 * // Create item with audit
 * const itemId = await rpcHelpers.createItemWithAudit({
 *   p_title: 'New Item',
 *   p_qty: 1,
 *   p_status: 'pending',
 *   p_tags: ['tag1', 'tag2'],
 *   p_meta: { key: 'value' },
 * });
 * ```
 */
export function rpc(client: SupabaseClient): RpcHelpers {
  return {
    async searchDocs(params) {
      const { data, error } = await client.rpc("search_docs", params);

      if (error) {
        throw new RpcError(
          `RPC search_docs failed: ${error.message}`,
          "RPC_FAILED",
          error,
        );
      }

      return data ?? [];
    },

    async createItemWithAudit(params) {
      const { data, error } = await client.rpc(
        "rpc_create_item_with_audit",
        params,
      );

      if (error) {
        throw new RpcError(
          `RPC rpc_create_item_with_audit failed: ${error.message}`,
          "RPC_FAILED",
          error,
        );
      }

      return data;
    },

    async searchPlacesWithinRadius(params) {
      const { data, error } = await client.rpc(
        "search_places_within_radius",
        params,
      );

      if (error) {
        throw new RpcError(
          `RPC search_places_within_radius failed: ${error.message}`,
          "RPC_FAILED",
          error,
        );
      }

      return data ?? [];
    },

    async call<T>(functionName: string, params?: Record<string, unknown>) {
      const { data, error } = await client.rpc(
        functionName,
        params as Record<string, unknown>,
      );

      if (error) {
        throw new RpcError(
          `RPC ${functionName} failed: ${error.message}`,
          "RPC_FAILED",
          error,
        );
      }

      return data as T;
    },
  };
}

/**
 * Call an RPC function directly
 *
 * @param client - Supabase client
 * @param functionName - Name of the function
 * @param params - Function parameters
 * @returns Function result
 */
export async function callRpc<T = unknown>(
  client: SupabaseClient,
  functionName: string,
  params?: Record<string, unknown>,
): Promise<T> {
  const { data, error } = await client.rpc(
    functionName,
    params as Record<string, unknown>,
  );

  if (error) {
    throw new RpcError(
      `RPC ${functionName} failed: ${error.message}`,
      "RPC_FAILED",
      error,
    );
  }

  return data as T;
}
