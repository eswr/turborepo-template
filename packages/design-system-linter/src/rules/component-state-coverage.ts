/**
 * Component State Coverage Rule
 * Ensures interactive components handle all required states
 */

import type {
  LintRule,
  LintViolation,
  LintConfig,
  Severity,
} from "../types/linter";

/**
 * Required states for interactive components
 */
const INTERACTIVE_STATES = ["hover", "active", "focus", "disabled"];

/**
 * Components that should have state coverage
 */
const INTERACTIVE_COMPONENTS = [
  "Button",
  "Pressable",
  "TouchableOpacity",
  "TouchableHighlight",
  "TouchableWithoutFeedback",
  "TextInput",
  "Input",
  "Switch",
  "Checkbox",
  "Radio",
  "Slider",
  "Link",
];

/**
 * Find line number for a match
 */
function findLineNumber(content: string, matchIndex: number): number {
  const lines = content.slice(0, matchIndex).split("\n");
  return lines.length;
}

/**
 * Extract component definition block
 */
function extractComponentBlock(content: string, startIndex: number): string {
  let depth = 0;
  let started = false;
  let endIndex = startIndex;

  for (let i = startIndex; i < content.length; i++) {
    if (content[i] === "{" || content[i] === "(") {
      depth++;
      started = true;
    } else if (content[i] === "}" || content[i] === ")") {
      depth--;
      if (started && depth === 0) {
        endIndex = i;
        break;
      }
    }
  }

  return content.slice(startIndex, endIndex + 1);
}

/**
 * Create the component-state-coverage rule
 */
export const componentStateCoverageRule: LintRule = {
  id: "component-state-coverage",
  name: "Component State Coverage",
  description:
    "Ensures interactive components handle all required states (hover, active, focus, disabled).",
  severity: "info",
  include: ["**/*.tsx", "**/*.jsx"],
  exclude: [
    "**/*.d.ts",
    "**/node_modules/**",
    "**/test/**",
    "**/*.test.*",
    "**/*.spec.*",
  ],

  check(content: string, file: string, config: LintConfig): LintViolation[] {
    const violations: LintViolation[] = [];
    const severity =
      (config.rules["component-state-coverage"] as Severity) || "info";

    // Find component definitions
    for (const component of INTERACTIVE_COMPONENTS) {
      // Look for styled component definitions
      const styledPattern = new RegExp(`styled\\(${component}\\)`, "g");
      let match: RegExpExecArray | null;

      while ((match = styledPattern.exec(content)) !== null) {
        const componentBlock = extractComponentBlock(content, match.index);
        const missingStates: string[] = [];

        // Check for state handlers
        for (const state of INTERACTIVE_STATES) {
          const statePatterns = [
            `:${state}`,
            `_${state}`,
            `on${state.charAt(0).toUpperCase() + state.slice(1)}`,
            `${state}Style`,
          ];

          const hasState = statePatterns.some((p) =>
            componentBlock.toLowerCase().includes(p.toLowerCase()),
          );

          if (!hasState && state !== "hover") {
            // hover is web-only
            missingStates.push(state);
          }
        }

        if (missingStates.length > 0) {
          violations.push({
            rule: "component-state-coverage",
            severity,
            message: `Styled ${component} is missing state handlers: ${missingStates.join(", ")}`,
            file,
            line: findLineNumber(content, match.index),
            source: `styled(${component})`,
            fix: `Add state handlers like :active, :focus, :disabled for better UX`,
          });
        }
      }

      // Look for JSX usage without handlers
      const jsxPattern = new RegExp(`<${component}[^>]*>`, "g");

      while ((match = jsxPattern.exec(content)) !== null) {
        const jsx = match[0];

        // Check if it's a custom styled version
        if (jsx.includes("Styled") || jsx.includes("Animated")) {
          continue;
        }

        // Check for disabled state handling
        if (!jsx.includes("disabled") && !jsx.includes("isDisabled")) {
          // Only warn for interactive components that commonly need disabled state
          if (["Button", "TextInput", "Input"].includes(component)) {
            violations.push({
              rule: "component-state-coverage",
              severity: "info",
              message: `${component} should handle disabled state`,
              file,
              line: findLineNumber(content, match.index),
              source: jsx.slice(0, 50) + (jsx.length > 50 ? "..." : ""),
              fix: `Add disabled prop handling for accessibility`,
            });
          }
        }
      }
    }

    return violations;
  },
};

export default componentStateCoverageRule;
