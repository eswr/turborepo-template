#!/usr/bin/env bun
/**
 * Validate Supabase environment variables
 *
 * Run: bun run skills/supabase-backend/scripts/validate-env.ts
 */

import {
  validateEnv,
  printEnvStatus,
} from "../../../packages/supabase-backend/src/env/validate";

printEnvStatus();

const result = validateEnv();
process.exit(result.valid ? 0 : 1);
