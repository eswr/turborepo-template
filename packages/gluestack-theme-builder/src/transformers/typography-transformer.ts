/**
 * Typography Transformer
 * Transforms design tokens to Gluestack typography format
 */

import type { TypographyToken } from "@jukebox/figma-token-extractor";
import type {
  GluestackFontTokens,
  GluestackFontSizeTokens,
  GluestackLineHeightTokens,
  GluestackFontWeightTokens,
  GluestackLetterSpacingTokens,
} from "../types/gluestack-theme";

/**
 * Transform typography tokens to Gluestack font tokens
 */
export function transformFonts(
  typography: TypographyToken[],
): GluestackFontTokens {
  const fonts: GluestackFontTokens = {};
  const seenFamilies = new Set<string>();

  for (const token of typography) {
    if (!seenFamilies.has(token.fontFamily)) {
      seenFamilies.add(token.fontFamily);

      // Create a key from the font family name
      const key = token.fontFamily.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

      fonts[key] = token.fontFamily;
    }
  }

  // Ensure we have semantic font keys
  if (!fonts.heading && Object.keys(fonts).length > 0) {
    fonts.heading = Object.values(fonts)[0] || "";
  }
  if (!fonts.body) {
    fonts.body = fonts.heading || "System";
  }
  if (!fonts.mono) {
    fonts.mono = "monospace";
  }

  return fonts;
}

/**
 * Transform typography tokens to Gluestack font size tokens
 */
export function transformFontSizes(
  typography: TypographyToken[],
): GluestackFontSizeTokens {
  const fontSizes: GluestackFontSizeTokens = {};
  const seenSizes = new Set<number>();

  // Collect unique font sizes
  for (const token of typography) {
    seenSizes.add(token.fontSize);
  }

  // Sort and create semantic keys
  const sortedSizes = Array.from(seenSizes).sort((a, b) => a - b);
  const semanticKeys = [
    "2xs",
    "xs",
    "sm",
    "md",
    "lg",
    "xl",
    "2xl",
    "3xl",
    "4xl",
    "5xl",
    "6xl",
    "7xl",
    "8xl",
    "9xl",
  ];

  // Map sizes to semantic keys
  sortedSizes.forEach((size, index) => {
    const key = semanticKeys[index] || `size${size}`;
    fontSizes[key] = size;
  });

  // Also add named tokens from the design
  for (const token of typography) {
    const key = token.name.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    fontSizes[key] = token.fontSize;
  }

  return fontSizes;
}

/**
 * Transform typography tokens to Gluestack font weight tokens
 */
export function transformFontWeights(
  typography: TypographyToken[],
): GluestackFontWeightTokens {
  const fontWeights: GluestackFontWeightTokens = {
    hairline: "100",
    thin: "200",
    light: "300",
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    extrabold: "800",
    black: "900",
  };

  // Add weights from tokens
  for (const token of typography) {
    const weight = String(token.fontWeight);
    const key = token.name.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    fontWeights[key] = weight;
  }

  return fontWeights;
}

/**
 * Transform typography tokens to Gluestack line height tokens
 */
export function transformLineHeights(
  typography: TypographyToken[],
): GluestackLineHeightTokens {
  const lineHeights: GluestackLineHeightTokens = {
    // Base line heights
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  };

  // Add line heights from tokens
  for (const token of typography) {
    const key = token.name.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

    const lineHeight =
      typeof token.lineHeight === "string"
        ? parseFloat(token.lineHeight)
        : token.lineHeight;

    lineHeights[key] = lineHeight;
  }

  return lineHeights;
}

/**
 * Transform typography tokens to Gluestack letter spacing tokens
 */
export function transformLetterSpacings(
  typography: TypographyToken[],
): GluestackLetterSpacingTokens {
  const letterSpacings: GluestackLetterSpacingTokens = {
    tighter: -0.8,
    tight: -0.4,
    normal: 0,
    wide: 0.4,
    wider: 0.8,
    widest: 1.6,
  };

  // Add letter spacings from tokens
  const seenSpacings = new Set<number>();
  for (const token of typography) {
    if (token.letterSpacing !== 0 && !seenSpacings.has(token.letterSpacing)) {
      seenSpacings.add(token.letterSpacing);

      const key = token.name.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
      letterSpacings[key] = token.letterSpacing;
    }
  }

  return letterSpacings;
}

/**
 * Generate text style presets from typography tokens
 */
export function generateTextStyles(typography: TypographyToken[]): Record<
  string,
  {
    fontFamily: string;
    fontSize: number;
    fontWeight: string;
    lineHeight: number | string;
    letterSpacing: number;
    textTransform?: string;
  }
> {
  const textStyles: Record<
    string,
    {
      fontFamily: string;
      fontSize: number;
      fontWeight: string;
      lineHeight: number | string;
      letterSpacing: number;
      textTransform?: string;
    }
  > = {};

  for (const token of typography) {
    const key = token.name.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

    textStyles[key] = {
      fontFamily: token.fontFamily,
      fontSize: token.fontSize,
      fontWeight: String(token.fontWeight),
      lineHeight: token.lineHeight,
      letterSpacing: token.letterSpacing,
      ...(token.textTransform && { textTransform: token.textTransform }),
    };
  }

  return textStyles;
}
