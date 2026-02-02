/**
 * Linter Types
 * Type definitions for design system linting
 */

export type Severity = "error" | "warning" | "info";

export interface LintViolation {
  /** Rule that was violated */
  rule: string;
  /** Severity level */
  severity: Severity;
  /** Violation message */
  message: string;
  /** File path */
  file: string;
  /** Line number */
  line: number;
  /** Column number */
  column?: number;
  /** Source code snippet */
  source?: string;
  /** Suggested fix */
  fix?: string;
}

export interface LintResult {
  /** File path */
  file: string;
  /** Violations found */
  violations: LintViolation[];
  /** Whether file passed */
  passed: boolean;
}

export interface LintSummary {
  /** Total files checked */
  totalFiles: number;
  /** Files with violations */
  filesWithViolations: number;
  /** Total errors */
  errors: number;
  /** Total warnings */
  warnings: number;
  /** Total info messages */
  infos: number;
  /** All violations */
  violations: LintViolation[];
  /** Whether linting passed */
  passed: boolean;
}

export interface LintRule {
  /** Rule ID */
  id: string;
  /** Rule name */
  name: string;
  /** Rule description */
  description: string;
  /** Default severity */
  severity: Severity;
  /** File patterns to check */
  include?: string[];
  /** File patterns to exclude */
  exclude?: string[];
  /** Check function */
  check: (content: string, file: string, config: LintConfig) => LintViolation[];
}

export interface LintConfig {
  /** Rules to enable */
  rules: Record<string, Severity | "off">;
  /** Files to include */
  include: string[];
  /** Files to exclude */
  exclude: string[];
  /** Custom token values */
  tokens?: {
    colors?: string[];
    spacing?: number[];
    radii?: number[];
    fontSizes?: number[];
    fontWeights?: string[];
  };
  /** Fix violations automatically where possible */
  fix?: boolean;
  /** Report format */
  format?: "text" | "json";
}

export interface TokenConfig {
  /** Valid color tokens */
  colors: string[];
  /** Valid spacing values */
  spacing: number[];
  /** Valid border radius values */
  radii: number[];
  /** Valid font sizes */
  fontSizes: number[];
  /** Valid font weights */
  fontWeights: (string | number)[];
  /** Color patterns to allow (regex) */
  colorPatterns?: RegExp[];
}

export const defaultTokenConfig: TokenConfig = {
  colors: [
    // Allow token references
    "$colors.",
    "$primary",
    "$secondary",
    "$success",
    "$error",
    "$warning",
    "$info",
    // Allow semantic tokens
    "transparent",
    "inherit",
    "currentColor",
  ],
  spacing: [
    0, 1, 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96,
  ],
  radii: [0, 2, 4, 6, 8, 12, 16, 24, 9999],
  fontSizes: [
    10, 11, 12, 13, 14, 15, 16, 18, 20, 24, 28, 32, 36, 40, 48, 56, 64,
  ],
  fontWeights: [
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
    "normal",
    "bold",
  ],
  colorPatterns: [
    /^\$\w+/, // Token references starting with $
    /^var\(--[\w-]+\)/, // CSS variables
  ],
};
