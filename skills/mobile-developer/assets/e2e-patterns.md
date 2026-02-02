# E2E Testing Patterns for Jukebox Mobile

This document defines patterns for writing Detox E2E tests in the Jukebox mobile app.

## Test ID Conventions

### Naming Pattern

```
{screen}-{component}-{action/state}
```

**Examples:**

```typescript
// Screens
testID = "home-screen";
testID = "track-detail-screen";

// Interactive elements
testID = "home-play-button";
testID = "track-detail-like-button";
testID = "search-input";

// Lists and items
testID = "home-track-list";
testID = "home-track-item-{trackId}";

// State indicators
testID = "track-detail-playing-indicator";
testID = "home-loading-spinner";
```

### Centralized Test IDs

All test IDs should be defined in `apps/mobile/src/e2eIds.ts`:

```typescript
// e2eIds.ts
export const e2eIds = {
  // Auth
  auth: {
    screen: 'auth-screen',
    emailInput: 'auth-email-input',
    passwordInput: 'auth-password-input',
    loginButton: 'auth-login-button',
    registerButton: 'auth-register-button',
  },

  // Home
  home: {
    screen: 'home-screen',
    trackList: 'home-track-list',
    trackItem: (id: string) => `home-track-item-${id}`,
    refreshControl: 'home-refresh-control',
  },

  // Track Detail
  trackDetail: {
    screen: 'track-detail-screen',
    vinyl: 'track-detail-vinyl',
    playButton: 'track-detail-play-button',
    pauseButton: 'track-detail-pause-button',
    likeButton: 'track-detail-like-button',
    progressBar: 'track-detail-progress-bar',
  },

  // Navigation
  nav: {
    homeTab: 'nav-home-tab',
    discoverTab: 'nav-discover-tab',
    searchTab: 'nav-search-tab',
    libraryTab: 'nav-library-tab',
    profileTab: 'nav-profile-tab',
  },
};

// Usage in component:
import { e2eIds } from '../e2eIds';

<Button testID={e2eIds.trackDetail.playButton} />
```

## Test Structure

### File Organization

```
apps/mobile/e2e/
├── auth.e2e.ts           # Authentication flows
├── home.e2e.ts           # Home screen tests
├── track.e2e.ts          # Track detail/playback
├── search.e2e.ts         # Search functionality
├── navigation.e2e.ts     # Tab navigation
├── offline.e2e.ts        # Offline behavior
└── helpers/
    ├── auth.ts           # Auth helper functions
    ├── navigation.ts     # Navigation helpers
    └── wait.ts           # Wait utilities
```

### Test File Template

```typescript
import { device, element, by, expect, waitFor } from "detox";
import { e2eIds } from "../src/e2eIds";
import { login } from "./helpers/auth";

describe("Feature Name", () => {
  // Reset state before all tests in this file
  beforeAll(async () => {
    await device.launchApp({ newInstance: true });
  });

  // Reset to clean state before each test
  beforeEach(async () => {
    await device.reloadReactNative();
    await login(); // If auth required
  });

  describe("Scenario Group", () => {
    it("should do something when condition", async () => {
      // Arrange - navigate to correct screen
      await element(by.id(e2eIds.nav.homeTab)).tap();

      // Act - perform the action
      await element(by.id(e2eIds.home.trackItem("123"))).tap();

      // Assert - verify the result
      await expect(element(by.id(e2eIds.trackDetail.screen))).toBeVisible();
    });
  });
});
```

## Common Patterns

### Waiting for Elements

```typescript
// Wait for element to appear
await waitFor(element(by.id("loading-indicator")))
  .not.toBeVisible()
  .withTimeout(5000);

// Wait for element to have text
await waitFor(element(by.id("track-title")))
  .toHaveText("Expected Title")
  .withTimeout(3000);

// Wait for element to be tappable
await waitFor(element(by.id("play-button")))
  .toBeVisible()
  .withTimeout(2000);
await element(by.id("play-button")).tap();
```

### Scrolling

```typescript
// Scroll to element in list
await waitFor(element(by.id("track-item-123")))
  .toBeVisible()
  .whileElement(by.id("track-list"))
  .scroll(200, "down");

// Scroll to bottom
await element(by.id("track-list")).scrollTo("bottom");

// Pull to refresh
await element(by.id("track-list")).swipe("down", "slow", 0.5);
```

### Text Input

```typescript
// Type text
await element(by.id("search-input")).typeText("search query");

// Clear and type
await element(by.id("search-input")).clearText();
await element(by.id("search-input")).typeText("new query");

// Replace text
await element(by.id("search-input")).replaceText("replaced text");

// Dismiss keyboard
await element(by.id("search-input")).tapReturnKey();
// or
await device.pressBack(); // Android
```

### Assertions

