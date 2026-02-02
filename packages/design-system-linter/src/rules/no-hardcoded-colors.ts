/**
 * No Hardcoded Colors Rule
 * Detects hardcoded color values that should use design tokens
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
 * Regex patterns for detecting hardcoded colors
 */
const COLOR_PATTERNS = {
  // Hex colors: #FFF, #FFFFFF, #FFFFFFFF
  hex: /#([0-9A-Fa-f]{3}){1,2}([0-9A-Fa-f]{2})?/g,

  // RGB/RGBA: rgb(255, 255, 255), rgba(255, 255, 255, 0.5)
  rgb: /rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(,\s*[\d.]+)?\s*\)/g,

  // HSL/HSLA: hsl(0, 0%, 100%), hsla(0, 0%, 100%, 0.5)
  hsl: /hsla?\(\s*\d+\s*,\s*[\d.]+%\s*,\s*[\d.]+%\s*(,\s*[\d.]+)?\s*\)/g,

  // Named colors (common ones that are likely mistakes)
  named:
    /\b(red|blue|green|yellow|orange|purple|pink|white|black|gray|grey)\b(?![-\w])/gi,
};

/**
 * Contexts where colors are typically used
 */
const COLOR_CONTEXTS = [
  "color:",
  "backgroundColor:",
  "background:",
  "borderColor:",
  "borderTopColor:",
  "borderRightColor:",
  "borderBottomColor:",
  "borderLeftColor:",
  "shadowColor:",
  "tintColor:",
  "textShadowColor:",
  "fill:",
  "stroke:",
  // StyleSheet patterns
  "'color':",
  "'backgroundColor':",
  "'borderColor':",
  // JSX patterns
  "color=",
  "backgroundColor=",
  "bg=",
  "borderColor=",
];

/**
 * Check if a color value is allowed
 */
function isAllowedColor(color: string, tokens: TokenConfig): boolean {
  // Check if it's a token reference
  if (tokens.colors.some((t) => color.startsWith(t))) {
    return true;
  }

  // Check against patterns
  if (tokens.colorPatterns) {
    for (const pattern of tokens.colorPatterns) {
      if (pattern.test(color)) {
        return true;
      }
    }
  }

  // Allow transparent
  if (
    color === "transparent" ||
    color === "inherit" ||
    color === "currentColor"
  ) {
    return true;
  }

  return false;
}

/**
 * Find line number for a match
 */
function findLineNumber(content: string, matchIndex: number): number {
  const lines = content.slice(0, matchIndex).split("\n");
  return lines.length;
}

/**
 * Get source context around a match
 */
function getSourceContext(
  content: string,
  matchIndex: number,
  matchLength: number,
): string {
  const start = Math.max(0, matchIndex - 20);
  const end = Math.min(content.length, matchIndex + matchLength + 20);
  return content.slice(start, end).replace(/\n/g, " ");
}

/**
 * Check if match is in a color context
 */
function isInColorContext(content: string, matchIndex: number): boolean {
  // Look at the 50 characters before the match
  const before = content.slice(Math.max(0, matchIndex - 50), matchIndex);

  for (const context of COLOR_CONTEXTS) {
    if (before.includes(context)) {
      return true;
    }
  }

  // Check if it's in a style prop
  if (/style\s*=\s*\{\{/.test(before)) {
    return true;
  }

  // Check if it's in StyleSheet.create
  if (
    /StyleSheet\.create/.test(
      content.slice(Math.max(0, matchIndex - 500), matchIndex),
    )
  ) {
    return true;
  }

  return false;
}

/**
 * Create the no-hardcoded-colors rule
 */
export const noHardcodedColorsRule: LintRule = {
  id: "no-hardcoded-colors",
  name: "No Hardcoded Colors",
  description:
    "Disallows hardcoded color values. Use design system tokens instead.",
  severity: "error",
  include: ["**/*.tsx", "**/*.ts", "**/*.jsx", "**/*.js"],
  exclude: ["**/tokens/**", "**/theme/**", "**/*.d.ts", "**/node_modules/**"],

  check(content: string, file: string, config: LintConfig): LintViolation[] {
    const violations: LintViolation[] = [];
    const tokens = { ...defaultTokenConfig, ...config.tokens };
    const severity =
      (config.rules["no-hardcoded-colors"] as Severity) || "error";

    // Check hex colors
    let match: RegExpExecArray | null;
    const hexRegex = new RegExp(COLOR_PATTERNS.hex.source, "g");

    while ((match = hexRegex.exec(content)) !== null) {
      const color = match[0];

      // Skip if it's in a comment
      const lineStart = content.lastIndexOf("\n", match.index) + 1;
      const lineContent = content.slice(lineStart, match.index);
      if (lineContent.includes("//") || lineContent.includes("/*")) {
        continue;
      }

      // Skip if not in a color context
      if (!isInColorContext(content, match.index)) {
        continue;
      }

      if (!isAllowedColor(color, tokens)) {
        violations.push({
          rule: "no-hardcoded-colors",
          severity,
          message: `Hardcoded color "${color}" should use a design token`,
          file,
          line: findLineNumber(content, match.index),
          source: getSourceContext(content, match.index, color.length),
          fix: `Replace with a color token like $colors.primary or $colors.neutral.500`,
        });
      }
    }

    // Check rgb/rgba colors
    const rgbRegex = new RegExp(COLOR_PATTERNS.rgb.source, "g");
    while ((match = rgbRegex.exec(content)) !== null) {
      const color = match[0];

      if (!isInColorContext(content, match.index)) {
        continue;
      }

      if (!isAllowedColor(color, tokens)) {
        violations.push({
          rule: "no-hardcoded-colors",
          severity,
          message: `Hardcoded color "${color}" should use a design token`,
          file,
          line: findLineNumber(content, match.index),
          source: getSourceContext(content, match.index, color.length),
          fix: `Replace with a color token`,
        });
      }
    }

    return violations;
  },
};

export default noHardcodedColorsRule;
