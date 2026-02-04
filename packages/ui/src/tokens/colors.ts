/**
 * Color Design Tokens
 * Based on Jukebox Figma Design System
 * Primary: Orange (#FF2567), Green (#25FF99), Cyan (#25DBFF), Yellow (#FEC21D)
 */

export const colors = {
  // Primary Brand Colors
  primary: {
    50: "#FFF0F3",
    100: "#FFE0E6",
    200: "#FFC2D1",
    300: "#FF94A9",
    400: "#FF5580",
    500: "#FF2567", // Primary Orange
    600: "#E61A55",
    700: "#B31240",
    800: "#8F0F33",
    900: "#6B0C26",
  },

  // Secondary Colors
  secondary: {
    green: {
      50: "#F0FFF8",
      100: "#D1FFEB",
      200: "#A3FFD6",
      300: "#6CFFC2",
      400: "#44FFA8",
      500: "#25FF99", // JB-Green
      600: "#1AE67A",
      700: "#12B35F",
      800: "#0F8F4B",
      900: "#0C6B38",
    },
    cyan: {
      50: "#F0FCFF",
      100: "#D1F7FF",
      200: "#A3EFFF",
      300: "#6CE5FF",
      400: "#44DDFF",
      500: "#25DBFF", // JB-Cyan
      600: "#1AC2E6",
      700: "#1299B3",
      800: "#0F7A8F",
      900: "#0C5C6B",
    },
    yellow: {
      50: "#FFFBF0",
      100: "#FFF4D1",
      200: "#FFE9A3",
      300: "#FFDC6C",
      400: "#FFD144",
      500: "#FEC21D", // JB-Yellow
      600: "#E6AF1A",
      700: "#B38812",
      800: "#8F6C0F",
      900: "#6B510C",
    },
  },

  // Extended Color Palette
  extended: {
    gold: "#FEB24A",
    silver: "#9FBEBF",
    red: "#EE646B",
    purple: "#AB33FF",
    blue: "#4B7EFF",
    white: "#FFFFFF",
    grey: "#B5B5B6",
    bronze: "#CF6742",
  },

  // Semantic Colors
  semantic: {
    success: "#25FF99",
    warning: "#FEC21D",
    error: "#EE646B",
    info: "#25DBFF",
  },

  // Background Colors
  background: {
    primary: "#131313",
    secondary: "#28273A",
    tertiary: "#0A0F14",
    modal: "#222222",
    card: "#1C1C1E",
    elevated: "#2C2C2E",
  },

  // Text Colors
  text: {
    primary: "#FFFFFF",
    secondary: "#7A7E82",
    tertiary: "#6A6A6A",
    inverse: "#131313",
    accent: "#FF2567",
    muted: "#8E8E93",
  },

  // Border Colors
  border: {
    light: "#3A3A3C",
    medium: "#48484A",
    dark: "#636366",
    accent: "#FF2567",
  },

  // Gradient Definitions
  gradients: {
    primary: ["#FF2567", "#25FF99"],
    secondary: ["#25DBFF", "#AB33FF"],
    warm: ["#FEC21D", "#FEB24A"],
    cool: ["#25DBFF", "#4B7EFF"],
    neon: ["#FF2567", "#AB33FF", "#25DBFF"],
    sunset: ["#FF2567", "#FEC21D"],
    ocean: ["#25DBFF", "#4B7EFF"],
  },
} as const;

export type ColorTokens = typeof colors;

// Helper function to get color value
export const getColor = (path: string): string => {
  const keys = path.split(".");
  let value: any = colors;

  for (const key of keys) {
    value = value[key];
    if (value === undefined) {
      console.warn(`Color path not found: ${path}`);
      return "#000000";
    }
  }

  return value as string;
};
