/**
 * Color Transformer
 * Transforms design tokens to Gluestack color format
 */

import type { ColorToken, GradientToken } from "@jukebox/figma-token-extractor";
import type { GluestackColorTokens } from "../types/gluestack-theme";

/**
 * Parse a hex color to RGB values
 */
function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1] || "0", 16),
        g: parseInt(result[2] || "0", 16),
        b: parseInt(result[3] || "0", 16),
      }
    : null;
}

/**
 * Generate color shades from a base color
 */
function generateShades(
  baseColor: string,
  name: string,
): Record<string, string> {
  const rgb = hexToRgb(baseColor);
  if (!rgb) return { [name]: baseColor };

  const shades: Record<string, string> = {};
  const shadesConfig = [
    { key: "50", lightness: 0.95 },
    { key: "100", lightness: 0.9 },
    { key: "200", lightness: 0.8 },
    { key: "300", lightness: 0.7 },
    { key: "400", lightness: 0.6 },
    { key: "500", lightness: 0.5 },
    { key: "600", lightness: 0.4 },
    { key: "700", lightness: 0.3 },
    { key: "800", lightness: 0.2 },
    { key: "900", lightness: 0.1 },
    { key: "950", lightness: 0.05 },
  ];

  for (const shade of shadesConfig) {
    // Simple lightness adjustment (more sophisticated in production)
    const factor = shade.lightness;
    const newR = Math.round(rgb.r + (255 - rgb.r) * factor);
    const newG = Math.round(rgb.g + (255 - rgb.g) * factor);
    const newB = Math.round(rgb.b + (255 - rgb.b) * factor);

    const hex =
      `#${newR.toString(16).padStart(2, "0")}${newG.toString(16).padStart(2, "0")}${newB.toString(16).padStart(2, "0")}`.toUpperCase();
    shades[shade.key] = hex;
  }

  return shades;
}

/**
 * Categorize colors into semantic groups
 */
function categorizeColor(name: string): string {
  const lowerName = name.toLowerCase();

  if (lowerName.includes("primary") || lowerName.includes("brand"))
    return "primary";
  if (lowerName.includes("secondary")) return "secondary";
  if (lowerName.includes("success") || lowerName.includes("green"))
    return "success";
  if (
    lowerName.includes("error") ||
    lowerName.includes("danger") ||
    lowerName.includes("red")
  )
    return "error";
  if (
    lowerName.includes("warning") ||
    lowerName.includes("yellow") ||
    lowerName.includes("orange")
  )
    return "warning";
  if (
    lowerName.includes("info") ||
    lowerName.includes("blue") ||
    lowerName.includes("cyan")
  )
    return "info";
  if (
    lowerName.includes("gray") ||
    lowerName.includes("grey") ||
    lowerName.includes("neutral")
  )
    return "neutral";
  if (lowerName.includes("background") || lowerName.includes("bg"))
    return "background";
  if (lowerName.includes("text") || lowerName.includes("typography"))
    return "text";
  if (lowerName.includes("border")) return "border";

  return "other";
}

/**
 * Transform color tokens to Gluestack format
 */
export function transformColors(colors: ColorToken[]): GluestackColorTokens {
  const result: GluestackColorTokens = {
    // Base colors
    white: "#FFFFFF",
    black: "#000000",
    transparent: "transparent",

    // Semantic color groups
    primary: {},
    secondary: {},
    success: {},
    error: {},
    warning: {},
    info: {},
    neutral: {},
    background: {},
    text: {},
    border: {},
  };

  // Group colors by category
  const grouped: Record<string, ColorToken[]> = {};

  for (const color of colors) {
    const category = categorizeColor(color.name);
    if (!grouped[category]) {
      grouped[category] = [];
    }
    grouped[category].push(color);
  }

  // Process each category
  for (const [category, categoryColors] of Object.entries(grouped)) {
    if (category === "other") {
      // Add other colors directly
      for (const color of categoryColors) {
        const key = color.name.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
        (result as Record<string, unknown>)[key] = color.value;
      }
    } else if (result[category] && typeof result[category] === "object") {
      // Add to semantic category
      const categoryObj = result[category] as Record<string, string>;

      if (categoryColors.length === 1) {
        // Single color - generate shades
        const shades = generateShades(categoryColors[0]?.value || "", category);
        Object.assign(categoryObj, shades);
      } else {
        // Multiple colors - use as-is
        for (const color of categoryColors) {
          const key =
            color.name
              .replace(/[^a-zA-Z0-9]/g, "")
              .replace(new RegExp(category, "gi"), "")
              .toLowerCase() || "default";
          categoryObj[key] = color.value;
        }
      }
    }
  }

  return result;
}

/**
 * Transform gradient tokens to CSS gradient strings
 */
export function transformGradients(
  gradients: GradientToken[],
): Record<string, string> {
  const result: Record<string, string> = {};

  for (const gradient of gradients) {
    const key = gradient.name.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

    const stops = gradient.stops
      .map((s) => `${s.color} ${Math.round(s.position * 100)}%`)
      .join(", ");

    switch (gradient.type) {
      case "linear":
        result[key] = `linear-gradient(${gradient.angle ?? 180}deg, ${stops})`;
        break;
      case "radial":
        result[key] = `radial-gradient(circle, ${stops})`;
        break;
      case "angular":
        result[key] = `conic-gradient(${stops})`;
        break;
    }
  }

  return result;
}

/**
 * Generate semantic color aliases
 */
export function generateSemanticAliases(
  colors: GluestackColorTokens,
): Record<string, string> {
  const aliases: Record<string, string> = {};

  // Map primary colors to semantic aliases
  const primary = colors.primary as Record<string, string> | undefined;
  if (primary) {
    aliases.primaryLight = primary["100"] || primary["200"] || "";
    aliases.primaryDefault = primary["500"] || primary["default"] || "";
    aliases.primaryDark = primary["700"] || primary["800"] || "";
  }

  // Map error colors
  const error = colors.error as Record<string, string> | undefined;
  if (error) {
    aliases.errorLight = error["100"] || "";
    aliases.errorDefault = error["500"] || error["default"] || "";
    aliases.errorDark = error["700"] || "";
  }

  // Map success colors
  const success = colors.success as Record<string, string> | undefined;
  if (success) {
    aliases.successLight = success["100"] || "";
    aliases.successDefault = success["500"] || success["default"] || "";
    aliases.successDark = success["700"] || "";
  }

  return aliases;
}
