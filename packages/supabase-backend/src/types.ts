/**
 * Core types for @jukebox/supabase-backend
 */

import type { Database } from "@acme/supabase-types";

/**
 * Public schema tables
 */
export type Tables = Database["public"]["Tables"];

/**
 * Table names in the public schema
 */
export type TableName = keyof Tables;

/**
 * Row type for a table
 */
export type Row<T extends TableName> = Tables[T]["Row"];

/**
 * Insert type for a table
 */
export type Insert<T extends TableName> = Tables[T]["Insert"];

/**
 * Update type for a table
 */
export type Update<T extends TableName> = Tables[T]["Update"];

/**
 * Public schema functions (RPCs)
 */
export type Functions = Database["public"]["Functions"];

/**
 * Function names in the public schema
 */
export type FunctionName = keyof Functions;

/**
 * Public schema enums
 */
export type Enums = Database["public"]["Enums"];

/**
 * Item status enum
 */
export type ItemStatus = Enums["item_status"];

/**
 * Common query options
 */
export interface QueryOptions {
  /** Columns to select */
  select?: string;
  /** Order by column */
  orderBy?: string;
  /** Order direction */
  ascending?: boolean;
  /** Limit results */
  limit?: number;
  /** Offset for pagination */
  offset?: number;
}

/**
 * Result wrapper type
 */
export interface Result<T> {
  data: T | null;
  error: Error | null;
}

/**
 * Async result type
 */
export type AsyncResult<T> = Promise<Result<T>>;

/**
 * User profile with org membership
 */
export interface UserProfile {
  id: string;
  user_id: string;
  org_id: string;
  role: string;
  display_name: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * Organization
 */
export interface Organization {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
}

/**
 * Client context for operations
 */
export interface ClientContext {
  /** User ID from JWT */
  userId?: string;
  /** Organization ID */
  orgId?: string;
  /** User role */
  role?: string;
  /** Test run ID (for test isolation) */
  testRunId?: string;
}
