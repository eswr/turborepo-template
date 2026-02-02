/**
 * Gluestack Theme Builder
 *
 * Transforms design tokens into Gluestack UI theme configuration.
 * Maps tokens to component variants, states, and semantic values.
 *
 * @example
 * ```typescript
 * import { buildTheme, generateGluestackConfig } from '@jukebox/gluestack-theme-builder';
 * import { extractTokens } from '@jukebox/figma-token-extractor';
 *
 * // Extract tokens from Figma
 * const tokens = extractTokens(figmaJson);
 *
 * // Build Gluestack theme
 * const theme = buildTheme(tokens, { includeComponents: true });
 *
 * // Generate config file
 * const configCode = generateGluestackConfig(theme);
 * ```
 */

export * from "./types";
export * from "./transformers";
export * from "./builders";
export * from "./generators";

// Re-export main functions for convenience
export {
  buildTheme,
  buildTokens,
  mergeThemes,
  generateDarkModeTheme,
} from "./builders/theme-builder";
export {
  buildComponentThemes,
  buildStateVariants,
} from "./builders/component-variants";
export {
  generateGluestackConfig,
  generateTokensConfig,
} from "./generators/config-generator";