```typescript
// Visibility
await expect(element(by.id("element"))).toBeVisible();
await expect(element(by.id("element"))).not.toBeVisible();

// Text content
await expect(element(by.id("title"))).toHaveText("Expected");
await expect(element(by.id("title"))).toHaveText(/regex/);

// Accessibility state
await expect(element(by.id("button"))).toHaveAccessibilityState({
  disabled: true,
});
await expect(element(by.id("checkbox"))).toHaveAccessibilityState({
  checked: true,
});

// Existence (different from visibility)
await expect(element(by.id("element"))).toExist();
await expect(element(by.id("element"))).not.toExist();
```

### Navigation Helpers

```typescript
// helpers/navigation.ts

export async function navigateToTab(
  tab: "home" | "discover" | "search" | "library" | "profile",
) {
  const tabIds = {
    home: e2eIds.nav.homeTab,
    discover: e2eIds.nav.discoverTab,
    search: e2eIds.nav.searchTab,
    library: e2eIds.nav.libraryTab,
    profile: e2eIds.nav.profileTab,
  };

  await element(by.id(tabIds[tab])).tap();
  await waitFor(element(by.id(`${tab}-screen`)))
    .toBeVisible()
    .withTimeout(3000);
}

export async function goBack() {
  if (device.getPlatform() === "ios") {
    await element(by.traits(["button"]))
      .atIndex(0)
      .tap();
  } else {
    await device.pressBack();
  }
}
```

### Authentication Helpers

```typescript
// helpers/auth.ts

export async function login(
  email = "test@example.com",
  password = "password123",
) {
  await element(by.id(e2eIds.auth.emailInput)).typeText(email);
  await element(by.id(e2eIds.auth.passwordInput)).typeText(password);
  await element(by.id(e2eIds.auth.loginButton)).tap();

  // Wait for home screen
  await waitFor(element(by.id(e2eIds.home.screen)))
    .toBeVisible()
    .withTimeout(10000);
}

export async function logout() {
  await navigateToTab("profile");
  await element(by.id("profile-logout-button")).tap();
  await element(by.text("Confirm")).tap();

  await waitFor(element(by.id(e2eIds.auth.screen)))
    .toBeVisible()
    .withTimeout(5000);
}
```

## Testing Animations

Detox can't directly verify animation values, but can test state changes:

```typescript
describe("Vinyl Player", () => {
  it("should show vinyl spinning when playing", async () => {
    // Navigate to track
    await element(by.id("track-item-123")).tap();

    // Verify initial state
    await expect(element(by.id("track-detail-vinyl"))).toBeVisible();

    // Start playback
    await element(by.id("track-detail-play-button")).tap();

    // Verify play state indicator (not the animation itself)
    await expect(element(by.id("track-detail-pause-button"))).toBeVisible();
    await expect(
      element(by.id("track-detail-playing-indicator")),
    ).toBeVisible();
  });
});
```

## Platform-Specific Tests

```typescript
describe("Platform-specific", () => {
  it("should show iOS-specific share sheet", async () => {
    if (device.getPlatform() !== "ios") {
      return; // Skip on Android
    }

    await element(by.id("share-button")).tap();
    await expect(element(by.type("UIActivityViewController"))).toBeVisible();
  });

  it("should handle Android back button", async () => {
    if (device.getPlatform() !== "android") {
      return; // Skip on iOS
    }

    await element(by.id("track-item-123")).tap();
    await device.pressBack();
    await expect(element(by.id("home-screen"))).toBeVisible();
  });
});
```

## Performance Testing

```typescript
describe("Performance", () => {
  it("should load track list within 3 seconds", async () => {
    const start = Date.now();

    await element(by.id(e2eIds.nav.homeTab)).tap();
    await waitFor(element(by.id(e2eIds.home.trackList)))
      .toBeVisible()
      .withTimeout(3000);

    const duration = Date.now() - start;
    console.log(`Track list loaded in ${duration}ms`);

    // Fail if too slow
    expect(duration).toBeLessThan(3000);
  });
});
```

## Debugging Tips

### Taking Screenshots

```typescript
it("should capture screenshot on failure", async () => {
  try {
    await element(by.id("nonexistent")).tap();
  } catch (error) {
    await device.takeScreenshot("failure-screenshot");
    throw error;
  }
});
```

### Verbose Logging

```typescript
// In detox.config.js
{
  behavior: {
    launchApp: 'manual',
  },
  artifacts: {
    rootDir: '.artifacts',
    plugins: {
      log: 'all',
      screenshot: 'failing',
      video: 'failing',
    },
  },
}
```

### Element Debugging

```typescript
// Print element tree
await device.enableSynchronization();

// Find by text (useful for debugging)
await element(by.text("Some Text")).tap();

// Find by label
await element(by.label("Accessibility Label")).tap();

// Find by type (iOS)
await element(by.type("UIButton")).atIndex(0).tap();

// Find by traits (iOS)
await element(by.traits(["button"]))
  .atIndex(0)
  .tap();
```
