/**
 * Figma Token Extractor
 *
 * A tool for extracting design tokens from Figma JSON exports.
 * Supports node-aware extraction for targeted token generation.
 *
 * @example
 * ```typescript
 * import { extractTokens, generateTokenFiles } from '@jukebox/figma-token-extractor';
 *
 * // Extract from Figma JSON
 * const result = extractTokens(figmaJson, { nodeId: '11:1011' });
 *
 * // Generate TypeScript files
 * const files = generateTokenFiles(result);
 * ```
 */

export * from "./types";
export * from "./extractors";
export * from "./transformers";
export * from "./generators";

import type { FigmaNode, ExtractorOptions } from "./types/figma-json";
import type { TokenExtractionResult } from "./types/tokens";
import { extractColors } from "./extractors/color-extractor";
import { extractTypography } from "./extractors/typography-extractor";
import {
  extractSpacing,
  extractRadii,
  extractShadows,
} from "./extractors/spacing-extractor";
import { extractComponentInventory } from "./extractors/component-inventory";

/**
 * Find a node by ID in a Figma document tree
 */
export function findNodeById(
  root: FigmaNode,
  nodeId: string,
): FigmaNode | null {
  // Normalize node ID (replace - with :)
  const normalizedId = nodeId.replace("-", ":");

  function traverse(node: FigmaNode): FigmaNode | null {
    if (node.id === normalizedId || node.id === nodeId) {
      return node;
    }

    if (node.children) {
      for (const child of node.children) {
        const found = traverse(child);
        if (found) return found;
      }
    }

    return null;
  }

  return traverse(root);
}

/**
 * Extract all design tokens from a Figma node
 */
export function extractTokens(
  node: FigmaNode,
  options: ExtractorOptions = {},
): TokenExtractionResult {
  // If a specific node ID is provided, find that node first
  let targetNode = node;
  if (options.nodeId) {
    const found = findNodeById(node, options.nodeId);
    if (found) {
      targetNode = found;
    } else {
      console.warn(`Node ${options.nodeId} not found, extracting from root`);
    }
  }

  const { colors, gradients } = extractColors(targetNode, options);
  const typography = extractTypography(targetNode, options);
  const spacing = extractSpacing(targetNode, options);
  const radii = extractRadii(targetNode, options);
  const shadows = extractShadows(targetNode, options);
  const componentInventory = extractComponentInventory(targetNode, options);

  return {
    colors,
    gradients,
    typography,
    spacing,
    radii,
    shadows,
    componentInventory,
    metadata: {
      extractedAt: new Date().toISOString(),
      sourceNodeId: options.nodeId,
      totalComponents: componentInventory.length,
      totalTokens:
        colors.length +
        gradients.length +
        typography.length +
        spacing.length +
        radii.length +
        shadows.length,
    },
  };
}

/**
 * Parse Figma node export from MCP tool output
 * Handles the JSX-like output from figma-desktop_get_design_context
 */
export function parseFigmaMcpOutput(mcpOutput: string): Partial<FigmaNode> {
  // Extract data attributes from the JSX output
  const nodeIdMatch = mcpOutput.match(/data-node-id="([^"]+)"/);
  const dataNameMatch = mcpOutput.match(/data-name="([^"]+)"/);

  // Extract class names for style analysis
  const classMatches = mcpOutput.matchAll(/className="([^"]+)"/g);
  const classes: string[] = [];
  for (const match of classMatches) {
    if (match[1]) classes.push(match[1]);
  }

  // Parse font families from class names
  const fontFamilies = new Set<string>();
  const fontRegex = /font-\['([^']+)'/g;
  for (const cls of classes) {
    const fontMatches = cls.matchAll(fontRegex);
    for (const match of fontMatches) {
      if (match[1]) fontFamilies.add(match[1].split(":")[0] || "");
    }
  }

  // Parse colors from class names
  const colors: string[] = [];
  const colorRegex = /text-\[(#[a-fA-F0-9]+)\]|bg-\[(#[a-fA-F0-9]+)\]/g;
  for (const cls of classes) {
    const colorMatches = cls.matchAll(colorRegex);
    for (const match of colorMatches) {
      colors.push(match[1] || match[2] || "");
    }
  }

  return {
    id: nodeIdMatch?.[1] || "",
    name: dataNameMatch?.[1] || "",
    type: "FRAME",
  };
}
