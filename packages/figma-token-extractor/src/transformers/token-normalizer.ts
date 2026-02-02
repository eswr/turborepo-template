/**
 * Token Normalizer
 * Normalizes Figma names to consistent token names
 */

import { camelCase, pascalCase, kebabCase } from "change-case";

export type NamingConvention =
  | "camelCase"
  | "PascalCase"
  | "kebab-case"
  | "snake_case";

/**
 * Normalize a token name to a specific convention
 */
export function normalizeTokenName(
  name: string,
  convention: NamingConvention = "camelCase",
): string {
  // Clean up the name first
  const cleaned = name
    .replace(/[^\w\s/-]/g, "") // Remove special chars except / and -
    .replace(/\s+/g, "-") // Replace spaces with dashes
    .replace(/\/+/g, ".") // Replace slashes with dots
    .trim();

  switch (convention) {
    case "camelCase":
      return camelCase(cleaned);
    case "PascalCase":
      return pascalCase(cleaned);
    case "kebab-case":
      return kebabCase(cleaned);
    case "snake_case":
      return cleaned.toLowerCase().replace(/-/g, "_");
    default:
      return camelCase(cleaned);
  }
}

/**
 * Convert a Figma style path to a token path
 * e.g., "Colors/Brand/Primary" -> "colors.brand.primary"
 */
export function stylePathToTokenPath(stylePath: string): string {
  return stylePath
    .split("/")
    .map((part) => camelCase(part.trim()))
    .join(".");
}

/**
 * Parse a Figma layer name to extract semantic meaning
 */
export function parseLayerName(name: string): {
  baseName: string;
  variant?: string;
  state?: string;
  size?: string;
} {
  const parts = name.split("/").map((p) => p.trim());

  const result: {
    baseName: string;
    variant?: string;
    state?: string;
    size?: string;
  } = {
    baseName: parts[0] || "",
  };

  // Common variant patterns
  const variantPatterns = [
    "primary",
    "secondary",
    "tertiary",
    "success",
    "warning",
    "error",
    "info",
    "default",
    "outline",
    "ghost",
    "solid",
  ];
  const statePatterns = [
    "default",
    "hover",
    "pressed",
    "active",
    "focused",
    "disabled",
  ];
  const sizePatterns = [
    "xs",
    "sm",
    "md",
    "lg",
    "xl",
    "2xl",
    "small",
    "medium",
    "large",
  ];

  for (let i = 1; i < parts.length; i++) {
    const part = parts[i]?.toLowerCase() || "";

    if (variantPatterns.includes(part)) {
      result.variant = part;
    } else if (statePatterns.includes(part)) {
      result.state = part;
    } else if (sizePatterns.includes(part)) {
      result.size = part;
    }
  }

  return result;
}

/**
 * Generate a semantic token name from parsed layer info
 */
export function generateSemanticTokenName(
  baseName: string,
  options: {
    variant?: string;
    state?: string;
    size?: string;
    category?: string;
  } = {},
): string {
  const parts: string[] = [];

  if (options.category) {
    parts.push(options.category);
  }

  parts.push(baseName);

  if (options.variant) {
    parts.push(options.variant);
  }

  if (options.state && options.state !== "default") {
    parts.push(options.state);
  }

  if (options.size && options.size !== "md") {
    parts.push(options.size);
  }

  return camelCase(parts.join("-"));
}

/**
 * Deduplicate tokens by name, keeping the last occurrence
 */
export function deduplicateTokens<T extends { name: string }>(
  tokens: T[],
): T[] {
  const seen = new Map<string, T>();

  for (const token of tokens) {
    seen.set(token.name, token);
  }

  return Array.from(seen.values());
}

/**
 * Sort tokens by name
 */
export function sortTokensByName<T extends { name: string }>(tokens: T[]): T[] {
  return [...tokens].sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Group tokens by a prefix pattern
 */
export function groupTokensByPrefix<T extends { name: string }>(
  tokens: T[],
  delimiter: string = ".",
): Record<string, T[]> {
  const groups: Record<string, T[]> = {};

  for (const token of tokens) {
    const prefix = token.name.split(delimiter)[0] || "other";
    if (!groups[prefix]) {
      groups[prefix] = [];
    }
    groups[prefix].push(token);
  }

  return groups;
}
