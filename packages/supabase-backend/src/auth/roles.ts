/**
 * Role and scope enforcement helpers
 */

import { AuthError } from "../errors/errors";
import type { AuthUser } from "./user";

/**
 * User roles in the system
 */
export type UserRole = "admin" | "member" | "viewer" | string;

/**
 * Common scopes/permissions
 */
export type Scope = "read" | "write" | "delete" | "admin" | string;

/**
 * Role hierarchy (higher index = more permissions)
 */
const ROLE_HIERARCHY: UserRole[] = ["viewer", "member", "admin"];

/**
 * Check if user has a specific role
 *
 * @param user - Authenticated user
 * @param role - Required role
 * @returns true if user has the role
 */
export function hasRole(user: AuthUser, role: UserRole): boolean {
  if (!user.role) return false;

  const userRoleIndex = ROLE_HIERARCHY.indexOf(user.role);
  const requiredRoleIndex = ROLE_HIERARCHY.indexOf(role);

  // If roles aren't in hierarchy, do exact match
  if (userRoleIndex === -1 || requiredRoleIndex === -1) {
    return user.role === role;
  }

  // User has role if their role is >= required role in hierarchy
  return userRoleIndex >= requiredRoleIndex;
}

/**
 * Require user to have a specific role
 *
 * @param user - Authenticated user
 * @param role - Required role
 * @throws AuthError if user doesn't have the role
 *
 * @example
 * ```typescript
 * const user = await requireUser(req);
 * requireRole(user, 'admin');
 * // User is guaranteed to be admin
 * ```
 */
export function requireRole(user: AuthUser, role: UserRole): void {
  if (!hasRole(user, role)) {
    throw new AuthError(
      `Insufficient permissions. Required role: ${role}`,
      "FORBIDDEN",
    );
  }
}

/**
 * Check if user has a specific scope/permission
 *
 * Scopes are typically stored in app_metadata.scopes array
 *
 * @param user - Authenticated user
 * @param scope - Required scope
 * @returns true if user has the scope
 */
export function hasScope(user: AuthUser, scope: Scope): boolean {
  const scopes = user.appMetadata?.scopes as string[] | undefined;
  if (!scopes || !Array.isArray(scopes)) {
    return false;
  }

  // Admin scope grants everything
  if (scopes.includes("admin")) {
    return true;
  }

  return scopes.includes(scope);
}

/**
 * Require user to have a specific scope
 *
 * @param user - Authenticated user
 * @param scope - Required scope
 * @throws AuthError if user doesn't have the scope
 */
export function requireScope(user: AuthUser, scope: Scope): void {
  if (!hasScope(user, scope)) {
    throw new AuthError(
      `Insufficient permissions. Required scope: ${scope}`,
      "FORBIDDEN",
    );
  }
}

/**
 * Check if user has any of the specified roles
 */
export function hasAnyRole(user: AuthUser, roles: UserRole[]): boolean {
  return roles.some((role) => hasRole(user, role));
}

/**
 * Check if user has all of the specified scopes
 */
export function hasAllScopes(user: AuthUser, scopes: Scope[]): boolean {
  return scopes.every((scope) => hasScope(user, scope));
}

/**
 * Check if user has any of the specified scopes
 */
export function hasAnyScope(user: AuthUser, scopes: Scope[]): boolean {
  return scopes.some((scope) => hasScope(user, scope));
}

/**
 * Require user to have any of the specified roles
 */
export function requireAnyRole(user: AuthUser, roles: UserRole[]): void {
  if (!hasAnyRole(user, roles)) {
    throw new AuthError(
      `Insufficient permissions. Required one of: ${roles.join(", ")}`,
      "FORBIDDEN",
    );
  }
}

/**
 * Check if user is admin
 */
export function isAdmin(user: AuthUser): boolean {
  return hasRole(user, "admin");
}

/**
 * Require user to be admin
 */
export function requireAdmin(user: AuthUser): void {
  requireRole(user, "admin");
}
