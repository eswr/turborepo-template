/**
 * Contract Definition Helpers
 * Utility functions for defining screen contracts
 */

import type {
  ScreenContract,
  ParamDefinition,
  StackContract,
  TabContract,
  DeepLinkConfig,
  NavigationConfig,
  ParamType,
} from "../types/contracts";

/**
 * Define a screen parameter
 */
export function defineParam<T extends ParamType>(
  name: string,
  type: T,
  options: {
    required?: boolean;
    defaultValue?: unknown;
    description?: string;
    validate?: (value: unknown) => boolean;
  } = {},
): ParamDefinition {
  return {
    name,
    type,
    required: options.required ?? false,
    defaultValue: options.defaultValue,
    description: options.description,
    validate: options.validate,
  };
}

/**
 * Shorthand param definitions
 */
export const params = {
  string: (
    name: string,
    options?: { required?: boolean; description?: string },
  ) => defineParam(name, "string", options),

  number: (
    name: string,
    options?: { required?: boolean; description?: string },
  ) => defineParam(name, "number", options),

  boolean: (
    name: string,
    options?: { required?: boolean; description?: string },
  ) => defineParam(name, "boolean", options),

  object: (
    name: string,
    options?: { required?: boolean; description?: string },
  ) => defineParam(name, "object", options),

  array: (
    name: string,
    options?: { required?: boolean; description?: string },
  ) => defineParam(name, "array", options),

  // Common patterns
  id: (name: string = "id") =>
    defineParam(name, "string", {
      required: true,
      description: "Unique identifier",
    }),

  optional: (name: string, type: ParamType) =>
    defineParam(name, type, { required: false }),

  required: (name: string, type: ParamType) =>
    defineParam(name, type, { required: true }),
};

/**
 * Define a screen contract
 */
export function defineScreen(contract: ScreenContract): ScreenContract {
  return {
    ...contract,
    testIdPrefix:
      contract.testIdPrefix ?? contract.name.toLowerCase().replace(/\s+/g, "-"),
    analyticsName: contract.analyticsName ?? contract.name,
  };
}

/**
 * Define a navigation stack
 */
export function defineStack(stack: StackContract): StackContract {
  return {
    ...stack,
    initialRouteName: stack.initialRouteName ?? stack.screens[0]?.name,
  };
}

/**
 * Define a tab navigator
 */
export function defineTabs(tabs: TabContract): TabContract {
  return {
    ...tabs,
    initialTab: tabs.initialTab ?? tabs.tabs[0]?.name,
  };
}

/**
 * Define deep link configuration
 */
export function defineDeepLinks(config: DeepLinkConfig): DeepLinkConfig {
  return config;
}

/**
 * Define complete navigation configuration
 */
export function defineNavigation(config: NavigationConfig): NavigationConfig {
  return config;
}

/**
 * Create a param list type from screen contract
 * Used for generating TypeScript types
 */
export function createParamListType(screens: ScreenContract[]): string {
  const lines: string[] = ["export type ParamList = {"];

  for (const screen of screens) {
    const paramsType =
      screen.params.length === 0
        ? "undefined"
        : `{ ${screen.params
            .map(
              (p) =>
                `${p.name}${p.required ? "" : "?"}: ${p.type === "object" ? "Record<string, unknown>" : p.type === "array" ? "unknown[]" : p.type}`,
            )
            .join("; ")} }`;

    lines.push(`  ${screen.name}: ${paramsType};`);
  }

  lines.push("};");

  return lines.join("\n");
}

/**
 * Get all screen names from a navigation config
 */
export function getAllScreenNames(config: NavigationConfig): string[] {
  const names: string[] = [];

  for (const stack of config.stacks) {
    for (const screen of stack.screens) {
      if (!names.includes(screen.name)) {
        names.push(screen.name);
      }
    }
  }

  return names;
}

/**
 * Get screen contract by name
 */
export function getScreenByName(
  config: NavigationConfig,
  name: string,
): ScreenContract | undefined {
  for (const stack of config.stacks) {
    const screen = stack.screens.find((s) => s.name === name);
    if (screen) return screen;
  }
  return undefined;
}
