/**
 * Navigation Contracts
 *
 * Type-safe navigation contracts for React Navigation.
 * Defines screen routes, params, deep links, and enforces contracts.
 *
 * @example
 * ```typescript
 * import {
 *   defineScreen,
 *   params,
 *   validateParams,
 *   buildDeepLink,
 * } from '@jukebox/navigation-contracts';
 *
 * // Define a screen contract
 * const TrackDetailScreen = defineScreen({
 *   name: 'TrackDetail',
 *   displayName: 'Track',
 *   params: [
 *     params.id('trackId'),
 *     params.optional('autoPlay', 'boolean'),
 *   ],
 *   deepLink: '/track/:trackId',
 *   requiresAuth: true,
 * });
 *
 * // Validate params at runtime
 * const result = validateParams(TrackDetailScreen, { trackId: '123' });
 *
 * // Build a deep link
 * const link = buildDeepLink(TrackDetailScreen, { trackId: '123' });
 * // => '/track/123'
 * ```
 */

// Types
export * from "./types";

// Contract definitions
export * from "./contracts";

// Validators
export * from "./validators";

// Deep links
export * from "./deep-links";

// Re-export main functions for convenience
export {
  defineScreen,
  defineStack,
  defineTabs,
  defineParam,
  params,
  createParamListType,
  getAllScreenNames,
  getScreenByName,
} from "./contracts/defineContract";

export {
  validateScreen,
  validateParams,
  validateNavigationConfig,
} from "./validators/contract-validator";

export {
  buildDeepLink,
  parseDeepLink,
  generateLinkingConfig,
} from "./deep-links/link-builder";

// Pre-defined Jukebox screens
export {
  // Screens
  LoginScreen,
  RegisterScreen,
  HomeScreen,
  DiscoverScreen,
  SearchScreen,
  LibraryScreen,
  ProfileScreen,
  TrackDetailScreen,
  AlbumDetailScreen,
  ArtistDetailScreen,
  PlaylistDetailScreen,
  CreatePostScreen,
  SettingsScreen,
  // Stacks
  AuthStack,
  HomeStack,
  DiscoverStack,
  SearchStack,
  LibraryStack,
  ProfileStack,
  // Tabs
  MainTabs,
  // Collections
  allScreens,
  allStacks,
} from "./contracts/jukebox-screens";
