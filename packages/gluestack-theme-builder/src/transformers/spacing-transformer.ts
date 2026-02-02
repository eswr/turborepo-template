/**
 * Spacing Transformer
 * Transforms design tokens to Gluestack spacing format
 */

import type {
  SpacingToken,
  RadiusToken,
  ShadowToken,
} from "@jukebox/figma-token-extractor";
import type {
  GluestackSpaceTokens,
  GluestackRadiiTokens,
  GluestackShadowTokens,
} from "../types/gluestack-theme";

/**
 * Transform spacing tokens to Gluestack space tokens
 */
export function transformSpacing(
  spacing: SpacingToken[],
): GluestackSpaceTokens {
  const space: GluestackSpaceTokens = {
    // Base spacing scale
    "0": 0,
    "0.5": 2,
    "1": 4,
    "1.5": 6,
    "2": 8,
    "2.5": 10,
    "3": 12,
    "3.5": 14,
    "4": 16,
    "5": 20,
    "6": 24,
    "7": 28,
    "8": 32,
    "9": 36,
    "10": 40,
    "11": 44,
    "12": 48,
    "14": 56,
    "16": 64,
    "20": 80,
    "24": 96,
    "28": 112,
    "32": 128,
    "36": 144,
    "40": 160,
    "44": 176,
    "48": 192,
    "52": 208,
    "56": 224,
    "60": 240,
    "64": 256,
    "72": 288,
    "80": 320,
    "96": 384,

    // Semantic spacing
    px: 1,
    full: "100%",
  };

  // Add extracted spacing values
  for (const token of spacing) {
    // Find the closest Tailwind-like key
    const value = token.value;
    const key = String(value / 4); // Convert to Tailwind-like scale

    if (!space[key]) {
      space[key] = value;
    }
  }

  return space;
}

/**
 * Transform radius tokens to Gluestack radii tokens
 */
export function transformRadii(radii: RadiusToken[]): GluestackRadiiTokens {
  const result: GluestackRadiiTokens = {
    // Base radii scale
    none: 0,
    xs: 2,
    sm: 4,
    md: 6,
    lg: 8,
    xl: 12,
    "2xl": 16,
    "3xl": 24,
    full: 9999,
  };

  // Add extracted radii
  const seenValues = new Set<number>();

  for (const radius of radii) {
    const value = Array.isArray(radius.value) ? radius.value[0] : radius.value;

    if (!seenValues.has(value)) {
      seenValues.add(value);

      // Try to assign to semantic key or use value-based key
      const key = radius.name.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

      if (!result[key]) {
        result[key] = value;
      }
    }
  }

  return result;
}

/**
 * Transform shadow tokens to Gluestack shadow format
 */
export function transformShadows(
  shadows: ShadowToken[],
): GluestackShadowTokens {
  const result: GluestackShadowTokens = {};

  for (const shadow of shadows) {
    const key =
      shadow.name.replace(/[^a-zA-Z0-9]/g, "").toLowerCase() ||
      `shadow${shadows.indexOf(shadow)}`;

    // Parse color opacity
    const colorMatch = shadow.color.match(
      /#([a-fA-F0-9]{2})([a-fA-F0-9]{2})([a-fA-F0-9]{2})([a-fA-F0-9]{2})?/,
    );
    let opacity = 1;
    let baseColor = shadow.color;

    if (colorMatch && colorMatch[4]) {
      opacity = parseInt(colorMatch[4], 16) / 255;
      baseColor = `#${colorMatch[1]}${colorMatch[2]}${colorMatch[3]}`;
    }

    result[key] = {
      shadowColor: baseColor,
      shadowOffset: {
        width: shadow.offset.x,
        height: shadow.offset.y,
      },
      shadowOpacity: opacity,
      shadowRadius: shadow.blur,
      elevation: Math.ceil(shadow.blur / 2), // Android elevation approximation
    };
  }

  // Add default shadows if none extracted
  if (Object.keys(result).length === 0) {
    result.none = {
      shadowColor: "transparent",
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    };
    result.sm = {
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    };
    result.md = {
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 3,
    };
    result.lg = {
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.15,
      shadowRadius: 15,
      elevation: 6,
    };
    result.xl = {
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 20 },
      shadowOpacity: 0.2,
      shadowRadius: 25,
      elevation: 10,
    };
  }

  return result;
}

/**
 * Generate spacing scale utilities
 */
export function generateSpacingUtilities(space: GluestackSpaceTokens): {
  margin: Record<string, number | string>;
  padding: Record<string, number | string>;
  gap: Record<string, number | string>;
} {
  const margin: Record<string, number | string> = {};
  const padding: Record<string, number | string> = {};
  const gap: Record<string, number | string> = {};

  for (const [key, value] of Object.entries(space)) {
    margin[`m-${key}`] = value;
    margin[`mx-${key}`] = value;
    margin[`my-${key}`] = value;
    margin[`mt-${key}`] = value;
    margin[`mr-${key}`] = value;
    margin[`mb-${key}`] = value;
    margin[`ml-${key}`] = value;

    padding[`p-${key}`] = value;
    padding[`px-${key}`] = value;
    padding[`py-${key}`] = value;
    padding[`pt-${key}`] = value;
    padding[`pr-${key}`] = value;
    padding[`pb-${key}`] = value;
    padding[`pl-${key}`] = value;

    gap[`gap-${key}`] = value;
  }

  return { margin, padding, gap };
}
