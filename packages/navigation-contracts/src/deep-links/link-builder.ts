/**
 * Deep Link Builder
 * Utilities for building and parsing deep links
 */

import type {
  ScreenContract,
  DeepLinkConfig,
  NavigationConfig,
} from "../types/contracts";

/**
 * Build a deep link URL from a screen and params
 */
export function buildDeepLink(
  screen: ScreenContract,
  params: Record<string, unknown> = {},
  config?: { scheme?: string; webPrefix?: string },
): string {
  if (!screen.deepLink) {
    throw new Error(
      `Screen "${screen.name}" does not have a deep link defined`,
    );
  }

  let path = screen.deepLink;

  // Replace path params
  const pathParams = path.match(/:(\w+)\??/g) || [];
  for (const pathParam of pathParams) {
    const paramName = pathParam.replace(/[:?]/g, "");
    const value = params[paramName];
    const isOptional = pathParam.endsWith("?");

    if (value !== undefined && value !== null) {
      path = path.replace(pathParam, String(value));
    } else if (!isOptional) {
      throw new Error(`Required param "${paramName}" is missing for deep link`);
    } else {
      // Remove optional param from path
      path = path.replace(pathParam, "");
    }
  }

  // Clean up double slashes and trailing slashes
  path = path.replace(/\/+/g, "/").replace(/\/$/, "");

  // Add remaining params as query string
  const remainingParams: string[] = [];
  const pathParamNames = pathParams.map((p) => p.replace(/[:?]/g, ""));

  for (const [key, value] of Object.entries(params)) {
    if (
      !pathParamNames.includes(key) &&
      value !== undefined &&
      value !== null
    ) {
      remainingParams.push(
        `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`,
      );
    }
  }

  if (remainingParams.length > 0) {
    path += `?${remainingParams.join("&")}`;
  }

  // Add scheme if provided
  if (config?.scheme) {
    return `${config.scheme}${path.startsWith("/") ? path : "/" + path}`;
  }

  return path;
}

/**
 * Parse a deep link URL to screen and params
 */
export function parseDeepLink(
  url: string,
  screens: ScreenContract[],
): { screen: ScreenContract; params: Record<string, string> } | null {
  // Parse URL
  let path = url;
  let queryString = "";

  // Remove scheme if present
  const schemeMatch = url.match(/^(\w+):\/\/(.+)$/);
  if (schemeMatch) {
    path = "/" + schemeMatch[2];
  }

  // Split path and query string
  const queryIndex = path.indexOf("?");
  if (queryIndex !== -1) {
    queryString = path.slice(queryIndex + 1);
    path = path.slice(0, queryIndex);
  }

  // Try to match each screen's deep link pattern
  for (const screen of screens) {
    if (!screen.deepLink) continue;

    const match = matchDeepLinkPattern(screen.deepLink, path);
    if (match) {
      // Parse query params
      const params = { ...match };
      if (queryString) {
        const queryParams = new URLSearchParams(queryString);
        for (const [key, value] of queryParams.entries()) {
          params[key] = value;
        }
      }

      return { screen, params };
    }
  }

  return null;
}

/**
 * Match a deep link pattern against a path
 */
function matchDeepLinkPattern(
  pattern: string,
  path: string,
): Record<string, string> | null {
  // Convert pattern to regex
  const regexPattern = pattern
    .replace(/:[^/?]+\?/g, "([^/]*)?") // Optional params
    .replace(/:[^/?]+/g, "([^/]+)"); // Required params

  const regex = new RegExp(`^${regexPattern}$`);
  const match = path.match(regex);

  if (!match) return null;

  // Extract param values
  const params: Record<string, string> = {};
  const paramNames = pattern.match(/:[^/?]+/g) || [];

  paramNames.forEach((param, index) => {
    const name = param.replace(/[:?]/g, "");
    const value = match[index + 1];
    if (value) {
      params[name] = value;
    }
  });

  return params;
}

/**
 * Generate React Navigation linking config from contracts
 */
export function generateLinkingConfig(config: NavigationConfig): {
  prefixes: string[];
  config: {
    screens: Record<
      string,
      | string
      | { path: string; parse?: Record<string, (value: string) => unknown> }
    >;
  };
} {
  const screens: Record<string, string | { path: string }> = {};

  // Collect all screens with deep links
  for (const stack of config.stacks) {
    for (const screen of stack.screens) {
      if (screen.deepLink) {
        // Convert our pattern to React Navigation format
        const path = screen.deepLink
          .replace(/:(\w+)\?/g, ":$1?") // Keep optional syntax
          .replace(/^\//, ""); // Remove leading slash

        screens[screen.name] = path;
      }
    }
  }

  const prefixes: string[] = [];

  if (config.deepLinks?.scheme) {
    prefixes.push(`${config.deepLinks.scheme}://`);
  }

  if (config.deepLinks?.webPrefix) {
    prefixes.push(config.deepLinks.webPrefix);
  }

  return {
    prefixes,
    config: { screens },
  };
}

/**
 * Get all deep link paths from configuration
 */
export function getAllDeepLinkPaths(config: NavigationConfig): string[] {
  const paths: string[] = [];

  for (const stack of config.stacks) {
    for (const screen of stack.screens) {
      if (screen.deepLink) {
        paths.push(screen.deepLink);
      }
    }
  }

  return paths;
}
