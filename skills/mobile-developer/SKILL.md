---
name: mobile-developer
version: 1.0.0
description: Build, run, debug, and ship the Jukebox React Native app (Expo 54 + Gluestack UI + Reanimated 3) in this Turborepo monorepo.
triggers:
  - apps/mobile
  - react native
  - expo
  - metro
  - ios build
  - android build
  - gluestack
  - reanimated
  - gesture handler
  - mobile animation
  - vinyl player
  - neon effect
---

# Mobile Developer Skill

Expert-level guidance for building, running, debugging, and shipping the Jukebox React Native mobile application.

## When to Use This Skill

Activate this skill when the task involves:

- **App Development**: Any work in `apps/mobile/` directory
- **UI Components**: Gluestack UI, design tokens, theming, typography
- **Animations**: Reanimated 3, gesture-handler, vinyl player, neon effects, micro-interactions
- **Build Issues**: Metro bundler, iOS/Xcode, Android/Gradle errors
- **Navigation**: React Navigation 7, deep linking, screen contracts
- **Testing**: Detox E2E, Jest unit tests, component testing
- **CI/CD**: EAS builds, app signing, release preparation
- **Performance**: Re-render optimization, animation performance, bundle size

## Repository Map

```
turborepo-template/
├── apps/
│   └── mobile/                    # React Native Expo app
│       ├── src/
│       │   ├── nav/               # Navigation (AppNav.tsx)
│       │   ├── screens/           # Screen components
│       │   ├── e2eIds.ts          # E2E test identifiers
│       │   └── App.tsx            # App root
│       ├── e2e/                   # Detox E2E tests
│       ├── app.json               # Expo config
│       ├── babel.config.js        # Babel (Reanimated plugin)
│       ├── metro.config.js        # Metro bundler config
│       ├── detox.config.js        # Detox configuration
│       └── package.json
├── packages/
│   ├── ui/                        # @jukebox/ui - Design system
│   │   └── src/
│   │       ├── tokens/            # colors, typography, spacing
│   │       └── components/        # Typography, etc.
│   ├── figma-token-extractor/     # Extract tokens from Figma
│   ├── gluestack-theme-builder/   # Generate Gluestack themes
│   ├── reanimated-motion/         # Animation recipes
│   ├── navigation-contracts/      # Screen contracts & deep links
│   └── design-system-linter/      # Token usage linting
└── skills/
    └── mobile-developer/          # This skill
```

## Technology Stack

| Category        | Technology       | Version  |
| --------------- | ---------------- | -------- |
| Framework       | Expo             | ~54.0.33 |
| React Native    | React Native     | 0.81.5   |
| React           | React            | 19.1.0   |
| Navigation      | React Navigation | 7.x      |
| UI Library      | Gluestack UI     | latest   |
| Animations      | Reanimated       | 3.x      |
| Gestures        | Gesture Handler  | 2.x      |
| State/Effects   | Effect-TS        | 3.5.0    |
| Backend         | Supabase         | 2.45.4   |
| E2E Testing     | Detox            | 20.47.0  |
| Package Manager | Bun              | 1.3.8    |
| Monorepo        | Turborepo        | 2.3.0    |

## Operating Principles

### 1. Minimal Diffs

- Make surgical changes; avoid refactoring unrelated code
- Preserve existing patterns unless explicitly improving them
- One concern per commit

### 2. Performance First

- Avoid re-render storms: use `React.memo`, `useMemo`, `useCallback`
- Stable callback references for list items
- Virtualized lists for large datasets (`FlashList` preferred)

### 3. Animation Best Practices

- **ALWAYS** use Reanimated worklets for continuous animations
- Keep animation logic on UI thread (`'worklet'` directive)
- Use `useSharedValue` for animated values, not React state
- Prefer `withSpring` over `withTiming` for natural feel
- Use `@jukebox/reanimated-motion` presets for consistency

### 4. Design System Discipline

- **Tokens first, components second**
- Never hardcode colors: use `$colors.primary` or token references
- Use spacing scale values (4, 8, 12, 16, 20, 24, 32, 40, 48, 64)
- Run `@jukebox/design-system-linter` before committing UI changes

### 5. Type Safety

- All navigation params must be typed
- Use `@jukebox/navigation-contracts` for screen definitions
- Validate params at runtime in development

### 6. Testing

- Every interactive element needs a `testID` (use `e2eIds.ts`)
- E2E tests for critical user flows
- Minimum 44px touch targets (iOS accessibility)

