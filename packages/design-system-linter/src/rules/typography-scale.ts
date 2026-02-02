/**
 * Typography Scale Rule
 * Ensures typography values follow the design system scale
 */

import type {
  LintRule,
  LintViolation,
  LintConfig,
  TokenConfig,
  Severity,
} from "../types/linter";
import { defaultTokenConfig } from "../types/linter";

/**
 * Find line number for a match
 */
function findLineNumber(content: string, matchIndex: number): number {
  const lines = content.slice(0, matchIndex).split("\n");
  return lines.length;
}

/**
 * Find closest value in scale
 */
function findClosestInScale(value: number, scale: number[]): number {
  return scale.reduce((prev, curr) =>
    Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev,
  );
}

/**
 * Create the typography-scale rule
 */
export const typographyScaleRule: LintRule = {
  id: "typography-scale",
  name: "Typography Scale",
  description:
    "Ensures font sizes and weights follow the design system typography scale.",
  severity: "warning",
  include: ["**/*.tsx", "**/*.ts", "**/*.jsx", "**/*.js"],
  exclude: ["**/tokens/**", "**/theme/**", "**/*.d.ts", "**/node_modules/**"],

  check(content: string, file: string, config: LintConfig): LintViolation[] {
    const violations: LintViolation[] = [];
    const tokens = { ...defaultTokenConfig, ...config.tokens };
    const severity =
      (config.rules["typography-scale"] as Severity) || "warning";

    // Check font sizes
    const fontSizeRegex = /fontSize\s*[:=]\s*(\d+(?:\.\d+)?)/g;
    let match: RegExpExecArray | null;

    while ((match = fontSizeRegex.exec(content)) !== null) {
      const fullMatch = match[0];
      const value = parseFloat(match[1] || "0");

      // Skip if it's in a comment
      const lineStart = content.lastIndexOf("\n", match.index) + 1;
      const lineContent = content.slice(lineStart, match.index);
      if (lineContent.includes("//") || lineContent.includes("/*")) {
        continue;
      }

      // Check if value is in the font size scale
      if (!tokens.fontSizes.includes(value)) {
        const closest = findClosestInScale(value, tokens.fontSizes);

        violations.push({
          rule: "typography-scale",
          severity,
          message: `Font size "${value}" is not in the typography scale`,
          file,
          line: findLineNumber(content, match.index),
          source: fullMatch.trim(),
          fix: `Use "${closest}" instead (closest value in typography scale) or use a text style like $textStyles.h1`,
        });
      }
    }

    // Check font weights
    const fontWeightRegex =
      /fontWeight\s*[:=]\s*['"]?(\d{3}|normal|bold)['"]?/g;

    while ((match = fontWeightRegex.exec(content)) !== null) {
      const fullMatch = match[0];
      const value = match[1];

      // Skip if it's in a comment
      const lineStart = content.lastIndexOf("\n", match.index) + 1;
      const lineContent = content.slice(lineStart, match.index);
      if (lineContent.includes("//") || lineContent.includes("/*")) {
        continue;
      }

      // Check if value is valid
      const validWeights = tokens.fontWeights.map((w) => String(w));
      if (value && !validWeights.includes(value)) {
        violations.push({
          rule: "typography-scale",
          severity,
          message: `Font weight "${value}" is not a standard weight`,
          file,
          line: findLineNumber(content, match.index),
          source: fullMatch.trim(),
          fix: `Use one of: ${validWeights.join(", ")}`,
        });
      }
    }

    return violations;
  },
};

export default typographyScaleRule;
