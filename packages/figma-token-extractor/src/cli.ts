#!/usr/bin/env bun
/**
 * Figma Token Extractor CLI
 *
 * Usage:
 *   bun run extract --input <figma-json-file> [--node-id <id>] [--output <dir>]
 */

import { parseArgs } from "util";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { join } from "path";
import { extractTokens } from "./index";
import { generateTokenFiles } from "./generators/token-generator";
import type { FigmaNode } from "./types/figma-json";

const { values } = parseArgs({
  args: process.argv.slice(2),
  options: {
    input: { type: "string", short: "i" },
    "node-id": { type: "string", short: "n" },
    output: { type: "string", short: "o", default: "./tokens" },
    format: { type: "string", short: "f", default: "ts" },
    help: { type: "boolean", short: "h" },
  },
});

if (values.help) {
  console.log(`
Figma Token Extractor CLI

Usage:
  bun run src/cli.ts --input <figma-json-file> [options]

Options:
  -i, --input <file>    Path to Figma JSON export file (required)
  -n, --node-id <id>    Specific node ID to extract from (e.g., "11:1011" or "11-1011")
  -o, --output <dir>    Output directory for generated files (default: ./tokens)
  -f, --format <fmt>    Output format: "ts" or "json" (default: ts)
  -h, --help            Show this help message

Examples:
  # Extract all tokens from a Figma file
  bun run src/cli.ts -i figma-export.json -o ./src/tokens

  # Extract from a specific node
  bun run src/cli.ts -i figma-export.json -n "11:1011" -o ./src/tokens

  # Output as JSON
  bun run src/cli.ts -i figma-export.json -f json
`);
  process.exit(0);
}

if (!values.input) {
  console.error("Error: --input is required");
  console.error("Run with --help for usage information");
  process.exit(1);
}

async function main() {
  const inputPath = values.input!;
  const outputDir = values.output!;
  const nodeId = values["node-id"];
  const format = (values.format as "ts" | "json") || "ts";

  console.log(`\n🎨 Figma Token Extractor\n`);
  console.log(`Input: ${inputPath}`);
  console.log(`Output: ${outputDir}`);
  if (nodeId) console.log(`Node ID: ${nodeId}`);
  console.log(`Format: ${format}`);
  console.log("");

  // Read input file
  let figmaData: FigmaNode;
  try {
    const content = readFileSync(inputPath, "utf-8");
    const parsed = JSON.parse(content);

    // Handle both document wrapper and direct node
    figmaData = parsed.document || parsed;
  } catch (error) {
    console.error(`Error reading input file: ${error}`);
    process.exit(1);
  }

  // Extract tokens
  console.log("Extracting tokens...");
  const result = extractTokens(figmaData, { nodeId });

  console.log(`  Colors: ${result.colors.length}`);
  console.log(`  Gradients: ${result.gradients.length}`);
  console.log(`  Typography: ${result.typography.length}`);
  console.log(`  Spacing: ${result.spacing.length}`);
  console.log(`  Radii: ${result.radii.length}`);
  console.log(`  Shadows: ${result.shadows.length}`);
  console.log(`  Components: ${result.componentInventory.length}`);
  console.log("");

  // Generate files
  console.log("Generating files...");
  const files = generateTokenFiles(result, {
    outputDir,
    format,
    includeIndex: true,
  });

  // Create output directory
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true });
  }

  // Write files
  for (const [filename, content] of files) {
    const filepath = join(outputDir, filename);
    writeFileSync(filepath, content);
    console.log(`  ✓ ${filename}`);
  }

  console.log(`\n✅ Done! Generated ${files.size} files.\n`);
}

main().catch(console.error);
