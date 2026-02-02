/**
 * Spacing Extractor
 * Extracts spacing, radius, and shadow tokens from Figma nodes
 */

import type {
  FigmaNode,
  FigmaEffect,
  ExtractorOptions,
} from "../types/figma-json";
import type { SpacingToken, RadiusToken, ShadowToken } from "../types/tokens";
import { figmaColorToHex } from "./color-extractor";

/**
 * Common spacing scale values to match against
 */
const SPACING_SCALE = [
  0, 1, 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96, 112,
  128,
];

/**
 * Round to nearest spacing scale value
 */
function roundToScale(value: number): number {
  if (value <= 0) return 0;

  return SPACING_SCALE.reduce((prev, curr) =>
    Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev,
  );
}

/**
 * Extract spacing values from a node's layout properties
 */
function extractSpacingFromNode(node: FigmaNode): number[] {
  const spacings: number[] = [];

  // Item spacing (gap)
  if (node.itemSpacing !== undefined && node.itemSpacing > 0) {
    spacings.push(node.itemSpacing);
  }

  // Padding
  if (node.paddingLeft !== undefined && node.paddingLeft > 0) {
    spacings.push(node.paddingLeft);
  }
  if (node.paddingRight !== undefined && node.paddingRight > 0) {
    spacings.push(node.paddingRight);
  }
  if (node.paddingTop !== undefined && node.paddingTop > 0) {
    spacings.push(node.paddingTop);
  }
  if (node.paddingBottom !== undefined && node.paddingBottom > 0) {
    spacings.push(node.paddingBottom);
  }

  return spacings;
}

/**
 * Extract corner radius from a node
 */
function extractRadiusFromNode(node: FigmaNode): RadiusToken | null {
  if (node.rectangleCornerRadii) {
    const [tl, tr, br, bl] = node.rectangleCornerRadii;
    // Check if all corners are the same
    if (tl === tr && tr === br && br === bl) {
      if (tl > 0) {
        return {
          name: node.name,
          value: tl,
        };
      }
    } else {
      return {
        name: node.name,
        value: node.rectangleCornerRadii,
      };
    }
  } else if (node.cornerRadius !== undefined && node.cornerRadius > 0) {
    return {
      name: node.name,
      value: node.cornerRadius,
    };
  }

  return null;
}

/**
 * Extract shadow from a Figma effect
 */
function extractShadowFromEffect(
  effect: FigmaEffect,
  nodeName: string,
): ShadowToken | null {
  if (
    (effect.type === "DROP_SHADOW" || effect.type === "INNER_SHADOW") &&
    effect.visible
  ) {
    return {
      name: nodeName,
      type: effect.type === "DROP_SHADOW" ? "drop" : "inner",
      color: effect.color ? figmaColorToHex(effect.color) : "#000000",
      offset: effect.offset || { x: 0, y: 0 },
      blur: effect.radius,
      spread: effect.spread || 0,
    };
  }

  return null;
}

/**
 * Recursively extract spacing tokens from a Figma node tree
 */
export function extractSpacing(
  node: FigmaNode,
  options: ExtractorOptions = {},
): SpacingToken[] {
  const spacingValues = new Set<number>();

  function traverse(node: FigmaNode) {
    if (node.visible === false && !options.includeHidden) {
      return;
    }

    const nodeSpacings = extractSpacingFromNode(node);
    for (const spacing of nodeSpacings) {
      spacingValues.add(roundToScale(spacing));
    }

    if (node.children) {
      for (const child of node.children) {
        traverse(child);
      }
    }
  }

  traverse(node);

  // Convert to tokens with semantic names
  const sortedSpacings = Array.from(spacingValues).sort((a, b) => a - b);

  return sortedSpacings.map((value, index) => ({
    name: `space-${value}`,
    value,
    description: `Spacing value ${value}px`,
  }));
}

/**
 * Recursively extract radius tokens from a Figma node tree
 */
export function extractRadii(
  node: FigmaNode,
  options: ExtractorOptions = {},
): RadiusToken[] {
  const radii: RadiusToken[] = [];
  const seenRadii = new Set<string>();

  function traverse(node: FigmaNode) {
    if (node.visible === false && !options.includeHidden) {
      return;
    }

    const radius = extractRadiusFromNode(node);
    if (radius) {
      const key = JSON.stringify(radius.value);
      if (!seenRadii.has(key)) {
        seenRadii.add(key);
        radii.push(radius);
      }
    }

    if (node.children) {
      for (const child of node.children) {
        traverse(child);
      }
    }
  }

  traverse(node);

  return radii;
}

/**
 * Recursively extract shadow tokens from a Figma node tree
 */
export function extractShadows(
  node: FigmaNode,
  options: ExtractorOptions = {},
): ShadowToken[] {
  const shadows: ShadowToken[] = [];
  const seenShadows = new Set<string>();

  function traverse(node: FigmaNode) {
    if (node.visible === false && !options.includeHidden) {
      return;
    }

    if (node.effects) {
      for (const effect of node.effects) {
        const shadow = extractShadowFromEffect(effect, node.name);
        if (shadow) {
          const key = `${shadow.type}-${shadow.color}-${shadow.offset.x}-${shadow.offset.y}-${shadow.blur}-${shadow.spread}`;
          if (!seenShadows.has(key)) {
            seenShadows.add(key);
            shadows.push(shadow);
          }
        }
      }
    }

    if (node.children) {
      for (const child of node.children) {
        traverse(child);
      }
    }
  }

  traverse(node);

  return shadows;
}

/**
 * Generate a spacing scale from extracted values
 */
export function generateSpacingScale(
  spacingTokens: SpacingToken[],
): Record<string, number> {
  const scale: Record<string, number> = {};

  const sortedTokens = [...spacingTokens].sort((a, b) => a.value - b.value);

  // Create semantic names
  const semanticNames = [
    "none",
    "xs",
    "sm",
    "md",
    "lg",
    "xl",
    "2xl",
    "3xl",
    "4xl",
    "5xl",
  ];

  sortedTokens.forEach((token, index) => {
    const name = semanticNames[index] || `space${index}`;
    scale[name] = token.value;
  });

  return scale;
}
