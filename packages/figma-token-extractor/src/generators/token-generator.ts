/**
 * Token Generator
 * Generates token files from extraction results
 */

import type { TokenExtractionResult } from "../types/tokens";
import {
  generateColorTokensTS,
  generateGradientTokensTS,
  generateTypographyTokensTS,
  generateSpacingTokensTS,
  generateRadiusTokensTS,
  generateShadowTokensTS,
} from "../transformers/figma-to-ts";
import { generateInventoryReport } from "../extractors/component-inventory";

export interface GeneratorOptions {
  outputDir: string;
  format: "ts" | "json";
  includeIndex: boolean;
}

/**
 * Generate all token files from extraction result
 */
export function generateTokenFiles(
  result: TokenExtractionResult,
  options: Partial<GeneratorOptions> = {},
): Map<string, string> {
  const files = new Map<string, string>();
  const format = options.format ?? "ts";

  if (format === "ts") {
    // Colors
    if (result.colors.length > 0 || result.gradients.length > 0) {
      let colorsContent = generateColorTokensTS(result.colors);
      if (result.gradients.length > 0) {
        colorsContent += "\n\n" + generateGradientTokensTS(result.gradients);
      }
      files.set("colors.ts", colorsContent);
    }

    // Typography
    if (result.typography.length > 0) {
      files.set("typography.ts", generateTypographyTokensTS(result.typography));
    }

    // Spacing
    if (
      result.spacing.length > 0 ||
      result.radii.length > 0 ||
      result.shadows.length > 0
    ) {
      let spacingContent = "";

      if (result.spacing.length > 0) {
        spacingContent += generateSpacingTokensTS(result.spacing);
      }

      if (result.radii.length > 0) {
        if (spacingContent) spacingContent += "\n\n";
        spacingContent += generateRadiusTokensTS(result.radii);
      }

      if (result.shadows.length > 0) {
        if (spacingContent) spacingContent += "\n\n";
        spacingContent += generateShadowTokensTS(result.shadows);
      }

      files.set("spacing.ts", spacingContent);
    }

    // Index file
    if (options.includeIndex !== false) {
      const exports: string[] = [];
      if (files.has("colors.ts")) exports.push("export * from './colors';");
      if (files.has("typography.ts"))
        exports.push("export * from './typography';");
      if (files.has("spacing.ts")) exports.push("export * from './spacing';");

      files.set("index.ts", exports.join("\n") + "\n");
    }
  } else {
    // JSON format
    files.set(
      "colors.json",
      JSON.stringify(
        { colors: result.colors, gradients: result.gradients },
        null,
        2,
      ),
    );
    files.set(
      "typography.json",
      JSON.stringify({ typography: result.typography }, null, 2),
    );
    files.set(
      "spacing.json",
      JSON.stringify(
        {
          spacing: result.spacing,
          radii: result.radii,
          shadows: result.shadows,
        },
        null,
        2,
      ),
    );
  }

  // Component inventory report (always markdown)
  if (result.componentInventory.length > 0) {
    files.set(
      "component-inventory.md",
      generateInventoryReport(result.componentInventory),
    );
  }

  // Metadata file
  files.set("_metadata.json", JSON.stringify(result.metadata, null, 2));

  return files;
}

/**
 * Generate a combined tokens file
 */
export function generateCombinedTokensFile(
  result: TokenExtractionResult,
): string {
  const lines: string[] = [
    "/**",
    " * Design Tokens",
    " * Auto-generated from Figma",
    ` * Generated at: ${result.metadata.extractedAt}`,
    ` * Source node: ${result.metadata.sourceNodeId || "document"}`,
    " */",
    "",
  ];

  if (result.colors.length > 0) {
    lines.push(generateColorTokensTS(result.colors));
    lines.push("");
  }

  if (result.gradients.length > 0) {
    lines.push(generateGradientTokensTS(result.gradients));
    lines.push("");
  }

  if (result.typography.length > 0) {
    lines.push(generateTypographyTokensTS(result.typography));
    lines.push("");
  }

  if (result.spacing.length > 0) {
    lines.push(generateSpacingTokensTS(result.spacing));
    lines.push("");
  }

  if (result.radii.length > 0) {
    lines.push(generateRadiusTokensTS(result.radii));
    lines.push("");
  }

  if (result.shadows.length > 0) {
    lines.push(generateShadowTokensTS(result.shadows));
  }

  return lines.join("\n");
}
