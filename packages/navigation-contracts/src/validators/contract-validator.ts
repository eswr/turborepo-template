/**
 * Contract Validator
 * Validates navigation contracts and screen params
 */

import type {
  ScreenContract,
  NavigationConfig,
  ValidationResult,
  ValidationError,
  ValidationWarning,
  ParamDefinition,
} from "../types/contracts";

/**
 * Validate a screen contract
 */
export function validateScreen(screen: ScreenContract): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];

  // Check for required fields
  if (!screen.name || screen.name.trim() === "") {
    errors.push({
      type: "missing_screen",
      message: "Screen name is required",
    });
  }

  if (!screen.displayName) {
    warnings.push({
      type: "missing_description",
      message: `Screen "${screen.name}" is missing displayName`,
      screen: screen.name,
    });
  }

  if (!screen.description) {
    warnings.push({
      type: "missing_description",
      message: `Screen "${screen.name}" is missing description`,
      screen: screen.name,
    });
  }

  if (!screen.testIdPrefix) {
    warnings.push({
      type: "missing_test_id",
      message: `Screen "${screen.name}" is missing testIdPrefix`,
      screen: screen.name,
    });
  }

  if (!screen.analyticsName) {
    warnings.push({
      type: "missing_analytics",
      message: `Screen "${screen.name}" is missing analyticsName`,
      screen: screen.name,
    });
  }

  // Validate params
  for (const param of screen.params) {
    const paramResult = validateParam(param, screen.name);
    errors.push(...paramResult.errors);
    warnings.push(...paramResult.warnings);
  }

  // Validate deep link pattern
  if (screen.deepLink) {
    const deepLinkResult = validateDeepLink(
      screen.deepLink,
      screen.params,
      screen.name,
    );
    errors.push(...deepLinkResult.errors);
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Validate a parameter definition
 */
export function validateParam(
  param: ParamDefinition,
  screenName: string,
): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];

  // Check param name
  if (!param.name || param.name.trim() === "") {
    errors.push({
      type: "missing_param",
      message: `Invalid param name in screen "${screenName}"`,
      screen: screenName,
    });
  }

  // Check param type
  const validTypes = [
    "string",
    "number",
    "boolean",
    "object",
    "array",
    "undefined",
  ];
  if (!validTypes.includes(param.type)) {
    errors.push({
      type: "invalid_type",
      message: `Invalid param type "${param.type}" for param "${param.name}" in screen "${screenName}"`,
      screen: screenName,
      param: param.name,
    });
  }

  // Check default value matches type
  if (param.defaultValue !== undefined) {
    const actualType = Array.isArray(param.defaultValue)
      ? "array"
      : typeof param.defaultValue;
    if (actualType !== param.type && param.type !== "undefined") {
      errors.push({
        type: "invalid_type",
        message: `Default value type mismatch for param "${param.name}" in screen "${screenName}"`,
        screen: screenName,
        param: param.name,
      });
    }
  }

  // Warn about missing description
  if (!param.description) {
    warnings.push({
      type: "missing_description",
      message: `Param "${param.name}" in screen "${screenName}" is missing description`,
      screen: screenName,
    });
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Validate a deep link pattern
 */
export function validateDeepLink(
  deepLink: string,
  params: ParamDefinition[],
  screenName: string,
): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];

  // Extract params from deep link pattern
  const deepLinkParams = deepLink.match(/:(\w+)\??/g) || [];
  const deepLinkParamNames = deepLinkParams.map((p) => p.replace(/[:?]/g, ""));

  // Check that all deep link params are defined
  for (const paramName of deepLinkParamNames) {
    const paramDef = params.find((p) => p.name === paramName);
    if (!paramDef) {
      errors.push({
        type: "invalid_deep_link",
        message: `Deep link param ":${paramName}" is not defined in screen params for "${screenName}"`,
        screen: screenName,
        param: paramName,
      });
    }
  }

  // Check for required params not in deep link
  const requiredParams = params.filter((p) => p.required);
  for (const param of requiredParams) {
    if (!deepLinkParamNames.includes(param.name)) {
      warnings.push({
        type: "missing_description",
        message: `Required param "${param.name}" is not in deep link for "${screenName}"`,
        screen: screenName,
      });
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Validate complete navigation configuration
 */
export function validateNavigationConfig(
  config: NavigationConfig,
): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];
  const seenScreens = new Set<string>();

  // Validate all stacks and screens
  for (const stack of config.stacks) {
    for (const screen of stack.screens) {
      // Check for duplicate screens
      if (seenScreens.has(screen.name)) {
        // This is actually okay for shared screens in multiple stacks
      } else {
        seenScreens.add(screen.name);
      }

      // Validate individual screen
      const screenResult = validateScreen(screen);
      errors.push(...screenResult.errors);
      warnings.push(...screenResult.warnings);
    }

    // Validate initial route exists
    if (stack.initialRouteName) {
      const initialScreen = stack.screens.find(
        (s) => s.name === stack.initialRouteName,
      );
      if (!initialScreen) {
        errors.push({
          type: "missing_screen",
          message: `Initial route "${stack.initialRouteName}" not found in stack "${stack.name}"`,
        });
      }
    }
  }

  // Validate tabs reference existing screens
  if (config.tabs) {
    for (const tabNav of config.tabs) {
      for (const tab of tabNav.tabs) {
        const screenExists = config.stacks.some(
          (stack) =>
            stack.name === tab.screen ||
            stack.screens.some((s) => s.name === tab.screen),
        );

        if (!screenExists) {
          errors.push({
            type: "missing_screen",
            message: `Tab "${tab.name}" references non-existent screen/stack "${tab.screen}"`,
          });
        }
      }
    }
  }

  // Validate auth configuration
  if (config.auth) {
    const loginScreen = Array.from(seenScreens).includes(
      config.auth.loginScreen,
    );
    if (!loginScreen) {
      errors.push({
        type: "missing_screen",
        message: `Auth login screen "${config.auth.loginScreen}" not found`,
      });
    }

    for (const publicScreen of config.auth.publicScreens) {
      if (!seenScreens.has(publicScreen)) {
        warnings.push({
          type: "missing_description",
          message: `Public screen "${publicScreen}" not found in configuration`,
        });
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Validate navigation params at runtime
 */
export function validateParams(
  screen: ScreenContract,
  params: Record<string, unknown>,
): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];

  // Check required params
  for (const paramDef of screen.params) {
    if (paramDef.required && !(paramDef.name in params)) {
      errors.push({
        type: "missing_param",
        message: `Required param "${paramDef.name}" is missing for screen "${screen.name}"`,
        screen: screen.name,
        param: paramDef.name,
      });
      continue;
    }

    // Check type
    if (paramDef.name in params) {
      const value = params[paramDef.name];
      const actualType = Array.isArray(value) ? "array" : typeof value;

      if (actualType !== paramDef.type && value !== undefined) {
        errors.push({
          type: "invalid_type",
          message: `Param "${paramDef.name}" should be ${paramDef.type} but got ${actualType}`,
          screen: screen.name,
          param: paramDef.name,
        });
      }

      // Run custom validation
      if (paramDef.validate && !paramDef.validate(value)) {
        errors.push({
          type: "invalid_type",
          message: `Param "${paramDef.name}" failed custom validation`,
          screen: screen.name,
          param: paramDef.name,
        });
      }
    }
  }

  // Check for unexpected params
  const definedParamNames = screen.params.map((p) => p.name);
  for (const paramName of Object.keys(params)) {
    if (!definedParamNames.includes(paramName)) {
      warnings.push({
        type: "unused_param",
        message: `Unexpected param "${paramName}" passed to screen "${screen.name}"`,
        screen: screen.name,
      });
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}
