/**
 * Token Usage Rule
 * Ensures design tokens are used instead of raw values
 */

import type {
  LintRule,
  LintViolation,
  LintConfig,
  Severity,
} from "../types/linter";

/**
 * Patterns that indicate proper token usage
 */
const TOKEN_PATTERNS = [
  /\$\w+/, // $ prefix tokens
  /theme\.\w+/, // theme.property
  /tokens\.\w+/, // tokens.property
  /colors\.\w+/, // colors.property
  /spacing\.\w+/, // spacing.property
  /var\(--[\w-]+\)/, // CSS variables
  /StyleSheet\.hairlineWidth/, // React Native constants
];

/**
 * Find line number for a match
 */
function findLineNumber(content: string, matchIndex: number): number {
  const lines = content.slice(0, matchIndex).split("\n");
  return lines.length;
}

/**
 * Check if a value uses a token
 */
function usesToken(value: string): boolean {
  return TOKEN_PATTERNS.some((pattern) => pattern.test(value));
}

/**
 * Create the token-usage rule
 */
export const tokenUsageRule: LintRule = {
  id: "token-usage",
  name: "Token Usage",
  description: "Encourages use of design tokens instead of raw values.",
  severity: "warning",
  include: ["**/*.tsx", "**/*.ts", "**/*.jsx", "**/*.js"],
  exclude: ["**/tokens/**", "**/theme/**", "**/*.d.ts", "**/node_modules/**"],

  check(content: string, file: string, config: LintConfig): LintViolation[] {
    const violations: LintViolation[] = [];
    const severity = (config.rules["token-usage"] as Severity) || "warning";

    // Check for inline styles without tokens
    const stylePattern = /style\s*=\s*\{\{([^}]+)\}\}/g;
    let match: RegExpExecArray | null;

    while ((match = stylePattern.exec(content)) !== null) {
      const styleContent = match[1];

      if (!styleContent) continue;

      // Skip if it's mostly token references
      if (usesToken(styleContent)) {
        continue;
      }

      // Check for common inline value patterns
      const inlineValuePatterns = [
        { pattern: /color\s*:\s*['"]#[0-9A-Fa-f]+['"]/, name: "color" },
        {
          pattern: /backgroundColor\s*:\s*['"]#[0-9A-Fa-f]+['"]/,
          name: "backgroundColor",
        },
        { pattern: /(?:margin|padding)\w*\s*:\s*\d+/, name: "spacing" },
        { pattern: /fontSize\s*:\s*\d+/, name: "fontSize" },
        { pattern: /borderRadius\s*:\s*\d+/, name: "borderRadius" },
      ];

      for (const { pattern, name } of inlineValuePatterns) {
        if (pattern.test(styleContent)) {
          violations.push({
            rule: "token-usage",
            severity,
            message: `Inline ${name} value should use design token`,
            file,
            line: findLineNumber(content, match.index),
            source:
              styleContent.slice(0, 60) +
              (styleContent.length > 60 ? "..." : ""),
            fix: `Use design tokens like $colors.primary, $spacing.md, or $radii.md`,
          });
          break; // Only report once per style block
        }
      }
    }

    // Check for magic numbers in StyleSheet.create
    const styleSheetPattern =
      /StyleSheet\.create\(\{([^}]+(?:\{[^}]*\}[^}]*)*)\}\)/gs;

    while ((match = styleSheetPattern.exec(content)) !== null) {
      const sheetContent = match[1];

      if (!sheetContent) continue;

      // Look for potential magic numbers
      const magicNumberPattern = /:\s*(\d+)(?![0-9.])/g;
      let numMatch: RegExpExecArray | null;

      while ((numMatch = magicNumberPattern.exec(sheetContent)) !== null) {
        const value = parseInt(numMatch[1] || "0", 10);

        // Skip small values and common safe values
        if (value <= 2 || value === 100 || value === 1000) {
          continue;
        }

        // Check if it's a common spacing/size value
        const isStandardValue = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64].includes(
          value,
        );

        if (!isStandardValue) {
          // This might be a magic number
          const startIndex = Math.max(0, (numMatch.index || 0) - 30);
          const endIndex = (numMatch.index || 0) + 10;
          const context = sheetContent.slice(startIndex, endIndex);

          // Don't flag if it's clearly not a spacing/size value
          if (/flex|opacity|zIndex|aspectRatio/i.test(context)) {
            continue;
          }

          violations.push({
            rule: "token-usage",
            severity: "info",
            message: `Value "${value}" might be better expressed as a design token`,
            file,
            line: findLineNumber(content, match.index + numMatch.index),
            source: context.trim(),
            fix: `Consider using a spacing token or defining a custom token`,
          });
        }
      }
    }

    return violations;
  },
};

export default tokenUsageRule;
