/**
 * Design System Linter
 *
 * A linter for enforcing design system consistency.
 * Checks for hardcoded colors, non-standard spacing, typography issues,
 * and missing component states.
 *
 * @example
 * ```typescript
 * import { lint, defaultConfig } from '@jukebox/design-system-linter';
 *
 * // Run linting
 * const results = await lint({
 *   ...defaultConfig,
 *   include: ['src/**\/*.tsx'],
 * });
 *
 * console.log(results.passed ? 'All good!' : `Found ${results.errors} errors`);
 * ```
 */

export * from "./types";
export * from "./rules";
export * from "./reporters";

import { glob } from "glob";
import { readFileSync } from "fs";
import type {
  LintConfig,
  LintSummary,
  LintViolation,
  LintResult,
} from "./types/linter";
import { allRules, defaultRuleConfig } from "./rules";
import { formatReport, formatAsJson } from "./reporters/text-reporter";

/**
 * Default lint configuration
 */
export const defaultConfig: LintConfig = {
  rules: defaultRuleConfig,
  include: ["**/*.tsx", "**/*.ts", "**/*.jsx", "**/*.js"],
  exclude: [
    "**/node_modules/**",
    "**/dist/**",
    "**/*.d.ts",
    "**/tokens/**",
    "**/theme/**",
  ],
  format: "text",
};

/**
 * Lint a single file
 */
export function lintFile(
  filePath: string,
  content: string,
  config: LintConfig,
): LintResult {
  const violations: LintViolation[] = [];

  for (const rule of allRules) {
    // Check if rule is enabled
    const ruleConfig = config.rules[rule.id];
    if (ruleConfig === "off") {
      continue;
    }

    // Check if file matches rule's include/exclude patterns
    if (rule.include) {
      const matches = rule.include.some((pattern) => {
        const regex = new RegExp(
          pattern.replace(/\*/g, ".*").replace(/\?/g, "."),
        );
        return regex.test(filePath);
      });
      if (!matches) continue;
    }

    if (rule.exclude) {
      const excluded = rule.exclude.some((pattern) => {
        const regex = new RegExp(
          pattern.replace(/\*/g, ".*").replace(/\?/g, "."),
        );
        return regex.test(filePath);
      });
      if (excluded) continue;
    }

    // Run the rule
    const ruleViolations = rule.check(content, filePath, config);
    violations.push(...ruleViolations);
  }

  return {
    file: filePath,
    violations,
    passed: violations.filter((v) => v.severity === "error").length === 0,
  };
}

/**
 * Lint files matching a pattern
 */
export async function lint(
  config: Partial<LintConfig> = {},
): Promise<LintSummary> {
  const mergedConfig: LintConfig = {
    ...defaultConfig,
    ...config,
    rules: { ...defaultConfig.rules, ...config.rules },
  };

  // Find files to lint
  const files = await glob(mergedConfig.include, {
    ignore: mergedConfig.exclude,
    nodir: true,
  });

  const allViolations: LintViolation[] = [];
  let filesWithViolations = 0;

  for (const file of files) {
    try {
      const content = readFileSync(file, "utf-8");
      const result = lintFile(file, content, mergedConfig);

      if (result.violations.length > 0) {
        filesWithViolations++;
        allViolations.push(...result.violations);
      }
    } catch (error) {
      // Skip files that can't be read
      console.error(`Error reading ${file}:`, error);
    }
  }

  const errors = allViolations.filter((v) => v.severity === "error").length;
  const warnings = allViolations.filter((v) => v.severity === "warning").length;
  const infos = allViolations.filter((v) => v.severity === "info").length;

  return {
    totalFiles: files.length,
    filesWithViolations,
    errors,
    warnings,
    infos,
    violations: allViolations,
    passed: errors === 0,
  };
}

/**
 * Format lint results
 */
export function format(
  summary: LintSummary,
  format: "text" | "json" = "text",
): string {
  return format === "json" ? formatAsJson(summary) : formatReport(summary);
}

/**
 * Create a custom lint configuration
 */
export function createConfig(overrides: Partial<LintConfig>): LintConfig {
  return {
    ...defaultConfig,
    ...overrides,
    rules: { ...defaultConfig.rules, ...overrides.rules },
  };
}
