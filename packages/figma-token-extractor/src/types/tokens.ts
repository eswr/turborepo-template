/**
 * Design Token Types
 * Output types for extracted tokens
 */

export interface ColorToken {
  name: string;
  value: string; // Hex color
  rgba: { r: number; g: number; b: number; a: number };
  description?: string;
  figmaStyleId?: string;
}

export interface GradientToken {
  name: string;
  type: "linear" | "radial" | "angular";
  stops: { color: string; position: number }[];
  angle?: number;
  description?: string;
}

export interface TypographyToken {
  name: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number | string;
  lineHeight: number | string;
  letterSpacing: number;
  textTransform?: "none" | "uppercase" | "lowercase" | "capitalize";
  fontStyle?: "normal" | "italic";
  description?: string;
  figmaStyleId?: string;
}

export interface SpacingToken {
  name: string;
  value: number;
  description?: string;
}

export interface RadiusToken {
  name: string;
  value: number | [number, number, number, number];
  description?: string;
}

export interface ShadowToken {
  name: string;
  type: "drop" | "inner";
  color: string;
  offset: { x: number; y: number };
  blur: number;
  spread: number;
  description?: string;
}

export interface ComponentInventoryItem {
  name: string;
  nodeId: string;
  type: string;
  variants?: string[];
  usedColors: string[];
  usedTypography: string[];
  usedSpacing: number[];
  instances: number;
  children?: ComponentInventoryItem[];
}

export interface TokenExtractionResult {
  colors: ColorToken[];
  gradients: GradientToken[];
  typography: TypographyToken[];
  spacing: SpacingToken[];
  radii: RadiusToken[];
  shadows: ShadowToken[];
  componentInventory: ComponentInventoryItem[];
  metadata: {
    extractedAt: string;
    sourceNodeId?: string;
    totalComponents: number;
    totalTokens: number;
  };
}

export interface TokenReference {
  type: "color" | "typography" | "spacing" | "radius" | "shadow";
  name: string;
  path: string; // e.g., "$colors.brand.primary"
}
