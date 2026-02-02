/**
 * Figma to TypeScript Transformer
 * Converts extracted tokens to TypeScript code
 */

import type {
  ColorToken,
  GradientToken,
  TypographyToken,
  SpacingToken,
  RadiusToken,
  ShadowToken,
} from "../types/tokens";
import { normalizeTokenName } from "./token-normalizer";

/**
 * Generate TypeScript code for color tokens
 */
export function generateColorTokensTS(colors: ColorToken[]): string {
  const lines: string[] = [
    "/**",
    " * Color Tokens",
    " * Auto-generated from Figma",
    " */",
    "",
    "export const colors = {",
  ];

  // Group colors by semantic category
  const brandColors = colors.filter(
    (c) =>
      c.name.toLowerCase().includes("brand") ||
      c.name.toLowerCase().includes("primary") ||
      c.name.toLowerCase().includes("secondary"),
  );

  const semanticColors = colors.filter(
    (c) =>
      c.name.toLowerCase().includes("success") ||
      c.name.toLowerCase().includes("error") ||
      c.name.toLowerCase().includes("warning") ||
      c.name.toLowerCase().includes("info"),
  );

  const neutralColors = colors.filter(
    (c) =>
      c.name.toLowerCase().includes("gray") ||
      c.name.toLowerCase().includes("grey") ||
      c.name.toLowerCase().includes("neutral") ||
      c.name.toLowerCase().includes("black") ||
      c.name.toLowerCase().includes("white"),
  );

  const otherColors = colors.filter(
    (c) =>
      !brandColors.includes(c) &&
      !semanticColors.includes(c) &&
      !neutralColors.includes(c),
  );

  // Add brand colors
  if (brandColors.length > 0) {
    lines.push("  brand: {");
    for (const color of brandColors) {
      const name = normalizeTokenName(color.name);
      lines.push(`    ${name}: '${color.value}',`);
    }
    lines.push("  },");
  }

  // Add semantic colors
  if (semanticColors.length > 0) {
    lines.push("  semantic: {");
    for (const color of semanticColors) {
      const name = normalizeTokenName(color.name);
      lines.push(`    ${name}: '${color.value}',`);
    }
    lines.push("  },");
  }

  // Add neutral colors
  if (neutralColors.length > 0) {
    lines.push("  neutral: {");
    for (const color of neutralColors) {
      const name = normalizeTokenName(color.name);
      lines.push(`    ${name}: '${color.value}',`);
    }
    lines.push("  },");
  }

  // Add other colors
  if (otherColors.length > 0) {
    lines.push("  palette: {");
    for (const color of otherColors) {
      const name = normalizeTokenName(color.name);
      lines.push(`    ${name}: '${color.value}',`);
    }
    lines.push("  },");
  }

  lines.push("} as const;");
  lines.push("");
  lines.push(
    "export type ColorToken = keyof typeof colors.brand | keyof typeof colors.semantic | keyof typeof colors.neutral | keyof typeof colors.palette;",
  );

  return lines.join("\n");
}

/**
 * Generate TypeScript code for gradient tokens
 */
export function generateGradientTokensTS(gradients: GradientToken[]): string {
  const lines: string[] = [
    "/**",
    " * Gradient Tokens",
    " * Auto-generated from Figma",
    " */",
    "",
    "export const gradients = {",
  ];

  for (const gradient of gradients) {
    const name = normalizeTokenName(gradient.name);
    const stopsStr = gradient.stops
      .map((s) => `{ color: '${s.color}', position: ${s.position} }`)
      .join(", ");

    lines.push(`  ${name}: {`);
    lines.push(`    type: '${gradient.type}',`);
    lines.push(`    stops: [${stopsStr}],`);
    if (gradient.angle !== undefined) {
      lines.push(`    angle: ${gradient.angle},`);
    }
    lines.push("  },");
  }

  lines.push("} as const;");

  return lines.join("\n");
}

/**
 * Generate TypeScript code for typography tokens
 */