---

## Standard Workflows

### A) Local Development Setup

```bash
# 1. Install dependencies (from repo root)
bun install

# 2. Start Supabase (if needed)
bun run supabase:start

# 3. Start Metro bundler
cd apps/mobile
bun run start

# 4. Run on iOS Simulator
bun run ios

# 5. Run on Android Emulator
bun run android
```

**Troubleshooting first run:**

```bash
# Clear all caches if things are broken
./skills/mobile-developer/scripts/clean.sh

# Verify Reanimated setup
./skills/mobile-developer/scripts/verify-reanimated.sh
```

### B) Design Token Workflow

**Extract tokens from Figma:**

```bash
# Using Figma MCP or exported JSON
cd packages/figma-token-extractor
bun run extract --input figma-export.json --node-id "11:1011" --output ../ui/src/tokens
```

**Generate Gluestack theme:**

```bash
cd packages/gluestack-theme-builder
bun run build-theme
```

**Lint token usage:**

```bash
cd packages/design-system-linter
bun run lint -i "apps/mobile/src/**/*.tsx"
```

### C) Component Implementation Pattern

1. **Check if primitive exists** in `@jukebox/ui` or Gluestack
2. **Use design tokens** for all styling values
3. **Add E2E test ID** for interactive elements
4. **Handle all states**: default, pressed, disabled, loading
5. **Add animation** using `@jukebox/reanimated-motion`

**Example component structure:**

```typescript
import { usePressAnimation } from '@jukebox/reanimated-motion';
import { Typography } from '@jukebox/ui';

export function MyButton({ onPress, disabled, testID }) {
  const { animatedStyle, handlePressIn, handlePressOut } = usePressAnimation();

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        testID={testID}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.pressed,
          disabled && styles.disabled,
        ]}
      >
        <Typography variant="button">Press Me</Typography>
      </Pressable>
    </Animated.View>
  );
}
```

### D) Animation Implementation Pattern

**For Jukebox-specific animations, use the presets:**

```typescript
import {
  useVinylRotation,
  useNeonPulse,
  usePressAnimation,
  jukeboxSprings,
  jukeboxEasings,
} from "@jukebox/reanimated-motion";

// Vinyl record rotation
const { animatedStyle } = useVinylRotation(isPlaying, { rpm: 33.33 });

// Neon glow effect
const { glowStyle } = useNeonPulse({ color: "#00FFFF", speed: "medium" });

// Button press feedback
const { animatedStyle, handlePressIn, handlePressOut } = usePressAnimation();
```

### E) Navigation Implementation Pattern

**Define screen contract:**

```typescript
import { defineScreen, params } from "@jukebox/navigation-contracts";

export const TrackDetailScreen = defineScreen({
  name: "TrackDetail",
  displayName: "Track",
  params: [params.id("trackId"), params.optional("autoPlay", "boolean")],
  deepLink: "/track/:trackId",
  requiresAuth: true,
  testIdPrefix: "track-detail",
});
```

**Use in navigation:**

```typescript
// Type-safe navigation
navigation.navigate("TrackDetail", { trackId: "123", autoPlay: true });

// Build deep link
import { buildDeepLink } from "@jukebox/navigation-contracts";
const link = buildDeepLink(TrackDetailScreen, { trackId: "123" });
```

### F) E2E Testing Pattern

```typescript
// e2e/track.e2e.ts
import { device, element, by, expect } from "detox";

describe("Track Screen", () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  it("should play track when play button pressed", async () => {
    await element(by.id("track-detail-play-button")).tap();
    await expect(element(by.id("track-detail-vinyl"))).toBeVisible();
    // Vinyl should be rotating (check animation state if needed)
  });
});
```

---

## Debug Playbook

### Metro Bundler Errors

**"Unable to resolve module"**

```bash
# 1. Clear Metro cache
bun run start --reset-cache

# 2. Clear watchman
watchman watch-del-all

# 3. Reinstall node_modules
rm -rf node_modules && bun install

# 4. For monorepo resolution issues, check metro.config.js
```

**"SHA-1 for file mismatch"**

```bash
# Clear all caches
./skills/mobile-developer/scripts/clean.sh --all
```

### iOS Build Errors

**"No bundle URL present"**

```bash
# 1. Ensure Metro is running
bun run start

# 2. Check localhost:8081 is accessible from simulator

# 3. Reset simulator
xcrun simctl shutdown all
xcrun simctl erase all
```

