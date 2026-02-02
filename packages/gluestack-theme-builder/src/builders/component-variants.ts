/**
 * Component Variants Builder
 * Generates Gluestack component themes from tokens
 */

import type {
  GluestackTokens,
  GluestackComponents,
  ComponentTheme,
  ComponentVariant,
} from "../types/gluestack-theme";

/**
 * Build Button component theme
 */
function buildButtonTheme(tokens: GluestackTokens): ComponentTheme {
  const primary = tokens.colors.primary as Record<string, string> | undefined;
  const primaryColor = primary?.["500"] || primary?.default || "#007AFF";
  const primaryDark = primary?.["700"] || "#0056B3";

  return {
    baseStyle: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      borderRadius: "$md",
      gap: "$2",
    },
    variants: {
      variant: {
        solid: {
          bg: "$primary500",
          _text: { color: "$white" },
          _icon: { color: "$white" },
          ":hover": {
            bg: "$primary600",
          },
          ":active": {
            bg: "$primary700",
          },
          ":disabled": {
            opacity: 0.5,
          },
        },
        outline: {
          bg: "transparent",
          borderWidth: 1,
          borderColor: "$primary500",
          _text: { color: "$primary500" },
          _icon: { color: "$primary500" },
          ":hover": {
            bg: "$primary50",
          },
          ":active": {
            bg: "$primary100",
          },
          ":disabled": {
            opacity: 0.5,
          },
        },
        ghost: {
          bg: "transparent",
          _text: { color: "$primary500" },
          _icon: { color: "$primary500" },
          ":hover": {
            bg: "$primary50",
          },
          ":active": {
            bg: "$primary100",
          },
          ":disabled": {
            opacity: 0.5,
          },
        },
        link: {
          bg: "transparent",
          _text: {
            color: "$primary500",
            textDecorationLine: "underline",
          } as any,
          ":hover": {
            _text: { color: "$primary600" },
          },
          ":disabled": {
            opacity: 0.5,
          },
        },
      },
      size: {
        xs: {
          h: 28,
          px: "$2",
          _text: { fontSize: "$xs" },
          _icon: { size: 12 },
        },
        sm: {
          h: 32,
          px: "$3",
          _text: { fontSize: "$sm" },
          _icon: { size: 14 },
        },
        md: {
          h: 40,
          px: "$4",
          _text: { fontSize: "$md" },
          _icon: { size: 16 },
        },
        lg: {
          h: 48,
          px: "$5",
          _text: { fontSize: "$lg" },
          _icon: { size: 18 },
        },
        xl: {
          h: 56,
          px: "$6",
          _text: { fontSize: "$xl" },
          _icon: { size: 20 },
        },
      },
      action: {
        primary: {
          bg: "$primary500",
          ":hover": { bg: "$primary600" },
          ":active": { bg: "$primary700" },
        },
        secondary: {
          bg: "$secondary500",
          ":hover": { bg: "$secondary600" },
          ":active": { bg: "$secondary700" },
        },
        positive: {
          bg: "$success500",
          ":hover": { bg: "$success600" },
          ":active": { bg: "$success700" },
        },
        negative: {
          bg: "$error500",
          ":hover": { bg: "$error600" },
          ":active": { bg: "$error700" },
        },
      },
    },
    defaultProps: {
      variant: "solid",
      size: "md",
      action: "primary",
    },
  };
}

/**
 * Build Text component theme
 */
function buildTextTheme(tokens: GluestackTokens): ComponentTheme {
  return {
    baseStyle: {
      color: "$text900",
      fontFamily: "$body",
    },
    variants: {
      size: {
        "2xs": { fontSize: "$2xs", lineHeight: "$2xs" },
        xs: { fontSize: "$xs", lineHeight: "$xs" },
        sm: { fontSize: "$sm", lineHeight: "$sm" },
        md: { fontSize: "$md", lineHeight: "$md" },
        lg: { fontSize: "$lg", lineHeight: "$lg" },
        xl: { fontSize: "$xl", lineHeight: "$xl" },
        "2xl": { fontSize: "$2xl", lineHeight: "$2xl" },
        "3xl": { fontSize: "$3xl", lineHeight: "$3xl" },
        "4xl": { fontSize: "$4xl", lineHeight: "$4xl" },
        "5xl": { fontSize: "$5xl", lineHeight: "$5xl" },
        "6xl": { fontSize: "$6xl", lineHeight: "$6xl" },
      },
    },
    defaultProps: {
      size: "md",
    },
  };
}

/**
 * Build Heading component theme
 */
function buildHeadingTheme(tokens: GluestackTokens): ComponentTheme {
  return {
    baseStyle: {
      color: "$text900",
      fontFamily: "$heading",
      fontWeight: "$bold",
    },
    variants: {
      size: {
        xs: { fontSize: "$sm", lineHeight: "$sm" },
        sm: { fontSize: "$md", lineHeight: "$md" },
        md: { fontSize: "$lg", lineHeight: "$lg" },
        lg: { fontSize: "$xl", lineHeight: "$xl" },
        xl: { fontSize: "$2xl", lineHeight: "$2xl" },
        "2xl": { fontSize: "$3xl", lineHeight: "$3xl" },
        "3xl": { fontSize: "$4xl", lineHeight: "$4xl" },
        "4xl": { fontSize: "$5xl", lineHeight: "$5xl" },
        "5xl": { fontSize: "$6xl", lineHeight: "$6xl" },
      },
    },
    defaultProps: {
      size: "lg",
    },
  };
}

