/**
 * Text Reporter
 * Formats lint results for console output
 */

import type { LintViolation, LintSummary, Severity } from "../types/linter";

/**
 * ANSI color codes
 */
const colors = {
  reset: "\x1b[0m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  gray: "\x1b[90m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
};

/**
 * Get color for severity
 */
function getSeverityColor(severity: Severity): string {
  switch (severity) {
    case "error":
      return colors.red;
    case "warning":
      return colors.yellow;
    case "info":
      return colors.blue;
    default:
      return colors.reset;
  }
}

/**
 * Get symbol for severity
 */
function getSeveritySymbol(severity: Severity): string {
  switch (severity) {
    case "error":
      return "x";
    case "warning":
      return "!";
    case "info":
      return "i";
    default:
      return "-";
  }
}

/**
 * Format a single violation
 */
export function formatViolation(violation: LintViolation): string {
  const color = getSeverityColor(violation.severity);
  const symbol = getSeveritySymbol(violation.severity);

  let output = `${color}${symbol}${colors.reset} `;
  output += `${colors.gray}${violation.file}:${violation.line}${colors.reset} `;
  output += violation.message;
  output += ` ${colors.dim}(${violation.rule})${colors.reset}`;

  if (violation.source) {
    output += `\n    ${colors.gray}${violation.source}${colors.reset}`;
  }

  if (violation.fix) {
    output += `\n    ${colors.blue}Fix: ${violation.fix}${colors.reset}`;
  }

  return output;
}

/**
 * Format violations grouped by file
 */
export function formatViolationsByFile(violations: LintViolation[]): string {
  const byFile = new Map<string, LintViolation[]>();

  for (const violation of violations) {
    const existing = byFile.get(violation.file) || [];
    existing.push(violation);
    byFile.set(violation.file, existing);
  }

  const lines: string[] = [];

  for (const [file, fileViolations] of byFile) {
    lines.push(`\n${colors.bold}${file}${colors.reset}`);

    // Sort by line number
    fileViolations.sort((a, b) => a.line - b.line);

    for (const violation of fileViolations) {
      const color = getSeverityColor(violation.severity);
      const symbol = getSeveritySymbol(violation.severity);

      let line = `  ${color}${symbol}${colors.reset} `;
      line += `${colors.gray}${violation.line}${colors.reset}  `;
      line += violation.message;
      line += ` ${colors.dim}${violation.rule}${colors.reset}`;

      lines.push(line);

      if (violation.fix) {
        lines.push(`      ${colors.blue}> ${violation.fix}${colors.reset}`);
      }
    }
  }

  return lines.join("\n");
}

/**
 * Format lint summary
 */
export function formatSummary(summary: LintSummary): string {
  const lines: string[] = [];

  lines.push("\n" + "=".repeat(60));

  if (summary.passed) {
    lines.push(
      `${colors.bold}Design System Lint: ${colors.reset}${colors.blue}PASSED${colors.reset}`,
    );
  } else {
    lines.push(
      `${colors.bold}Design System Lint: ${colors.reset}${colors.red}FAILED${colors.reset}`,
    );
  }

  lines.push("");
  lines.push(`Files checked:   ${summary.totalFiles}`);
  lines.push(`Files with issues: ${summary.filesWithViolations}`);
  lines.push("");

  if (summary.errors > 0) {
    lines.push(`${colors.red}Errors:${colors.reset}   ${summary.errors}`);
  }
  if (summary.warnings > 0) {
    lines.push(`${colors.yellow}Warnings:${colors.reset} ${summary.warnings}`);
  }
  if (summary.infos > 0) {
    lines.push(`${colors.blue}Info:${colors.reset}     ${summary.infos}`);
  }

  lines.push("=".repeat(60));

  return lines.join("\n");
}

/**
 * Format complete report
 */
export function formatReport(summary: LintSummary): string {
  if (summary.violations.length === 0) {
    return formatSummary(summary);
  }

  return formatViolationsByFile(summary.violations) + formatSummary(summary);
}

/**
 * Format as JSON
 */
export function formatAsJson(summary: LintSummary): string {
  return JSON.stringify(summary, null, 2);
}
