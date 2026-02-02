/**
 * Typography Design Tokens
 * Based on Jukebox Figma Design System - node-id: 11-1011
 * Font Family: Inter
 */

export const typography = {
  // Font Families
  fontFamily: {
    heading: "Inter-Bold",
    body: "Inter-Regular",
    medium: "Inter-Medium",
    semibold: "Inter-SemiBold",
    light: "Inter-Light",
    display: "Inter-Black",
    mono: "Inter-Regular", // Can be replaced with monospace if needed
  },

  // Font Sizes (in pixels)
  fontSize: {
    "2xs": 10,
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 30,
    "4xl": 36,
    "5xl": 48,
    "6xl": 60,
    "7xl": 72,
    "8xl": 96,
    "9xl": 128,
  },

  // Font Weights
  fontWeight: {
    thin: "100",
    extralight: "200",
    light: "300",
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    extrabold: "800",
    black: "900",
  },

  // Line Heights
  lineHeight: {
    "3": 12,
    "4": 16,
    "5": 20,
    "6": 24,
    "7": 28,
    "8": 32,
    "9": 36,
    "10": 40,
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },

  // Letter Spacing
  letterSpacing: {
    tighter: -0.8,
    tight: -0.4,
    normal: 0,
    wide: 0.4,
    wider: 0.8,
    widest: 1.6,
  },

  // Pre-defined text styles
  textStyles: {
    h1: {
      fontFamily: "Inter-Bold",
      fontSize: 48,
      fontWeight: "700",
      lineHeight: 1.2,
      letterSpacing: -0.8,
    },
    h2: {
      fontFamily: "Inter-Bold",
      fontSize: 36,
      fontWeight: "700",
      lineHeight: 1.2,
      letterSpacing: -0.4,
    },
    h3: {
      fontFamily: "Inter-SemiBold",
      fontSize: 30,
      fontWeight: "600",
      lineHeight: 1.25,
      letterSpacing: -0.4,
    },
    h4: {
      fontFamily: "Inter-SemiBold",
      fontSize: 24,
      fontWeight: "600",
      lineHeight: 1.3,
      letterSpacing: -0.2,
    },
    h5: {
      fontFamily: "Inter-Medium",
      fontSize: 20,
      fontWeight: "500",
      lineHeight: 1.4,
      letterSpacing: 0,
    },
    h6: {
      fontFamily: "Inter-Medium",
      fontSize: 18,
      fontWeight: "500",
      lineHeight: 1.4,
      letterSpacing: 0,
    },
    body: {
      fontFamily: "Inter-Regular",
      fontSize: 16,
      fontWeight: "400",
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    bodyLarge: {
      fontFamily: "Inter-Regular",
      fontSize: 18,
      fontWeight: "400",
      lineHeight: 1.6,
      letterSpacing: 0.2,
    },
    bodySmall: {
      fontFamily: "Inter-Regular",
      fontSize: 14,
      fontWeight: "400",
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    caption: {
      fontFamily: "Inter-Regular",
      fontSize: 12,
      fontWeight: "400",
      lineHeight: 1.4,
      letterSpacing: 0.2,
    },
    label: {
      fontFamily: "Inter-Medium",
      fontSize: 14,
      fontWeight: "500",
      lineHeight: 1.4,
      letterSpacing: 0.4,
    },
    button: {
      fontFamily: "Inter-SemiBold",
      fontSize: 16,
      fontWeight: "600",
      lineHeight: 1.5,
      letterSpacing: 0.4,
    },
    overline: {
      fontFamily: "Inter-Medium",
      fontSize: 12,
      fontWeight: "500",
      lineHeight: 1.4,
      letterSpacing: 1.6,
      textTransform: "uppercase",
    },
    display: {
      fontFamily: "Inter-Black",
      fontSize: 60,
      fontWeight: "900",
      lineHeight: 1.1,
      letterSpacing: -1.6,
    },
  },
} as const;

export type TypographyTokens = typeof typography;
export type TextStyle = keyof typeof typography.textStyles;
