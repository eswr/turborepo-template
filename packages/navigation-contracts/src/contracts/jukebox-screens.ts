/**
 * Jukebox Screen Contracts
 * Pre-defined contracts for Jukebox app screens
 */

import {
  defineScreen,
  defineStack,
  defineTabs,
  params,
} from "./defineContract";
import type {
  ScreenContract,
  StackContract,
  TabContract,
} from "../types/contracts";

// =============================================================================
// AUTH SCREENS
// =============================================================================

export const LoginScreen = defineScreen({
  name: "Login",
  displayName: "Sign In",
  description: "User authentication screen",
  params: [
    params.optional("returnTo", "string"),
    params.optional("email", "string"),
  ],
  deepLink: "/login",
  requiresAuth: false,
  testIdPrefix: "login",
});

export const RegisterScreen = defineScreen({
  name: "Register",
  displayName: "Create Account",
  description: "New user registration",
  params: [
    params.optional("inviteCode", "string"),
    params.optional("email", "string"),
  ],
  deepLink: "/register",
  requiresAuth: false,
  testIdPrefix: "register",
});

export const ForgotPasswordScreen = defineScreen({
  name: "ForgotPassword",
  displayName: "Reset Password",
  description: "Password reset flow",
  params: [params.optional("email", "string")],
  deepLink: "/forgot-password",
  requiresAuth: false,
  testIdPrefix: "forgot-password",
});

// =============================================================================
// MAIN TAB SCREENS
// =============================================================================

export const HomeScreen = defineScreen({
  name: "Home",
  displayName: "Home",
  description: "Main home feed with recommended content",
  params: [params.optional("refresh", "boolean")],
  deepLink: "/",
  requiresAuth: true,
  testIdPrefix: "home",
});

export const DiscoverScreen = defineScreen({
  name: "Discover",
  displayName: "Discover",
  description: "Browse and discover new music",
  params: [
    params.optional("genre", "string"),
    params.optional("mood", "string"),
  ],
  deepLink: "/discover",
  requiresAuth: true,
  testIdPrefix: "discover",
});

export const SearchScreen = defineScreen({
  name: "Search",
  displayName: "Search",
  description: "Search for tracks, artists, and albums",
  params: [
    params.optional("query", "string"),
    params.optional("type", "string"),
  ],
  deepLink: "/search",
  requiresAuth: true,
  testIdPrefix: "search",
});

export const LibraryScreen = defineScreen({
  name: "Library",
  displayName: "Library",
  description: "User's saved music library",
  params: [params.optional("tab", "string")],
  deepLink: "/library",
  requiresAuth: true,
  testIdPrefix: "library",
});

export const ProfileScreen = defineScreen({
  name: "Profile",
  displayName: "Profile",
  description: "User profile and settings",
  params: [params.optional("userId", "string")],
  deepLink: "/profile/:userId?",
  requiresAuth: true,
  testIdPrefix: "profile",
});

// =============================================================================
// DETAIL SCREENS
// =============================================================================

export const TrackDetailScreen = defineScreen({
  name: "TrackDetail",
  displayName: "Track",
  description: "Track detail and playback",
  params: [params.id("trackId"), params.optional("autoPlay", "boolean")],
  deepLink: "/track/:trackId",
  requiresAuth: true,
  testIdPrefix: "track-detail",
});

export const AlbumDetailScreen = defineScreen({
  name: "AlbumDetail",
  displayName: "Album",
  description: "Album detail view",
  params: [params.id("albumId")],
  deepLink: "/album/:albumId",
  requiresAuth: true,
  testIdPrefix: "album-detail",
});

export const ArtistDetailScreen = defineScreen({
  name: "ArtistDetail",
  displayName: "Artist",
  description: "Artist profile and discography",
  params: [params.id("artistId")],
  deepLink: "/artist/:artistId",
  requiresAuth: true,
  testIdPrefix: "artist-detail",
});

export const PlaylistDetailScreen = defineScreen({
  name: "PlaylistDetail",
  displayName: "Playlist",
  description: "Playlist detail view",
  params: [params.id("playlistId"), params.optional("edit", "boolean")],
  deepLink: "/playlist/:playlistId",
  requiresAuth: true,
  testIdPrefix: "playlist-detail",
});

// =============================================================================
// POST/CREATE SCREENS
// =============================================================================

export const CreatePostScreen = defineScreen({
  name: "CreatePost",
  displayName: "New Post",
  description: "Create a new post with track",
  params: [
    params.optional("trackId", "string"),
    params.optional("draftId", "string"),
  ],
  returns: {
    type: "object",
    description: "Created post data",
  },
  requiresAuth: true,
  testIdPrefix: "create-post",
});

