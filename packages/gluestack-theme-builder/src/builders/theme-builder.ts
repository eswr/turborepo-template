/**
 * Theme Builder
 * Builds complete Gluestack theme from design tokens
 */

import type { TokenExtractionResult } from "@jukebox/figma-token-extractor";
import type {
  GluestackThemeConfig,
  GluestackTokens,
} from "../types/gluestack-theme";
import {
  transformColors,
  transformGradients,
} from "../transformers/color-transformer";
import {
  transformFonts,
  transformFontSizes,
  transformFontWeights,
  transformLineHeights,
  transformLetterSpacings,
} from "../transformers/typography-transformer";
import {
  transformSpacing,
  transformRadii,
  transformShadows,
} from "../transformers/spacing-transformer";
import { buildComponentThemes } from "./component-variants";

export interface ThemeBuilderOptions {
  /** Include component themes */
  includeComponents?: boolean;
  /** Extend an existing theme */
  baseTheme?: Partial<GluestackThemeConfig>;
  /** Dark mode configuration */
  darkMode?: {
    enabled: boolean;
    colors?: Record<string, string>;
  };
}

/**
 * Build Gluestack tokens from extraction result
 */
export function buildTokens(result: TokenExtractionResult): GluestackTokens {
  const colors = transformColors(result.colors);
  const gradients = transformGradients(result.gradients);

  // Add gradients to colors
  if (Object.keys(gradients).length > 0) {
    (colors as Record<string, unknown>).gradients = gradients;
  }

  return {
    colors,
    space: transformSpacing(result.spacing),
    radii: transformRadii(result.radii),
    fonts: transformFonts(result.typography),
    fontSizes: transformFontSizes(result.typography),
    fontWeights: transformFontWeights(result.typography),
    lineHeights: transformLineHeights(result.typography),
    letterSpacings: transformLetterSpacings(result.typography),
    shadows: transformShadows(result.shadows),
  };
}

/**
 * Build complete Gluestack theme configuration
 */
export function buildTheme(
  result: TokenExtractionResult,
  options: ThemeBuilderOptions = {},
): GluestackThemeConfig {
  const tokens = buildTokens(result);

  // Merge with base theme if provided
  if (options.baseTheme?.tokens) {
    Object.assign(tokens.colors, options.baseTheme.tokens.colors);
    Object.assign(tokens.space, options.baseTheme.tokens.space);
    Object.assign(tokens.radii, options.baseTheme.tokens.radii);
    Object.assign(tokens.fonts, options.baseTheme.tokens.fonts);
    Object.assign(tokens.fontSizes, options.baseTheme.tokens.fontSizes);
    Object.assign(tokens.fontWeights, options.baseTheme.tokens.fontWeights);
    Object.assign(tokens.lineHeights, options.baseTheme.tokens.lineHeights);
    Object.assign(
      tokens.letterSpacings,
      options.baseTheme.tokens.letterSpacings,
    );
  }

  const theme: GluestackThemeConfig = {
    tokens,
  };

  // Add component themes
  if (options.includeComponents !== false) {
    theme.components = buildComponentThemes(tokens);
  }

  // Add global styles
  theme.globalStyle = {
    "*": {
      fontFamily: "$body",
    },
  };

  return theme;
}

/**
 * Merge two theme configurations
 */
export function mergeThemes(
  base: GluestackThemeConfig,
  override: Partial<GluestackThemeConfig>,
): GluestackThemeConfig {
  return {
    tokens: {
      colors: { ...base.tokens.colors, ...override.tokens?.colors },
      space: { ...base.tokens.space, ...override.tokens?.space },
      radii: { ...base.tokens.radii, ...override.tokens?.radii },
      fonts: { ...base.tokens.fonts, ...override.tokens?.fonts },
      fontSizes: { ...base.tokens.fontSizes, ...override.tokens?.fontSizes },
      fontWeights: {
        ...base.tokens.fontWeights,
        ...override.tokens?.fontWeights,
      },
      lineHeights: {
        ...base.tokens.lineHeights,
        ...override.tokens?.lineHeights,
      },
      letterSpacings: {
        ...base.tokens.letterSpacings,
        ...override.tokens?.letterSpacings,
      },
      shadows: { ...base.tokens.shadows, ...override.tokens?.shadows },
    },
    components: {
      ...base.components,
      ...override.components,
    },
    globalStyle: {
      ...base.globalStyle,
      ...override.globalStyle,
    },
  };
}

/**
 * Generate dark mode theme variant
 */
export function generateDarkModeTheme(
  lightTheme: GluestackThemeConfig,
): GluestackThemeConfig {
  const darkColors = { ...lightTheme.tokens.colors };

  // Invert neutral colors
  const neutral = darkColors.neutral as Record<string, string> | undefined;
  if (neutral && typeof neutral === "object") {
    const keys = Object.keys(neutral);
    const values = Object.values(neutral);
    const reversed = values.reverse();

    keys.forEach((key, index) => {
      neutral[key] = reversed[index] || "";
    });
  }

  // Swap background colors
  const background = darkColors.background as
    | Record<string, string>
    | undefined;
  if (background) {
    if (typeof background === "object") {
      // Invert background shades
      const entries = Object.entries(background);
      for (const [key, value] of entries) {
        // Simple inversion for demonstration
        if (value === "#FFFFFF") {
          background[key] = "#000000";
        } else if (value === "#000000") {
          background[key] = "#FFFFFF";
        }
      }
    }
  }

  return {
    ...lightTheme,
    tokens: {
      ...lightTheme.tokens,
      colors: darkColors,
    },
  };
}
