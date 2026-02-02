#!/usr/bin/env bun
/**
 * Design System Linter CLI
 *
 * Usage:
 *   bun run src/cli.ts [options]
 */

import { parseArgs } from "util";
import { lint, format, createConfig } from "./index";

const { values } = parseArgs({
  args: process.argv.slice(2),
  options: {
    include: { type: "string", short: "i", multiple: true },
    exclude: { type: "string", short: "e", multiple: true },
    format: { type: "string", short: "f", default: "text" },
    fix: { type: "boolean", default: false },
    quiet: { type: "boolean", short: "q", default: false },
    help: { type: "boolean", short: "h" },
  },
});

if (values.help) {
  console.log(`
Design System Linter

Checks code for design system consistency violations.

Usage:
  bun run src/cli.ts [options]

Options:
  -i, --include <pattern>  File patterns to include (can be repeated)
  -e, --exclude <pattern>  File patterns to exclude (can be repeated)
  -f, --format <format>    Output format: "text" or "json" (default: text)
  --fix                    Attempt to fix violations (where possible)
  -q, --quiet              Only show errors, not warnings or info
  -h, --help               Show this help message

Examples:
  # Lint all TypeScript files in src
  bun run src/cli.ts -i "src/**/*.tsx"

  # Lint with JSON output
  bun run src/cli.ts -f json

  # Exclude test files
  bun run src/cli.ts -e "**/*.test.*" -e "**/*.spec.*"

Rules:
  - no-hardcoded-colors    Disallows hardcoded color values
  - spacing-scale          Ensures spacing values are from the scale
  - typography-scale       Ensures font sizes/weights are from the scale
  - component-state-coverage  Checks interactive components have all states
  - token-usage            Encourages use of design tokens
`);
  process.exit(0);
}

async function main() {
  const config = createConfig({
    include: values.include || ["**/*.tsx", "**/*.ts"],
    exclude: values.exclude || ["**/node_modules/**", "**/dist/**"],
    format: values.format as "text" | "json",
  });

  if (values.quiet) {
    config.rules = {
      ...config.rules,
      "component-state-coverage": "off",
    };
  }

  console.log("\nDesign System Linter\n");
  console.log("Scanning files...\n");

  try {
    const results = await lint(config);

    // Filter results if quiet mode
    if (values.quiet) {
      results.violations = results.violations.filter(
        (v) => v.severity === "error",
      );
      results.warnings = 0;
      results.infos = 0;
    }

    const output = format(results, config.format);
    console.log(output);

    // Exit with error code if there are errors
    if (!results.passed) {
      process.exit(1);
    }
  } catch (error) {
    console.error("Error running linter:", error);
    process.exit(1);
  }
}

main();
