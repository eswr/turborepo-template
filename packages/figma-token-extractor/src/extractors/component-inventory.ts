/**
 * Component Inventory Extractor
 * Analyzes components and their token usage
 */

import type {
  FigmaNode,
  FigmaDocument,
  ExtractorOptions,
} from "../types/figma-json";
import type { ComponentInventoryItem } from "../types/tokens";
import { figmaColorToHex } from "./color-extractor";

/**
 * Extract component inventory from a Figma document
 */
export function extractComponentInventory(
  node: FigmaNode,
  options: ExtractorOptions = {},
): ComponentInventoryItem[] {
  const inventory: ComponentInventoryItem[] = [];

  function analyzeNode(node: FigmaNode): ComponentInventoryItem | null {
    if (node.visible === false && !options.includeHidden) {
      return null;
    }

    // Check if this is a component or component set
    const isComponent =
      node.type === "COMPONENT" || node.type === "COMPONENT_SET";
    const isInstance = node.type === "INSTANCE";

    if (!isComponent && !isInstance) {
      return null;
    }

    // Collect token usage
    const usedColors: string[] = [];
    const usedTypography: string[] = [];
    const usedSpacing: number[] = [];

    function collectTokenUsage(n: FigmaNode) {
      // Colors from fills
      if (n.fills && Array.isArray(n.fills)) {
        for (const fill of n.fills) {
          if (fill.type === "SOLID" && fill.color && fill.visible !== false) {
            usedColors.push(figmaColorToHex(fill.color));
          }
        }
      }

      // Colors from strokes
      if (n.strokes && Array.isArray(n.strokes)) {
        for (const stroke of n.strokes) {
          if (
            stroke.type === "SOLID" &&
            stroke.color &&
            stroke.visible !== false
          ) {
            usedColors.push(figmaColorToHex(stroke.color));
          }
        }
      }

      // Typography from text nodes
      if (n.type === "TEXT" && n.style) {
        usedTypography.push(
          `${n.style.fontFamily}-${n.style.fontSize}-${n.style.fontWeight}`,
        );
      }

      // Spacing from layout
      if (n.itemSpacing !== undefined && n.itemSpacing > 0) {
        usedSpacing.push(n.itemSpacing);
      }
      if (n.paddingLeft !== undefined && n.paddingLeft > 0) {
        usedSpacing.push(n.paddingLeft);
      }
      if (n.paddingTop !== undefined && n.paddingTop > 0) {
        usedSpacing.push(n.paddingTop);
      }

      // Recurse
      if (n.children) {
        for (const child of n.children) {
          collectTokenUsage(child);
        }
      }
    }

    collectTokenUsage(node);

    // Extract variants from name (e.g., "Button/Primary/Large")
    const variants = node.name.includes("/")
      ? node.name.split("/").slice(1)
      : undefined;

    return {
      name: node.name.split("/")[0] || "", // Base component name
      nodeId: node.id,
      type: node.type,
      variants,
      usedColors: [...new Set(usedColors)],
      usedTypography: [...new Set(usedTypography)],
      usedSpacing: [...new Set(usedSpacing)].sort((a, b) => a - b),
      instances: isInstance ? 1 : 0,
    };
  }

  function traverse(node: FigmaNode) {
    const item = analyzeNode(node);
    if (item) {
      // Check if we already have this component
      const existing = inventory.find(
        (i) => i.name === item.name && i.type === item.type,
      );
      if (existing) {
        // Merge data
        existing.usedColors = [
          ...new Set([...existing.usedColors, ...item.usedColors]),
        ];
        existing.usedTypography = [
          ...new Set([...existing.usedTypography, ...item.usedTypography]),
        ];
        existing.usedSpacing = [
          ...new Set([...existing.usedSpacing, ...item.usedSpacing]),
        ].sort((a, b) => a - b);
        existing.instances += item.instances;
        if (item.variants) {
          existing.variants = [
            ...new Set([...(existing.variants || []), ...item.variants]),
          ];
        }
      } else {
        inventory.push(item);
      }
    }

    // Always traverse children
    if (node.children) {
      for (const child of node.children) {
        traverse(child);
      }
    }
  }

  traverse(node);

  return inventory;
}

