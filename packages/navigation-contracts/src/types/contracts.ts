/**
 * Navigation Contract Types
 * Type definitions for screen contracts and navigation
 */

/**
 * Parameter types for screen params
 */
export type ParamType =
  | "string"
  | "number"
  | "boolean"
  | "object"
  | "array"
  | "undefined";

/**
 * Definition of a screen parameter
 */
export interface ParamDefinition {
  /** Parameter name */
  name: string;
  /** Parameter type */
  type: ParamType;
  /** Whether the parameter is required */
  required: boolean;
  /** Default value if not provided */
  defaultValue?: unknown;
  /** Description of the parameter */
  description?: string;
  /** Validation function */
  validate?: (value: unknown) => boolean;
}

/**
 * Screen contract definition
 */
export interface ScreenContract {
  /** Screen name (route name) */
  name: string;
  /** Human-readable display name */
  displayName: string;
  /** Screen description */
  description?: string;
  /** Parameters this screen expects */
  params: ParamDefinition[];
  /** What this screen returns when navigating back */
  returns?: {
    type: ParamType;
    description?: string;
  };
  /** Deep link path pattern */
  deepLink?: string;
  /** Whether this screen requires authentication */
  requiresAuth?: boolean;
  /** Analytics screen name */
  analyticsName?: string;
  /** E2E test ID prefix */
  testIdPrefix?: string;
}

/**
 * Navigation stack definition
 */
export interface StackContract {
  /** Stack name */
  name: string;
  /** Stack description */
  description?: string;
  /** Screens in this stack */
  screens: ScreenContract[];
  /** Initial route name */
  initialRouteName?: string;
  /** Parent stack (for nested navigation) */
  parentStack?: string;
}

/**
 * Tab navigator definition
 */
export interface TabContract {
  /** Tab navigator name */
  name: string;
  /** Tabs in this navigator */
  tabs: {
    name: string;
    screen: string;
    icon?: string;
    label?: string;
    badge?: boolean;
  }[];
  /** Initial tab */
  initialTab?: string;
}

/**
 * Deep link configuration
 */
export interface DeepLinkConfig {
  /** URL scheme (e.g., 'jukebox://') */
  scheme: string;
  /** Web URL prefix for universal links */
  webPrefix?: string;
  /** Route mappings */
  routes: {
    path: string;
    screen: string;
    params?: Record<string, string>;
  }[];
}

/**
 * Complete navigation configuration
 */
export interface NavigationConfig {
  /** All stack definitions */
  stacks: StackContract[];
  /** Tab navigator definitions */
  tabs?: TabContract[];
  /** Deep link configuration */
  deepLinks?: DeepLinkConfig;
  /** Authentication state requirements */
  auth?: {
    /** Screen to show when not authenticated */
    loginScreen: string;
    /** Screens that don't require auth */
    publicScreens: string[];
  };
}

/**
 * Navigation validation result
 */
export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
}

export interface ValidationError {
  type:
    | "missing_param"
    | "invalid_type"
    | "missing_screen"
    | "circular_reference"
    | "invalid_deep_link";
  message: string;
  screen?: string;
  param?: string;
}

export interface ValidationWarning {
  type:
    | "unused_param"
    | "missing_description"
    | "missing_test_id"
    | "missing_analytics";
  message: string;
  screen?: string;
}
