/**
 * Environment variable validation
 */

/**
 * Environment configuration
 */
export interface EnvConfig {
  /** Supabase URL */
  SUPABASE_URL: string;
  /** Supabase anon key */
  SUPABASE_ANON_KEY: string;
  /** Supabase service role key (optional for client-only use) */
  SUPABASE_SERVICE_ROLE_KEY?: string;
  /** Database URL for direct connection (optional) */
  DATABASE_URL?: string;
}

/**
 * Required environment variables
 */
const REQUIRED_VARS = ["SUPABASE_URL", "SUPABASE_ANON_KEY"] as const;

/**
 * Optional environment variables
 */
const OPTIONAL_VARS = ["SUPABASE_SERVICE_ROLE_KEY", "DATABASE_URL"] as const;

/**
 * Get an environment variable (returns undefined if not set)
 *
 * @param name - Variable name
 * @returns Variable value or undefined
 */
export function getEnv(name: string): string | undefined {
  // Node.js
  if (typeof process !== "undefined" && process.env) {
    return process.env[name];
  }

  // Deno
  if (typeof globalThis !== "undefined" && (globalThis as any).Deno) {
    return (
      (globalThis as any).Deno as unknown as {
        env: { get(name: string): string | undefined };
      }
    ).env.get(name);
  }

  // Browser (shouldn't be used, but handle gracefully)
  return undefined;
}

/**
 * Require an environment variable (throws if not set)
 *
 * @param name - Variable name
 * @returns Variable value
 * @throws Error if variable is not set
 */
export function requireEnv(name: string): string {
  const value = getEnv(name);
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

/**
 * Validation result
 */
export interface ValidationResult {
  /** Whether validation passed */
  valid: boolean;
  /** Missing required variables */
  missing: string[];
  /** Missing optional variables (for info) */
  missingOptional: string[];
  /** All loaded variables */
  loaded: string[];
}

/**
 * Validate all required environment variables
 *
 * @returns Validation result
 *
 * @example
 * ```typescript
 * const result = validateEnv();
 * if (!result.valid) {
 *   console.error('Missing env vars:', result.missing);
 *   process.exit(1);
 * }
 * ```
 */
export function validateEnv(): ValidationResult {
  const missing: string[] = [];
  const missingOptional: string[] = [];
  const loaded: string[] = [];

  for (const name of REQUIRED_VARS) {
    const value = getEnv(name);
    if (!value) {
      missing.push(name);
    } else {
      loaded.push(name);
    }
  }

  for (const name of OPTIONAL_VARS) {
    const value = getEnv(name);
    if (!value) {
      missingOptional.push(name);
    } else {
      loaded.push(name);
    }
  }

  return {
    valid: missing.length === 0,
    missing,
    missingOptional,
    loaded,
  };
}

/**
 * Get all environment configuration
 *
 * @returns Environment config (throws if required vars missing)
 */
export function getEnvConfig(): EnvConfig {
  return {
    SUPABASE_URL: requireEnv("SUPABASE_URL"),
    SUPABASE_ANON_KEY: requireEnv("SUPABASE_ANON_KEY"),
    SUPABASE_SERVICE_ROLE_KEY: getEnv("SUPABASE_SERVICE_ROLE_KEY"),
    DATABASE_URL: getEnv("DATABASE_URL"),
  };
}

/**
 * Print environment validation status (for scripts)
 */
export function printEnvStatus(): void {
  const result = validateEnv();

  console.log("=== Environment Validation ===\n");

  if (result.valid) {
    console.log("Status: VALID\n");
  } else {
    console.log("Status: INVALID\n");
  }

  console.log("Loaded variables:");
  for (const name of result.loaded) {
    // Mask sensitive values
    const value = getEnv(name);
    const masked =
      name.includes("KEY") || name.includes("SECRET")
        ? `${value?.slice(0, 10)}...`
        : value;
    console.log(`  ${name}=${masked}`);
  }

  if (result.missing.length > 0) {
    console.log("\nMissing required variables:");
    for (const name of result.missing) {
      console.log(`  ${name}`);
    }
  }

  if (result.missingOptional.length > 0) {
    console.log("\nMissing optional variables:");
    for (const name of result.missingOptional) {
      console.log(`  ${name}`);
    }
  }

  console.log("");
}

// If run directly, print status
if (import.meta.url === `file://${process.argv[1]}`) {
  printEnvStatus();
  const result = validateEnv();
  process.exit(result.valid ? 0 : 1);
}
