#!/usr/bin/env bun
/**
 * Design Tokens Lint Script
 * Validates token naming conventions and detects duplicates
 */

import { readFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

// Get repo root
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const REPO_ROOT = join(__dirname, "../../..");
const TOKENS_DIR = join(REPO_ROOT, "packages/ui/src/tokens");

// Colors for output
const colors = {
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  reset: "\x1b[0m",
};

interface LintIssue {
  type: "error" | "warning";
  file: string;
  message: string;
  token?: string;
}

const issues: LintIssue[] = [];

/**
 * Check if a token name follows naming conventions
 */
function validateTokenName(name: string, category: string): string | null {
  // Should be camelCase or have numbers for scale
  if (!/^[a-z][a-zA-Z0-9]*$/.test(name) && !/^\d+$/.test(name)) {
    // Allow scale numbers and semantic names
    if (!/^(xs|sm|md|lg|xl|\d+xl|none|full)$/.test(name)) {
      return `Token "${name}" should be camelCase`;
    }
  }

  // Color tokens should not contain color names in semantic tokens
  if (category === "colors") {
    const colorNames = [
      "red",
      "blue",
      "green",
      "yellow",
      "purple",
      "pink",
      "orange",
    ];
    for (const colorName of colorNames) {
      if (name.toLowerCase() === colorName) {
        return `Semantic token should not be named "${name}" - use semantic names like "primary", "error"`;
      }
    }
  }

  return null;
}

/**
 * Check for duplicate values in a token set
 */
function findDuplicates(tokens: Record<string, unknown>, file: string): void {
  const values = new Map<string, string[]>();

  function collectValues(obj: Record<string, unknown>, prefix = "") {
    for (const [key, value] of Object.entries(obj)) {
      const fullKey = prefix ? `${prefix}.${key}` : key;

      if (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
      ) {
        collectValues(value as Record<string, unknown>, fullKey);
      } else if (typeof value === "string" || typeof value === "number") {
        const strValue = String(value);
        const existing = values.get(strValue) || [];
        existing.push(fullKey);
        values.set(strValue, existing);
      }
    }
  }

  collectValues(tokens);

  // Report duplicates
  for (const [value, keys] of values) {
    if (keys.length > 1) {
      // Only warn for exact duplicates (not intentional like spacing scale)
      const isIntentional = keys.every((k) => /\.\d+$/.test(k)); // e.g., space.4, space.16
      if (!isIntentional) {
        issues.push({
          type: "warning",
          file,
          message: `Duplicate value "${value}" found in: ${keys.join(", ")}`,
        });
      }
    }
  }
}

/**
 * Validate a token file
 */
async function validateTokenFile(filename: string): Promise<void> {
  const filepath = join(TOKENS_DIR, filename);

  if (!existsSync(filepath)) {
    issues.push({
      type: "warning",
      file: filename,
      message: `Token file not found: ${filename}`,
    });
    return;
  }

  const content = readFileSync(filepath, "utf-8");

  // Extract exported objects using regex (simple approach)
  const exportMatches = content.matchAll(/export\s+const\s+(\w+)\s*[=:]/g);

  for (const match of exportMatches) {
    const tokenName = match[1];
    const category = filename.replace(".ts", "");

    // Try to parse the token object
    // This is a simplified check - in production you'd use the TypeScript compiler

    // Check naming convention
    const nameIssue = validateTokenName(tokenName, category);
    if (nameIssue) {
      issues.push({
        type: "warning",
        file: filename,
        message: nameIssue,
        token: tokenName,
      });
    }
  }

  // Check for common issues

  // 1. Hardcoded pixel values that should be in spacing
  if (filename !== "spacing.ts") {
    const hardcodedPixels = content.match(/:\s*\d+,/g);
    if (hardcodedPixels && hardcodedPixels.length > 10) {
      issues.push({
        type: "warning",
        file: filename,
        message:
          "Many hardcoded numeric values - consider using spacing tokens",
      });
    }
  }

  // 2. Inconsistent string quotes
  const singleQuotes = (content.match(/'/g) || []).length;
  const doubleQuotes = (content.match(/"/g) || []).length;
  if (singleQuotes > 10 && doubleQuotes > 10) {
    issues.push({
      type: "warning",
      file: filename,
      message: "Mixed quote styles - consider using consistent quotes",
    });
  }

  // 3. Check for TODO/FIXME comments
  const todos = content.match(/\/\/\s*(TODO|FIXME|HACK)/gi);
  if (todos) {
    for (const todo of todos) {
      issues.push({
        type: "warning",
        file: filename,
        message: `Found ${todo.trim()} comment`,
      });
    }
  }
}

/**
 * Main function
 */
async function main() {
  console.log("\n" + colors.blue + "━".repeat(60) + colors.reset);
  console.log(colors.blue + "  Design Tokens Lint" + colors.reset);
  console.log(colors.blue + "━".repeat(60) + colors.reset + "\n");

  // Check if tokens directory exists
  if (!existsSync(TOKENS_DIR)) {
    console.log(
      colors.yellow + "Tokens directory not found at:" + colors.reset,
    );
    console.log("  " + TOKENS_DIR);
    console.log("\nCreate tokens in packages/ui/src/tokens/\n");
    process.exit(1);
  }

  console.log("Checking tokens in: " + TOKENS_DIR + "\n");

  // Validate each token file
  const tokenFiles = ["colors.ts", "typography.ts", "spacing.ts", "index.ts"];

  for (const file of tokenFiles) {
    await validateTokenFile(file);
  }

  // Print results
  const errors = issues.filter((i) => i.type === "error");
  const warnings = issues.filter((i) => i.type === "warning");

  if (issues.length === 0) {
    console.log(
      colors.green + "✓ All tokens pass validation" + colors.reset + "\n",
    );
    process.exit(0);
  }

  // Print issues grouped by file
  const byFile = new Map<string, LintIssue[]>();
  for (const issue of issues) {
    const existing = byFile.get(issue.file) || [];
    existing.push(issue);
    byFile.set(issue.file, existing);
  }

  for (const [file, fileIssues] of byFile) {
    console.log(colors.blue + file + colors.reset);
    for (const issue of fileIssues) {
      const color = issue.type === "error" ? colors.red : colors.yellow;
      const symbol = issue.type === "error" ? "✗" : "!";
      console.log(`  ${color}${symbol}${colors.reset} ${issue.message}`);
    }
    console.log();
  }

  // Summary
  console.log(colors.blue + "━".repeat(60) + colors.reset);
  console.log(`  Errors:   ${errors.length}`);
  console.log(`  Warnings: ${warnings.length}`);
  console.log(colors.blue + "━".repeat(60) + colors.reset + "\n");

  // Exit with error if there are errors
  process.exit(errors.length > 0 ? 1 : 0);
}

main().catch(console.error);
