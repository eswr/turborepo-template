/**
 * Typography Extractor
 * Extracts typography tokens from Figma nodes
 */

import type {
  FigmaNode,
  FigmaTypeStyle,
  ExtractorOptions,
} from "../types/figma-json";
import type { TypographyToken } from "../types/tokens";

/**
 * Map Figma font weight numbers to CSS weight strings
 */
const FONT_WEIGHT_MAP: Record<number, string> = {
  100: "100", // Thin
  200: "200", // ExtraLight
  300: "300", // Light
  400: "400", // Regular
  500: "500", // Medium
  600: "600", // SemiBold
  700: "700", // Bold
  800: "800", // ExtraBold
  900: "900", // Black
};

/**
 * Normalize font weight to standard CSS values
 */
function normalizeFontWeight(weight: number): string {
  // Round to nearest standard weight
  const standardWeights = [100, 200, 300, 400, 500, 600, 700, 800, 900];
  const closest = standardWeights.reduce((prev, curr) =>
    Math.abs(curr - weight) < Math.abs(prev - weight) ? curr : prev,
  );
  return FONT_WEIGHT_MAP[closest] || "400";
}

/**
 * Calculate line height value
 */
function calculateLineHeight(style: FigmaTypeStyle): number | string {
  if (style.lineHeightUnit === "PIXELS" && style.lineHeightPx) {
    // Return as ratio relative to font size
    return Number((style.lineHeightPx / style.fontSize).toFixed(2));
  }

  if (
    style.lineHeightUnit === "FONT_SIZE_%" &&
    style.lineHeightPercentFontSize
  ) {
    return Number((style.lineHeightPercentFontSize / 100).toFixed(2));
  }

  if (style.lineHeightPercent) {
    return Number((style.lineHeightPercent / 100).toFixed(2));
  }

  // Default line height
  return 1.2;
}

/**
 * Map Figma text case to CSS text-transform
 */
function mapTextCase(
  textCase?: string,
): "none" | "uppercase" | "lowercase" | "capitalize" | undefined {
  switch (textCase) {
    case "UPPER":
      return "uppercase";
    case "LOWER":
      return "lowercase";
    case "TITLE":
      return "capitalize";
    default:
      return undefined;
  }
}

/**
 * Extract typography token from a Figma type style
 */
function extractTypographyFromStyle(
  name: string,
  style: FigmaTypeStyle,
): TypographyToken {
  return {
    name,
    fontFamily: style.fontFamily,
    fontSize: style.fontSize,
    fontWeight: normalizeFontWeight(style.fontWeight),
    lineHeight: calculateLineHeight(style),
    letterSpacing: style.letterSpacing || 0,
    textTransform: mapTextCase(style.textCase),
    fontStyle: style.fontStyle === "italic" ? "italic" : "normal",
  };
}

/**
 * Create a unique key for typography deduplication
 */
function createTypographyKey(token: TypographyToken): string {
  return `${token.fontFamily}-${token.fontSize}-${token.fontWeight}-${token.lineHeight}-${token.letterSpacing}`;
}

/**
 * Recursively extract typography from a Figma node tree
 */
export function extractTypography(
  node: FigmaNode,
  options: ExtractorOptions = {},
): TypographyToken[] {
  const typography: TypographyToken[] = [];
  const seenStyles = new Set<string>();

  function traverse(node: FigmaNode) {
    // Skip hidden nodes unless explicitly included
    if (node.visible === false && !options.includeHidden) {
      return;
    }

    // Extract from TEXT nodes
    if (node.type === "TEXT" && node.style) {
      const token = extractTypographyFromStyle(node.name, node.style);
      const key = createTypographyKey(token);

      if (!seenStyles.has(key)) {
        seenStyles.add(key);
        typography.push(token);
      }
    }

    // Recurse into children
    if (node.children) {
      for (const child of node.children) {
        traverse(child);
      }
    }
  }

  traverse(node);

  return typography;
}

/**
 * Extract typography from Figma styles object
 */
export function extractTypographyFromStyles(
  styles: Record<string, { name: string; styleType: string }>,
  nodeMap: Map<string, FigmaNode>,
): TypographyToken[] {
  const typography: TypographyToken[] = [];

  for (const [styleId, style] of Object.entries(styles)) {
    if (style.styleType === "TEXT") {
      const node = nodeMap.get(styleId);
      if (node?.style) {
        typography.push({
          ...extractTypographyFromStyle(style.name, node.style),
          figmaStyleId: styleId,
        });
      }
    }
  }

  return typography;
}

/**
 * Group typography tokens by semantic category
 */
export function categorizeTypography(
  tokens: TypographyToken[],
): Record<string, TypographyToken[]> {
  const categories: Record<string, TypographyToken[]> = {
    heading: [],
    body: [],
    label: [],
    display: [],
    other: [],
  };

  for (const token of tokens) {
    const name = token.name.toLowerCase();

    if (name.includes("heading") || name.match(/^h[1-6]$/i)) {
      categories.heading?.push(token);
    } else if (name.includes("body") || name.includes("paragraph")) {
      categories.body?.push(token);
    } else if (
      name.includes("label") ||
      name.includes("caption") ||
      name.includes("overline")
    ) {
      categories.label?.push(token);
    } else if (name.includes("display") || name.includes("hero")) {
      categories.display?.push(token);
    } else {
      categories.other?.push(token);
    }
  }

  return categories;
}