export function generateTypographyTokensTS(
  typography: TypographyToken[],
): string {
  const lines: string[] = [
    "/**",
    " * Typography Tokens",
    " * Auto-generated from Figma",
    " */",
    "",
    "// Font families used in the design system",
    "export const fontFamilies = {",
  ];

  // Extract unique font families
  const families = [...new Set(typography.map((t) => t.fontFamily))];
  for (const family of families) {
    const name = normalizeTokenName(family);
    lines.push(`  ${name}: '${family}',`);
  }
  lines.push("} as const;");
  lines.push("");

  // Text styles
  lines.push("export const textStyles = {");

  for (const style of typography) {
    const name = normalizeTokenName(style.name);
    lines.push(`  ${name}: {`);
    lines.push(`    fontFamily: '${style.fontFamily}',`);
    lines.push(`    fontSize: ${style.fontSize},`);
    lines.push(`    fontWeight: '${style.fontWeight}',`);
    lines.push(`    lineHeight: ${style.lineHeight},`);
    lines.push(`    letterSpacing: ${style.letterSpacing},`);
    if (style.textTransform) {
      lines.push(`    textTransform: '${style.textTransform}',`);
    }
    if (style.fontStyle && style.fontStyle !== "normal") {
      lines.push(`    fontStyle: '${style.fontStyle}',`);
    }
    lines.push("  },");
  }

  lines.push("} as const;");
  lines.push("");
  lines.push("export type TextStyle = keyof typeof textStyles;");

  return lines.join("\n");
}

/**
 * Generate TypeScript code for spacing tokens
 */
export function generateSpacingTokensTS(spacing: SpacingToken[]): string {
  const lines: string[] = [
    "/**",
    " * Spacing Tokens",
    " * Auto-generated from Figma",
    " */",
    "",
    "export const spacing = {",
  ];

  // Sort by value
  const sorted = [...spacing].sort((a, b) => a.value - b.value);

  for (const token of sorted) {
    lines.push(`  '${token.value}': ${token.value},`);
  }

  lines.push("} as const;");
  lines.push("");

  // Generate semantic spacing scale
  lines.push("export const spacingScale = {");
  const semanticNames = [
    "none",
    "xs",
    "sm",
    "md",
    "lg",
    "xl",
    "2xl",
    "3xl",
    "4xl",
    "5xl",
  ];
  sorted.slice(0, semanticNames.length).forEach((token, i) => {
    lines.push(`  ${semanticNames[i]}: ${token.value},`);
  });
  lines.push("} as const;");

  return lines.join("\n");
}

/**
 * Generate TypeScript code for radius tokens
 */
export function generateRadiusTokensTS(radii: RadiusToken[]): string {
  const lines: string[] = [
    "/**",
    " * Border Radius Tokens",
    " * Auto-generated from Figma",
    " */",
    "",
    "export const radii = {",
  ];

  for (const radius of radii) {
    const name = normalizeTokenName(radius.name);
    if (Array.isArray(radius.value)) {
      lines.push(`  ${name}: [${radius.value.join(", ")}],`);
    } else {
      lines.push(`  ${name}: ${radius.value},`);
    }
  }

  lines.push("} as const;");

  return lines.join("\n");
}

/**
 * Generate TypeScript code for shadow tokens
 */
export function generateShadowTokensTS(shadows: ShadowToken[]): string {
  const lines: string[] = [
    "/**",
    " * Shadow Tokens",
    " * Auto-generated from Figma",
    " */",
    "",
    "export const shadows = {",
  ];

  for (const shadow of shadows) {
    const name = normalizeTokenName(shadow.name);
    lines.push(`  ${name}: {`);
    lines.push(`    type: '${shadow.type}',`);
    lines.push(`    color: '${shadow.color}',`);
    lines.push(`    offset: { x: ${shadow.offset.x}, y: ${shadow.offset.y} },`);
    lines.push(`    blur: ${shadow.blur},`);
    lines.push(`    spread: ${shadow.spread},`);
    lines.push("  },");
  }

  lines.push("} as const;");
  lines.push("");

  // Generate CSS shadow strings
  lines.push("export const shadowStyles = {");
  for (const shadow of shadows) {
    const name = normalizeTokenName(shadow.name);
    const cssValue = `${shadow.type === "inner" ? "inset " : ""}${shadow.offset.x}px ${shadow.offset.y}px ${shadow.blur}px ${shadow.spread}px ${shadow.color}`;
    lines.push(`  ${name}: '${cssValue}',`);
  }
  lines.push("} as const;");

  return lines.join("\n");
}