export const CreatePlaylistScreen = defineScreen({
  name: "CreatePlaylist",
  displayName: "New Playlist",
  description: "Create a new playlist",
  params: [params.optional("trackIds", "array")],
  returns: {
    type: "object",
    description: "Created playlist data",
  },
  requiresAuth: true,
  testIdPrefix: "create-playlist",
});

// =============================================================================
// SETTINGS SCREENS
// =============================================================================

export const SettingsScreen = defineScreen({
  name: "Settings",
  displayName: "Settings",
  description: "App settings and preferences",
  params: [],
  deepLink: "/settings",
  requiresAuth: true,
  testIdPrefix: "settings",
});

export const NotificationSettingsScreen = defineScreen({
  name: "NotificationSettings",
  displayName: "Notifications",
  description: "Notification preferences",
  params: [],
  deepLink: "/settings/notifications",
  requiresAuth: true,
  testIdPrefix: "notification-settings",
});

export const PrivacySettingsScreen = defineScreen({
  name: "PrivacySettings",
  displayName: "Privacy",
  description: "Privacy settings",
  params: [],
  deepLink: "/settings/privacy",
  requiresAuth: true,
  testIdPrefix: "privacy-settings",
});

// =============================================================================
// STACK DEFINITIONS
// =============================================================================

export const AuthStack = defineStack({
  name: "Auth",
  description: "Authentication flow",
  screens: [LoginScreen, RegisterScreen, ForgotPasswordScreen],
  initialRouteName: "Login",
});

export const HomeStack = defineStack({
  name: "HomeStack",
  description: "Home tab navigation",
  screens: [
    HomeScreen,
    TrackDetailScreen,
    AlbumDetailScreen,
    ArtistDetailScreen,
  ],
  initialRouteName: "Home",
});

export const DiscoverStack = defineStack({
  name: "DiscoverStack",
  description: "Discover tab navigation",
  screens: [
    DiscoverScreen,
    TrackDetailScreen,
    AlbumDetailScreen,
    ArtistDetailScreen,
  ],
  initialRouteName: "Discover",
});

export const SearchStack = defineStack({
  name: "SearchStack",
  description: "Search tab navigation",
  screens: [
    SearchScreen,
    TrackDetailScreen,
    AlbumDetailScreen,
    ArtistDetailScreen,
  ],
  initialRouteName: "Search",
});

export const LibraryStack = defineStack({
  name: "LibraryStack",
  description: "Library tab navigation",
  screens: [LibraryScreen, PlaylistDetailScreen, AlbumDetailScreen],
  initialRouteName: "Library",
});

export const ProfileStack = defineStack({
  name: "ProfileStack",
  description: "Profile tab navigation",
  screens: [
    ProfileScreen,
    SettingsScreen,
    NotificationSettingsScreen,
    PrivacySettingsScreen,
  ],
  initialRouteName: "Profile",
});

// =============================================================================
// TAB NAVIGATOR
// =============================================================================

export const MainTabs = defineTabs({
  name: "MainTabs",
  tabs: [
    { name: "Home", screen: "HomeStack", icon: "home", label: "Home" },
    {
      name: "Discover",
      screen: "DiscoverStack",
      icon: "compass",
      label: "Discover",
    },
    { name: "Search", screen: "SearchStack", icon: "search", label: "Search" },
    {
      name: "Library",
      screen: "LibraryStack",
      icon: "library",
      label: "Library",
    },
    { name: "Profile", screen: "ProfileStack", icon: "user", label: "Profile" },
  ],
  initialTab: "Home",
});

// =============================================================================
// EXPORTS
// =============================================================================

export const allScreens: ScreenContract[] = [
  // Auth
  LoginScreen,
  RegisterScreen,
  ForgotPasswordScreen,
  // Main
  HomeScreen,
  DiscoverScreen,
  SearchScreen,
  LibraryScreen,
  ProfileScreen,
  // Detail
  TrackDetailScreen,
  AlbumDetailScreen,
  ArtistDetailScreen,
  PlaylistDetailScreen,
  // Create
  CreatePostScreen,
  CreatePlaylistScreen,
  // Settings
  SettingsScreen,
  NotificationSettingsScreen,
  PrivacySettingsScreen,
];

export const allStacks: StackContract[] = [
  AuthStack,
  HomeStack,
  DiscoverStack,
  SearchStack,
  LibraryStack,
  ProfileStack,
];
