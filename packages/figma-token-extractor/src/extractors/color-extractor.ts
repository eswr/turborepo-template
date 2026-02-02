/**
 * Color Extractor
 * Extracts color tokens from Figma nodes
 */

import type {
  FigmaNode,
  FigmaPaint,
  FigmaColor,
  ExtractorOptions,
} from "../types/figma-json";
import type { ColorToken, GradientToken } from "../types/tokens";

/**
 * Convert Figma RGBA (0-1) to hex string
 */
export function figmaColorToHex(color: FigmaColor): string {
  const r = Math.round(color.r * 255);
  const g = Math.round(color.g * 255);
  const b = Math.round(color.b * 255);

  if (color.a < 1) {
    const a = Math.round(color.a * 255);
    return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}${a.toString(16).padStart(2, "0")}`;
  }

  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`.toUpperCase();
}

/**
 * Convert Figma RGBA to CSS rgba string
 */
export function figmaColorToRgba(color: FigmaColor): string {
  const r = Math.round(color.r * 255);
  const g = Math.round(color.g * 255);
  const b = Math.round(color.b * 255);
  return `rgba(${r}, ${g}, ${b}, ${color.a.toFixed(2)})`;
}

/**
 * Extract solid colors from a node's fills
 */
function extractSolidColors(
  fills: FigmaPaint[],
  nodeName: string,
): ColorToken[] {
  const colors: ColorToken[] = [];

  for (const fill of fills) {
    if (fill.type === "SOLID" && fill.color && fill.visible !== false) {
      const opacity = fill.opacity ?? 1;
      const adjustedColor: FigmaColor = {
        ...fill.color,
        a: fill.color.a * opacity,
      };

      colors.push({
        name: nodeName,
        value: figmaColorToHex(adjustedColor),
        rgba: {
          r: Math.round(adjustedColor.r * 255),
          g: Math.round(adjustedColor.g * 255),
          b: Math.round(adjustedColor.b * 255),
          a: adjustedColor.a,
        },
      });
    }
  }

  return colors;
}

/**
 * Extract gradients from a node's fills
 */
function extractGradients(
  fills: FigmaPaint[],
  nodeName: string,
): GradientToken[] {
  const gradients: GradientToken[] = [];

  for (const fill of fills) {
    if (
      fill.type.startsWith("GRADIENT_") &&
      fill.gradientStops &&
      fill.visible !== false
    ) {
      const gradientType = fill.type.replace("GRADIENT_", "").toLowerCase() as
        | "linear"
        | "radial"
        | "angular";

      gradients.push({
        name: nodeName,
        type: gradientType,
        stops: fill.gradientStops.map((stop) => ({
          color: figmaColorToHex(stop.color),
          position: stop.position,
        })),
        angle: calculateGradientAngle(fill.gradientHandlePositions),
      });
    }
  }

  return gradients;
}

/**
 * Calculate gradient angle from handle positions
 */
function calculateGradientAngle(
  handles?: { x: number; y: number }[],
): number | undefined {
  if (!handles || handles.length < 2) return undefined;

  const [start, end] = handles;
  if (!start || !end) return undefined;
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);

  return Math.round(angle + 90); // Convert to CSS gradient angle
}

/**
 * Recursively extract colors from a Figma node tree
 */
export function extractColors(
  node: FigmaNode,
  options: ExtractorOptions = {},
): { colors: ColorToken[]; gradients: GradientToken[] } {
  const colors: ColorToken[] = [];
  const gradients: GradientToken[] = [];
  const seenColors = new Set<string>();
  const seenGradients = new Set<string>();

  function traverse(node: FigmaNode, parentPath: string = "") {
    // Skip hidden nodes unless explicitly included
    if (node.visible === false && !options.includeHidden) {
      return;
    }

    const nodePath = parentPath ? `${parentPath}/${node.name}` : node.name;

    // Extract from fills
    if (node.fills && Array.isArray(node.fills)) {
      const nodeColors = extractSolidColors(node.fills, node.name);
      for (const color of nodeColors) {
        const key = `${color.name}-${color.value}`;
        if (!seenColors.has(key)) {
          seenColors.add(key);
          colors.push(color);
        }
      }

      const nodeGradients = extractGradients(node.fills, node.name);
      for (const gradient of nodeGradients) {
        const key = `${gradient.name}-${JSON.stringify(gradient.stops)}`;
        if (!seenGradients.has(key)) {
          seenGradients.add(key);
          gradients.push(gradient);
        }
      }
    }

    // Extract from strokes
    if (node.strokes && Array.isArray(node.strokes)) {
      const strokeColors = extractSolidColors(
        node.strokes,
        `${node.name}-stroke`,
      );
      for (const color of strokeColors) {
        const key = `${color.name}-${color.value}`;
        if (!seenColors.has(key)) {
          seenColors.add(key);
          colors.push(color);
        }
      }
    }

    // Recurse into children
    if (node.children) {
      for (const child of node.children) {
        traverse(child, nodePath);
      }
    }
  }

  traverse(node);

  return { colors, gradients };
}

/**
 * Extract colors from Figma styles object
 */
export function extractColorsFromStyles(
  styles: Record<string, { name: string; styleType: string }>,
  nodeMap: Map<string, FigmaNode>,
): ColorToken[] {
  const colors: ColorToken[] = [];

  for (const [styleId, style] of Object.entries(styles)) {
    if (style.styleType === "FILL") {
      const node = nodeMap.get(styleId);
      if (node?.fills?.[0]?.type === "SOLID" && node.fills[0].color) {
        colors.push({
          name: style.name,
          value: figmaColorToHex(node.fills[0].color),
          rgba: {
            r: Math.round(node.fills[0].color.r * 255),
            g: Math.round(node.fills[0].color.g * 255),
            b: Math.round(node.fills[0].color.b * 255),
            a: node.fills[0].color.a,
          },
          figmaStyleId: styleId,
        });
      }
    }
  }

  return colors;
}
