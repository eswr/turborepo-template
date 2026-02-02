/**
 * Common database query patterns
 */

import type { SupabaseClient } from "../clients/factory";
import type { Database } from "@acme/supabase-types";

type Tables = Database["public"]["Tables"];
type TableName = keyof Tables;

/**
 * Pagination options
 */
export interface PaginationOptions {
  /** Page number (1-indexed) */
  page?: number;
  /** Items per page */
  pageSize?: number;
  /** Order by column */
  orderBy?: string;
  /** Order direction */
  ascending?: boolean;
}

/**
 * Paginated result
 */
export interface PaginatedResult<T> {
  /** Data items */
  data: T[];
  /** Current page (1-indexed) */
  page: number;
  /** Items per page */
  pageSize: number;
  /** Total items (if available) */
  total?: number;
  /** Total pages (if available) */
  totalPages?: number;
  /** Has next page */
  hasNext: boolean;
  /** Has previous page */
  hasPrev: boolean;
}

const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 100;

/**
 * Paginate a query
 *
 * @param client - Supabase client
 * @param table - Table name
 * @param options - Pagination options
 * @returns Paginated result
 *
 * @example
 * ```typescript
 * const result = await paginate(client, 'items', {
 *   page: 1,
 *   pageSize: 20,
 *   orderBy: 'created_at',
 *   ascending: false,
 * });
 *
 * console.log(result.data); // Items for page 1
 * console.log(result.hasNext); // true if more pages
 * ```
 */
export async function paginate<T extends TableName>(
  client: SupabaseClient,
  table: T,
  options: PaginationOptions = {},
): Promise<PaginatedResult<Tables[T]["Row"]>> {
  const page = Math.max(1, options.page ?? 1);
  const pageSize = Math.min(
    MAX_PAGE_SIZE,
    Math.max(1, options.pageSize ?? DEFAULT_PAGE_SIZE),
  );
  const offset = (page - 1) * pageSize;

  let query = client
    .from(table)
    .select("*", { count: "estimated" })
    .range(offset, offset + pageSize - 1);

  if (options.orderBy) {
    query = query.order(options.orderBy, {
      ascending: options.ascending ?? false,
    });
  }

  const { data, error, count } = await query;

  if (error) throw error;

  const total = count ?? undefined;
  const totalPages = total ? Math.ceil(total / pageSize) : undefined;

  return {
    data: (data ?? []) as unknown as Tables[T]["Row"][],
    page,
    pageSize,
    total,
    totalPages,
    hasNext: totalPages ? page < totalPages : (data?.length ?? 0) === pageSize,
    hasPrev: page > 1,
  };
}

/**
 * Find a record by ID
 *
 * @param client - Supabase client
 * @param table - Table name
 * @param id - Record ID
 * @returns Record or null
 *
 * @example
 * ```typescript
 * const item = await findById(client, 'items', itemId);
 * if (item) {
 *   console.log(item.title);
 * }
 * ```
 */
export async function findById<T extends TableName>(
  client: SupabaseClient,
  table: T,
  id: string,
): Promise<Tables[T]["Row"] | null> {
  const { data, error } = await client
    .from(table)
    .select("*")
    .eq("id" as any, id)
    .single();

  if (error) {
    // PGRST116 = no rows returned
    if (error.code === "PGRST116") return null;
    throw error;
  }

  return data as unknown as Tables[T]["Row"];
}

/**
 * Find a single record matching filters
 *
 * @param client - Supabase client
 * @param table - Table name
 * @param filters - Column/value filters
 * @returns Record or null
 *
 * @example
 * ```typescript
 * const profile = await findOne(client, 'profiles', {
 *   user_id: userId,
 *   org_id: orgId,
 * });
 * ```
 */
export async function findOne<T extends TableName>(
  client: SupabaseClient,
  table: T,
  filters: Partial<Tables[T]["Row"]>,
): Promise<Tables[T]["Row"] | null> {
  let query = client.from(table).select("*");

  for (const [key, value] of Object.entries(filters)) {
    query = query.eq(key as string, value as any);
  }

  const { data, error } = await query.limit(1).single();

  if (error) {
    if (error.code === "PGRST116") return null;
    throw error;
  }

  return data as unknown as Tables[T]["Row"];
}

/**
 * Check if a record exists
 *
 * @param client - Supabase client
 * @param table - Table name
 * @param filters - Column/value filters
 * @returns true if exists
 *
 * @example
 * ```typescript
 * const exists = await exists(client, 'profiles', {
 *   user_id: userId,
 *   org_id: orgId,
 * });
 * ```
 */
export async function exists<T extends TableName>(
  client: SupabaseClient,
  table: T,
  filters: Partial<Tables[T]["Row"]>,
): Promise<boolean> {
  let query = client.from(table).select("id", { count: "exact", head: true });

  for (const [key, value] of Object.entries(filters)) {
    query = query.eq(key as string, value as any);
  }

  const { count, error } = await query;

  if (error) throw error;

  return (count ?? 0) > 0;
}

/**
 * Count records matching filters
 *
 * @param client - Supabase client
 * @param table - Table name
 * @param filters - Optional column/value filters
 * @returns Count of matching records
 *
 * @example
 * ```typescript
 * const itemCount = await count(client, 'items', {
 *   org_id: orgId,
 *   status: 'active',
 * });
 * ```
 */
export async function count<T extends TableName>(
  client: SupabaseClient,
  table: T,
  filters?: Partial<Tables[T]["Row"]>,
): Promise<number> {
  let query = client.from(table).select("*", { count: "exact", head: true });

  if (filters) {
    for (const [key, value] of Object.entries(filters)) {
      query = query.eq(key as string, value as any);
    }
  }

  const { count: resultCount, error } = await query;

  if (error) throw error;

  return resultCount ?? 0;
}

/**
 * Upsert a record (insert or update)
 *
 * @param client - Supabase client
 * @param table - Table name
 * @param data - Record data
 * @param options - Upsert options
 * @returns Upserted record
 */
export async function upsert<T extends TableName>(
  client: SupabaseClient,
  table: T,
  data: Tables[T]["Insert"],
  options?: {
    onConflict?: string;
    ignoreDuplicates?: boolean;
  },
): Promise<Tables[T]["Row"]> {
  const { data: result, error } = await client
    .from(table)
    .upsert(data as any, {
      onConflict: options?.onConflict,
      ignoreDuplicates: options?.ignoreDuplicates,
    })
    .select()
    .single();

  if (error) throw error;

  return result as unknown as Tables[T]["Row"];
}
