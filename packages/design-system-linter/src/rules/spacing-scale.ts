/**
 * Spacing Scale Rule
 * Ensures spacing values follow the design system scale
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
 * Spacing properties to check
 */
const SPACING_PROPERTIES = [
  // Margin
  "margin",
  "marginTop",
  "marginRight",
  "marginBottom",
  "marginLeft",
  "marginHorizontal",
  "marginVertical",
  "m",
  "mt",
  "mr",
  "mb",
  "ml",
  "mx",
  "my",

  // Padding
  "padding",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "paddingHorizontal",
  "paddingVertical",
  "p",
  "pt",
  "pr",
  "pb",
  "pl",
  "px",
  "py",

  // Gap
  "gap",
  "rowGap",
  "columnGap",

  // Position
  "top",
  "right",
  "bottom",
  "left",

  // Size (when used for spacing)
  "width",
  "height",
  "minWidth",
  "minHeight",
  "maxWidth",
  "maxHeight",
];

/**
 * Find closest spacing value in scale
 */
function findClosestInScale(value: number, scale: number[]): number {
  return scale.reduce((prev, curr) =>
    Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev,
  );
}

/**
 * Find line number for a match
 */
function findLineNumber(content: string, matchIndex: number): number {
  const lines = content.slice(0, matchIndex).split("\n");
  return lines.length;
}

/**
 * Create the spacing-scale rule
 */
export const spacingScaleRule: LintRule = {
  id: "spacing-scale",
  name: "Spacing Scale",
  description: "Ensures spacing values follow the design system spacing scale.",
  severity: "warning",
  include: ["**/*.tsx", "**/*.ts", "**/*.jsx", "**/*.js"],
  exclude: ["**/tokens/**", "**/theme/**", "**/*.d.ts", "**/node_modules/**"],

  check(content: string, file: string, config: LintConfig): LintViolation[] {
    const violations: LintViolation[] = [];
    const tokens = { ...defaultTokenConfig, ...config.tokens };
    const severity = (config.rules["spacing-scale"] as Severity) || "warning";

    // Build regex for spacing properties
    const propertyPattern = SPACING_PROPERTIES.join("|");
    const spacingRegex = new RegExp(
      `(?:${propertyPattern})\\s*[:=]\\s*(\\d+(?:\\.\\d+)?)(\\s|,|\\}|;|$)`,
      "g",
    );

    let match: RegExpExecArray | null;

    while ((match = spacingRegex.exec(content)) !== null) {
      const fullMatch = match[0];
      const value = parseFloat(match[1] || "0");

      // Skip if it's in a comment
      const lineStart = content.lastIndexOf("\n", match.index) + 1;
      const lineContent = content.slice(lineStart, match.index);
      if (lineContent.includes("//") || lineContent.includes("/*")) {
        continue;
      }

      // Check if value is in the spacing scale
      if (!tokens.spacing.includes(value)) {
        const closest = findClosestInScale(value, tokens.spacing);

        // Don't report if the value is very close to a valid value (could be calculated)
        if (Math.abs(value - closest) > 1) {
          violations.push({
            rule: "spacing-scale",
            severity,
            message: `Spacing value "${value}" is not in the design system scale`,
            file,
            line: findLineNumber(content, match.index),
            source: fullMatch.trim(),
            fix: `Use "${closest}" instead (closest value in spacing scale)`,
          });
        }
      }
    }

    return violations;
  },
};

export default spacingScaleRule;
