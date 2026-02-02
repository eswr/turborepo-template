#!/usr/bin/env bun
/**
 * Skill Validation Test
 * Validates the mobile-developer skill directory structure and SKILL.md content
 */

import { existsSync, readFileSync, readdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const SKILL_DIR = join(__dirname, "..");

// Colors
const colors = {
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  reset: "\x1b[0m",
};

interface ValidationResult {
  name: string;
  passed: boolean;
  message: string;
}

const results: ValidationResult[] = [];

function check(name: string, condition: boolean, message: string): void {
  results.push({
    name,
    passed: condition,
    message: condition ? message : `FAILED: ${message}`,
  });
}

function printResults(): void {
  console.log("\n" + colors.blue + "━".repeat(60) + colors.reset);
  console.log(colors.blue + "  Skill Validation Results" + colors.reset);
  console.log(colors.blue + "━".repeat(60) + colors.reset + "\n");

  for (const result of results) {
    const symbol = result.passed ? colors.green + "✓" : colors.red + "✗";
    console.log(`${symbol}${colors.reset} ${result.name}`);
    if (!result.passed) {
      console.log(`  ${colors.yellow}→ ${result.message}${colors.reset}`);
    }
  }

  const passed = results.filter((r) => r.passed).length;
  const failed = results.filter((r) => !r.passed).length;

  console.log("\n" + colors.blue + "━".repeat(60) + colors.reset);
  console.log(`  ${colors.green}Passed:${colors.reset} ${passed}`);
  console.log(`  ${colors.red}Failed:${colors.reset} ${failed}`);
  console.log(colors.blue + "━".repeat(60) + colors.reset + "\n");
}

// =============================================================================
// STRUCTURE VALIDATION
// =============================================================================

console.log("\nValidating mobile-developer skill...\n");

// Check SKILL.md exists
const skillMdPath = join(SKILL_DIR, "SKILL.md");
check(
  "SKILL.md exists",
  existsSync(skillMdPath),
  "SKILL.md file must exist in skill directory",
);

// Check scripts directory
const scriptsDir = join(SKILL_DIR, "scripts");
check(
  "scripts/ directory exists",
  existsSync(scriptsDir),
  "scripts/ directory must exist",
);

// Check assets directory
const assetsDir = join(SKILL_DIR, "assets");
check(
  "assets/ directory exists",
  existsSync(assetsDir),
  "assets/ directory must exist",
);

// Check tests directory
const testsDir = join(SKILL_DIR, "tests");
check(
  "tests/ directory exists",
  existsSync(testsDir),
  "tests/ directory must exist",
);

// =============================================================================
// SKILL.MD VALIDATION
// =============================================================================

if (existsSync(skillMdPath)) {
  const skillMd = readFileSync(skillMdPath, "utf-8");

  // Check frontmatter exists
  const hasFrontmatter =
    skillMd.startsWith("---") && skillMd.indexOf("---", 3) > 3;
  check(
    "SKILL.md has YAML frontmatter",
    hasFrontmatter,
    "SKILL.md must start with --- frontmatter block",
  );

  if (hasFrontmatter) {
    const frontmatterEnd = skillMd.indexOf("---", 3);
    const frontmatter = skillMd.slice(3, frontmatterEnd);

    // Check required frontmatter fields
    check(
      'Frontmatter has "name" field',
      frontmatter.includes("name:"),
      "Frontmatter must include name field",
    );

    check(
      'Frontmatter has "description" field',
      frontmatter.includes("description:"),
      "Frontmatter must include description field",
    );

    // Check name value
    const nameMatch = frontmatter.match(/name:\s*(.+)/);
    if (nameMatch) {
      check(
        'name is "mobile-developer"',
        nameMatch[1].trim() === "mobile-developer",
        `name should be "mobile-developer", got "${nameMatch[1].trim()}"`,
      );
    }
  }

  // Check required sections
  check(
    'Has "When to Use" section',
    skillMd.includes("## When to Use") || skillMd.includes("## When to use"),
    'SKILL.md must have a "When to Use" section',
  );

  check(
    'Has "Repository Map" section',
    skillMd.includes("## Repository Map") || skillMd.includes("## Repo"),
    "SKILL.md should have a repository map section",
  );

  check(
    'Has "Standard Workflows" section',
    skillMd.includes("## Standard Workflows") || skillMd.includes("Workflow"),
    "SKILL.md should have workflows section",
  );

  check(
    'Has "Debug Playbook" section',
    skillMd.includes("## Debug") || skillMd.includes("Troubleshoot"),
    "SKILL.md should have debug/troubleshooting section",
  );

  check(
    'Has "Safety" or "Guardrails" section',
    skillMd.includes("## Safety") || skillMd.includes("Guardrail"),
    "SKILL.md should have safety guardrails section",
  );

  // Check minimum length
  check(
    "SKILL.md is substantial (>2000 chars)",
    skillMd.length > 2000,
    `SKILL.md should be comprehensive (${skillMd.length} chars)`,
  );
}

// =============================================================================
// SCRIPTS VALIDATION
// =============================================================================

if (existsSync(scriptsDir)) {
  const scripts = readdirSync(scriptsDir);

  check(
    "Has doctor.sh script",
    scripts.includes("doctor.sh"),
    "Should have doctor.sh diagnostic script",
  );

  check(
    "Has clean.sh script",
    scripts.includes("clean.sh"),
    "Should have clean.sh cache cleaning script",
  );

  check(
    "Has verify-reanimated.sh script",
    scripts.includes("verify-reanimated.sh"),
    "Should have verify-reanimated.sh script",
  );

  // Check scripts are executable (on Unix)
  if (process.platform !== "win32") {
    const { statSync } = await import("fs");
    for (const script of scripts.filter((s) => s.endsWith(".sh"))) {
      const scriptPath = join(scriptsDir, script);
      const stats = statSync(scriptPath);
      const isExecutable = (stats.mode & 0o111) !== 0;
      check(
        `${script} is executable`,
        isExecutable,
        `${script} should be executable (chmod +x)`,
      );
    }
  }
}

// =============================================================================
// ASSETS VALIDATION
// =============================================================================

if (existsSync(assetsDir)) {
  const assets = readdirSync(assetsDir);

  check(
    "Has token naming conventions doc",
    assets.some((a) => a.includes("token") || a.includes("naming")),
    "Should have token naming conventions documentation",
  );

  check(
    "Has at least 2 asset files",
    assets.length >= 2,
    `Should have multiple assets (found ${assets.length})`,
  );
}

// =============================================================================
// PRINT RESULTS
// =============================================================================

printResults();

// Exit with error code if any failures
const hasFailures = results.some((r) => !r.passed);
process.exit(hasFailures ? 1 : 0);