**CocoaPods issues**

```bash
cd apps/mobile/ios
pod deintegrate
pod install --repo-update
```

**Xcode signing issues**

1. Open `apps/mobile/ios/*.xcworkspace` in Xcode
2. Select target → Signing & Capabilities
3. Set Team and Bundle Identifier
4. For development, enable "Automatically manage signing"

### Android Build Errors

**Gradle sync failed**

```bash
cd apps/mobile/android
./gradlew clean
./gradlew --stop
rm -rf ~/.gradle/caches

# Then rebuild
bun run android
```

**"SDK location not found"**

```bash
# Create local.properties in android/
echo "sdk.dir=$HOME/Library/Android/sdk" > apps/mobile/android/local.properties
```

**Java version mismatch**

```bash
# Check Java version (need 17 for modern RN)
java -version

# Set JAVA_HOME if needed
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
```

### Reanimated/Gesture Handler Issues

**"Reanimated 2 failed to create a worklet"**

```bash
# 1. Verify babel.config.js has the plugin
# plugins: ['react-native-reanimated/plugin']

# 2. Clear Metro cache
bun run start --reset-cache

# 3. Rebuild native code
cd apps/mobile/ios && pod install
bun run ios
```

**Gesture handler not responding**

```bash
# 1. Verify GestureHandlerRootView wraps app
# 2. Check gesture-handler is linked
cd apps/mobile/ios && pod install
```

### "Works on Simulator but Not Device"

1. **Check network**: Device must reach Metro bundler

   ```bash
   # Use tunnel or local network IP
   bun run start --tunnel
   ```

2. **Check release build**: Development vs production config
3. **Check permissions**: Camera, location, etc.
4. **Check native modules**: Some only work on device (haptics, sensors)

---

## Performance Optimization Checklist

### Re-render Prevention

- [ ] List items wrapped in `React.memo`
- [ ] Callbacks passed to lists are stable (`useCallback`)
- [ ] Expensive computations memoized (`useMemo`)
- [ ] Context split for frequently-changing vs stable values

### Animation Performance

- [ ] Animations run on UI thread (check with `'worklet'` directive)
- [ ] No JS thread dependency in animation callbacks
- [ ] Using `useSharedValue` not `useState` for animated values
- [ ] Gesture handlers using native driver

### Bundle Size

- [ ] Tree-shaking enabled (check metro.config.js)
- [ ] No unused imports
- [ ] Large libraries imported selectively
- [ ] Assets optimized (images, fonts)

---

## Safety & Guardrails

### Before Running Scripts

- Always explain what a script will do before executing
- Ask for confirmation before deleting caches/build folders
- Never run `rm -rf` on directories without explicit confirmation

### Before Committing

- Run `bun run typecheck` to verify types
- Run `bun run lint` for code quality
- Run design system linter for UI changes
- Ensure all E2E test IDs are present

### Before Releasing

- Test on both iOS and Android devices
- Verify deep links work correctly
- Check performance on lower-end devices
- Review bundle size impact

---

## Quick Reference

### Common Commands

```bash
# Development
bun run start          # Start Metro
bun run ios            # Run iOS
bun run android        # Run Android

# Testing
bun run test           # Unit tests
bun run e2e:ios        # E2E iOS
bun run e2e:android    # E2E Android

# Quality
bun run typecheck      # TypeScript check
bun run lint           # ESLint
bun run fmt            # Prettier format

# Monorepo
turbo run build        # Build all packages
turbo run typecheck    # Typecheck all
```

### Key Files

| Purpose           | File                                 |
| ----------------- | ------------------------------------ |
| App entry         | `apps/mobile/src/App.tsx`            |
| Navigation        | `apps/mobile/src/nav/AppNav.tsx`     |
| E2E IDs           | `apps/mobile/src/e2eIds.ts`          |
| Metro config      | `apps/mobile/metro.config.js`        |
| Babel config      | `apps/mobile/babel.config.js`        |
| Design tokens     | `packages/ui/src/tokens/`            |
| Animation presets | `packages/reanimated-motion/src/`    |
| Screen contracts  | `packages/navigation-contracts/src/` |

### Package Dependencies

```
apps/mobile
├── @jukebox/ui                 # Design system components
├── @jukebox/reanimated-motion  # Animation recipes
├── @jukebox/navigation-contracts # Screen contracts
├── @acme/shared                # Shared schemas
└── @acme/supabase-types        # DB types
```
