/**
 * Gluestack Theme Types
 * Type definitions for Gluestack UI theme configuration
 */

export interface GluestackColorTokens {
  [key: string]: string | GluestackColorTokens;
}

export interface GluestackFontTokens {
  [key: string]: string;
}

export interface GluestackSpaceTokens {
  [key: string]: number | string;
}

export interface GluestackRadiiTokens {
  [key: string]: number;
}

export interface GluestackFontSizeTokens {
  [key: string]: number;
}

export interface GluestackLineHeightTokens {
  [key: string]: number | string;
}

export interface GluestackFontWeightTokens {
  [key: string]: string | number;
}

export interface GluestackLetterSpacingTokens {
  [key: string]: number;
}

export interface GluestackShadowTokens {
  [key: string]: {
    shadowColor: string;
    shadowOffset: { width: number; height: number };
    shadowOpacity: number;
    shadowRadius: number;
    elevation?: number;
  };
}

export interface GluestackTokens {
  colors: GluestackColorTokens;
  space: GluestackSpaceTokens;
  radii: GluestackRadiiTokens;
  fonts: GluestackFontTokens;
  fontSizes: GluestackFontSizeTokens;
  fontWeights: GluestackFontWeightTokens;
  lineHeights: GluestackLineHeightTokens;
  letterSpacings: GluestackLetterSpacingTokens;
  shadows?: GluestackShadowTokens;
}

export interface ComponentState {
  bg?: string;
  borderColor?: string;
  color?: string;
  opacity?: number;
  transform?: { scale?: number };
  [key: string]: unknown;
}

export interface ComponentVariant {
  bg?: string;
  borderColor?: string;
  borderWidth?: number;
  color?: string;
  _text?: { color?: string };
  _icon?: { color?: string };
  _spinner?: { color?: string };
  ":hover"?: ComponentState;
  ":active"?: ComponentState;
  ":focus"?: ComponentState;
  ":disabled"?: ComponentState;
  [key: string]: unknown;
}

export interface ComponentSizeVariant {
  h?: number | string;
  px?: number | string;
  py?: number | string;
  _text?: { fontSize?: string | number };
  _icon?: { size?: string | number };
  [key: string]: unknown;
}

export interface ComponentTheme {
  baseStyle?: Record<string, unknown>;
  variants?: {
    variant?: Record<string, ComponentVariant>;
    size?: Record<string, ComponentSizeVariant>;
    action?: Record<string, ComponentVariant>;
  };
  defaultProps?: {
    variant?: string;
    size?: string;
    action?: string;
  };
}

export interface GluestackComponents {
  Button?: ComponentTheme;
  Text?: ComponentTheme;
  Heading?: ComponentTheme;
  Input?: ComponentTheme;
  Checkbox?: ComponentTheme;
  Radio?: ComponentTheme;
  Switch?: ComponentTheme;
  Badge?: ComponentTheme;
  Avatar?: ComponentTheme;
  Card?: ComponentTheme;
  Modal?: ComponentTheme;
  Alert?: ComponentTheme;
  Toast?: ComponentTheme;
  [key: string]: ComponentTheme | undefined;
}

export interface GluestackThemeConfig {
  tokens: GluestackTokens;
  components?: GluestackComponents;
  globalStyle?: Record<string, unknown>;
}

export type StateType =
  | "hover"
  | "active"
  | "focus"
  | "disabled"
  | "pressed"
  | "checked"
  | "invalid";
export type VariantType = "solid" | "outline" | "ghost" | "link" | "subtle";
export type SizeType = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
export type ActionType =
  | "primary"
  | "secondary"
  | "positive"
  | "negative"
  | "warning";
