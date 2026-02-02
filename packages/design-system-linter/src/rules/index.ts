export * from "./no-hardcoded-colors";
export * from "./spacing-scale";
export * from "./typography-scale";
export * from "./component-state-coverage";
export * from "./token-usage";

import type { LintRule } from "../types/linter";
import { noHardcodedColorsRule } from "./no-hardcoded-colors";
import { spacingScaleRule } from "./spacing-scale";
import { typographyScaleRule } from "./typography-scale";
import { componentStateCoverageRule } from "./component-state-coverage";
import { tokenUsageRule } from "./token-usage";

/**
 * All available lint rules
 */
export const allRules: LintRule[] = [
  noHardcodedColorsRule,
  spacingScaleRule,
  typographyScaleRule,
  componentStateCoverageRule,
  tokenUsageRule,
];

/**
 * Get rule by ID
 */
export function getRuleById(id: string): LintRule | undefined {
  return allRules.find((rule) => rule.id === id);
}

/**
 * Default rule configuration
 */
export const defaultRuleConfig: Record<
  string,
  "error" | "warning" | "info" | "off"
> = {
  "no-hardcoded-colors": "error",
  "spacing-scale": "warning",
  "typography-scale": "warning",
  "component-state-coverage": "info",
  "token-usage": "warning",
};
