import React from "react";
import {
  Text as RNText,
  TextProps as RNTextProps,
  StyleSheet,
} from "react-native";
import { typography, TextStyle as TextStyleToken } from "../tokens/typography";
import { colors } from "../tokens/colors";

// Extended text props interface
export interface TypographyProps extends RNTextProps {
  /** Pre-defined text style variant */
  variant?: TextStyleToken;
  /** Override font family */
  fontFamily?: string;
  /** Override font size */
  fontSize?: number;
  /** Override font weight */
  fontWeight?: string;
  /** Override line height */
  lineHeight?: number;
  /** Override letter spacing */
  letterSpacing?: number;
  /** Text color - can use token path like 'text.primary' or direct color */
  color?: string;
  /** Text alignment */
  textAlign?: "auto" | "left" | "right" | "center" | "justify";
  /** Whether to truncate text with ellipsis */
  truncate?: boolean;
  /** Number of lines to show before truncating */
  numberOfLines?: number;
  /** Apply strikethrough */
  strikethrough?: boolean;
  /** Apply underline */
  underline?: boolean;
  /** Transform text case */
  textTransform?: "none" | "capitalize" | "uppercase" | "lowercase";
  /** Disable font scaling */
  allowFontScaling?: boolean;
}

/**
 * Typography Component
 *
 * A flexible text component that supports design system tokens and variants.
 * Built on top of React Native Text with Jukebox design system integration.
 *
 * @example
 * <Typography variant="h1">Heading Text</Typography>
 * <Typography variant="body" color="text.secondary">Body text</Typography>
 * <Typography fontSize={20} fontWeight="600">Custom styled text</Typography>
 */
export const Typography: React.FC<TypographyProps> = ({
  variant,
  fontFamily,
  fontSize,
  fontWeight,
  lineHeight,
  letterSpacing,
  color,
  textAlign,
  truncate,
  numberOfLines,
  strikethrough,
  underline,
  textTransform,
  style,
  children,
  allowFontScaling = false,
  ...rest
}) => {
  // Get base styles from variant
  const variantStyles = variant ? typography.textStyles[variant] : null;

  // Resolve color
  let resolvedColor = color;
  if (color?.includes(".")) {
    const colorParts = color.split(".");
    let colorValue: any = colors;
    for (const part of colorParts) {
      colorValue = colorValue[part];
    }
    resolvedColor = colorValue || color;
  }

  // Build text decoration style
  let textDecorationLine: any = "none";
  if (strikethrough && underline) {
    textDecorationLine = "underline line-through";
  } else if (strikethrough) {
    textDecorationLine = "line-through";
  } else if (underline) {
    textDecorationLine = "underline";
  }

  // Combine all styles
  const combinedStyles = StyleSheet.flatten(
    [
      variantStyles && {
        fontFamily: variantStyles.fontFamily,
        fontSize: variantStyles.fontSize,
        fontWeight: variantStyles.fontWeight,
        lineHeight: variantStyles.lineHeight * (variantStyles.fontSize || 16),
        letterSpacing: variantStyles.letterSpacing,
        ...((variantStyles as any).textTransform && {
          textTransform: (variantStyles as any).textTransform,
        }),
      },
      fontFamily && { fontFamily },
      fontSize && { fontSize },
      fontWeight && { fontWeight },
      lineHeight && {
        lineHeight: lineHeight * (fontSize || variantStyles?.fontSize || 16),
      },
      letterSpacing !== undefined && { letterSpacing },
      resolvedColor && { color: resolvedColor },
      textAlign && { textAlign },
      textTransform && { textTransform },
      textDecorationLine !== "none" && { textDecorationLine },
      style,
    ].filter(Boolean),
  );

  return (
    <RNText
      style={combinedStyles}
      numberOfLines={truncate || numberOfLines ? numberOfLines || 1 : undefined}
      ellipsizeMode={truncate ? "tail" : undefined}
      allowFontScaling={allowFontScaling}
      {...rest}
    >
      {children}
    </RNText>
  );
};

// Pre-built variant components for convenience
export const H1: React.FC<Omit<TypographyProps, "variant">> = (props) => (
  <Typography variant="h1" {...props} />
);

export const H2: React.FC<Omit<TypographyProps, "variant">> = (props) => (
  <Typography variant="h2" {...props} />
);

export const H3: React.FC<Omit<TypographyProps, "variant">> = (props) => (
  <Typography variant="h3" {...props} />
);

export const H4: React.FC<Omit<TypographyProps, "variant">> = (props) => (
  <Typography variant="h4" {...props} />
);

export const H5: React.FC<Omit<TypographyProps, "variant">> = (props) => (
  <Typography variant="h5" {...props} />
);

export const H6: React.FC<Omit<TypographyProps, "variant">> = (props) => (
  <Typography variant="h6" {...props} />
);

export const Body: React.FC<Omit<TypographyProps, "variant">> = (props) => (
  <Typography variant="body" {...props} />
);

export const BodyLarge: React.FC<Omit<TypographyProps, "variant">> = (
  props,
) => <Typography variant="bodyLarge" {...props} />;

export const BodySmall: React.FC<Omit<TypographyProps, "variant">> = (
  props,
) => <Typography variant="bodySmall" {...props} />;

export const Caption: React.FC<Omit<TypographyProps, "variant">> = (props) => (
  <Typography variant="caption" {...props} />
);

export const Label: React.FC<Omit<TypographyProps, "variant">> = (props) => (
  <Typography variant="label" {...props} />
);

export const ButtonText: React.FC<Omit<TypographyProps, "variant">> = (
  props,
) => <Typography variant="button" {...props} />;

export const Overline: React.FC<Omit<TypographyProps, "variant">> = (props) => (
  <Typography variant="overline" {...props} />
);

export const Display: React.FC<Omit<TypographyProps, "variant">> = (props) => (
  <Typography variant="display" {...props} />
);

export default Typography;