/**
 * Generate component inventory report
 */
export function generateInventoryReport(
  inventory: ComponentInventoryItem[],
): string {
  const lines: string[] = [
    "# Component Inventory Report",
    "",
    `Generated at: ${new Date().toISOString()}`,
    `Total Components: ${inventory.length}`,
    "",
    "---",
    "",
  ];

  // Group by type
  const components = inventory.filter((i) => i.type === "COMPONENT");
  const componentSets = inventory.filter((i) => i.type === "COMPONENT_SET");
  const instances = inventory.filter((i) => i.type === "INSTANCE");

  if (componentSets.length > 0) {
    lines.push("## Component Sets");
    lines.push("");
    for (const comp of componentSets) {
      lines.push(`### ${comp.name}`);
      lines.push(`- Node ID: \`${comp.nodeId}\``);
      if (comp.variants && comp.variants.length > 0) {
        lines.push(`- Variants: ${comp.variants.join(", ")}`);
      }
      lines.push(`- Colors used: ${comp.usedColors.length}`);
      lines.push(`- Typography styles: ${comp.usedTypography.length}`);
      lines.push(`- Spacing values: ${comp.usedSpacing.join(", ") || "none"}`);
      lines.push("");
    }
  }

  if (components.length > 0) {
    lines.push("## Components");
    lines.push("");
    for (const comp of components) {
      lines.push(`### ${comp.name}`);
      lines.push(`- Node ID: \`${comp.nodeId}\``);
      lines.push(
        `- Colors: ${comp.usedColors.slice(0, 5).join(", ")}${comp.usedColors.length > 5 ? "..." : ""}`,
      );
      lines.push("");
    }
  }

  // Token usage summary
  lines.push("## Token Usage Summary");
  lines.push("");

  const allColors = new Set<string>();
  const allTypography = new Set<string>();
  const allSpacing = new Set<number>();

  for (const item of inventory) {
    item.usedColors.forEach((c) => allColors.add(c));
    item.usedTypography.forEach((t) => allTypography.add(t));
    item.usedSpacing.forEach((s) => allSpacing.add(s));
  }

  lines.push(`- Unique colors: ${allColors.size}`);
  lines.push(`- Unique typography styles: ${allTypography.size}`);
  lines.push(`- Unique spacing values: ${allSpacing.size}`);
  lines.push("");

  // Color palette
  lines.push("### Color Palette");
  lines.push("");
  lines.push("| Color | Hex |");
  lines.push("|-------|-----|");
  for (const color of Array.from(allColors).slice(0, 20)) {
    lines.push(
      `| ![${color}](https://via.placeholder.com/20/${color.replace("#", "")}/${color.replace("#", "")}) | \`${color}\` |`,
    );
  }

  return lines.join("\n");
}

/**
 * Analyze component consistency
 */
export function analyzeConsistency(inventory: ComponentInventoryItem[]): {
  issues: string[];
  score: number;
} {
  const issues: string[] = [];
  let totalChecks = 0;
  let passedChecks = 0;

  // Check for components using too many colors
  for (const comp of inventory) {
    totalChecks++;
    if (comp.usedColors.length > 10) {
      issues.push(
        `${comp.name} uses ${comp.usedColors.length} colors - consider reducing`,
      );
    } else {
      passedChecks++;
    }
  }

  // Check for non-standard spacing
  const standardSpacing = [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64];
  for (const comp of inventory) {
    for (const spacing of comp.usedSpacing) {
      totalChecks++;
      if (!standardSpacing.includes(spacing)) {
        issues.push(`${comp.name} uses non-standard spacing: ${spacing}px`);
      } else {
        passedChecks++;
      }
    }
  }

  const score =
    totalChecks > 0 ? Math.round((passedChecks / totalChecks) * 100) : 100;

  return { issues, score };
}