/**
 * Build Input component theme
 */
function buildInputTheme(tokens: GluestackTokens): ComponentTheme {
  return {
    baseStyle: {
      borderWidth: 1,
      borderColor: "$border300",
      borderRadius: "$md",
      bg: "$background50",
      _text: {
        color: "$text900",
      },
      _placeholder: {
        color: "$text400",
      },
      ":focus": {
        borderColor: "$primary500",
        bg: "$white",
      },
      ":hover": {
        borderColor: "$border400",
      },
      ":disabled": {
        opacity: 0.5,
        bg: "$background100",
      },
      ":invalid": {
        borderColor: "$error500",
      },
    },
    variants: {
      variant: {
        outline: {
          borderWidth: 1,
          bg: "transparent",
        },
        filled: {
          borderWidth: 0,
          bg: "$background100",
          ":focus": {
            bg: "$background50",
          },
        },
        underlined: {
          borderWidth: 0,
          borderBottomWidth: 1,
          borderRadius: 0,
          bg: "transparent",
        },
      },
      size: {
        sm: {
          h: 32,
          px: "$2",
          _text: { fontSize: "$sm" },
        },
        md: {
          h: 40,
          px: "$3",
          _text: { fontSize: "$md" },
        },
        lg: {
          h: 48,
          px: "$4",
          _text: { fontSize: "$lg" },
        },
        xl: {
          h: 56,
          px: "$5",
          _text: { fontSize: "$xl" },
        },
      },
    },
    defaultProps: {
      variant: "outline",
      size: "md",
    },
  };
}

/**
 * Build Badge component theme
 */
function buildBadgeTheme(tokens: GluestackTokens): ComponentTheme {
  return {
    baseStyle: {
      flexDirection: "row",
      alignItems: "center",
      borderRadius: "$full",
      px: "$2",
      py: "$0.5",
    },
    variants: {
      variant: {
        solid: {
          bg: "$primary500",
          _text: { color: "$white" },
        },
        outline: {
          bg: "transparent",
          borderWidth: 1,
          borderColor: "$primary500",
          _text: { color: "$primary500" },
        },
        subtle: {
          bg: "$primary100",
          _text: { color: "$primary700" },
        },
      },
      action: {
        success: {
          bg: "$success500",
          _text: { color: "$white" },
        },
        error: {
          bg: "$error500",
          _text: { color: "$white" },
        },
        warning: {
          bg: "$warning500",
          _text: { color: "$white" },
        },
        info: {
          bg: "$info500",
          _text: { color: "$white" },
        },
      },
      size: {
        sm: {
          px: "$1.5",
          py: "$0.5",
          _text: { fontSize: "$2xs" },
        },
        md: {
          px: "$2",
          py: "$1",
          _text: { fontSize: "$xs" },
        },
        lg: {
          px: "$2.5",
          py: "$1.5",
          _text: { fontSize: "$sm" },
        },
      },
    },
    defaultProps: {
      variant: "subtle",
      size: "md",
    },
  };
}

/**
 * Build Card component theme
 */
function buildCardTheme(tokens: GluestackTokens): ComponentTheme {
  return {
    baseStyle: {
      bg: "$white",
      borderRadius: "$lg",
      p: "$4",
      shadowColor: "$black",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    variants: {
      variant: {
        elevated: {
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.15,
          shadowRadius: 8,
          elevation: 4,
        },
        outline: {
          borderWidth: 1,
          borderColor: "$border200",
          shadowOpacity: 0,
          elevation: 0,
        },
        ghost: {
          bg: "transparent",
          shadowOpacity: 0,
          elevation: 0,
        },
        filled: {
          bg: "$background50",
          shadowOpacity: 0,
          elevation: 0,
        },
      },
      size: {
        sm: { p: "$2" },
        md: { p: "$4" },
        lg: { p: "$6" },
      },
    },
    defaultProps: {
      variant: "elevated",
      size: "md",
    },
  };
}

/**
 * Build all component themes
 */
export function buildComponentThemes(
  tokens: GluestackTokens,
): GluestackComponents {
  return {
    Button: buildButtonTheme(tokens),
    Text: buildTextTheme(tokens),
    Heading: buildHeadingTheme(tokens),
    Input: buildInputTheme(tokens),
    Badge: buildBadgeTheme(tokens),
    Card: buildCardTheme(tokens),
  };
}

/**
 * Build state variants for a component
 */
export function buildStateVariants(
  baseColor: string,
  states: ("hover" | "active" | "focus" | "disabled")[],
): Record<string, ComponentVariant> {
  const variants: Record<string, ComponentVariant> = {};

  for (const state of states) {
    switch (state) {
      case "hover":
        variants[":hover"] = {
          opacity: 0.9,
        };
        break;
      case "active":
        variants[":active"] = {
          opacity: 0.8,
          transform: { scale: 0.98 },
        };
        break;
      case "focus":
        variants[":focus"] = {
          borderColor: "$primary500",
        };
        break;
      case "disabled":
        variants[":disabled"] = {
          opacity: 0.5,
        };
        break;
    }
  }

  return variants;
}
