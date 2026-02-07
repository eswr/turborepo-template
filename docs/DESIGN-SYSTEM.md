# Jukebox Design System

A comprehensive design system infrastructure for building the Jukebox React Native mobile application with consistent styling, type-safe navigation, and performant animations.

## Overview

The Jukebox Design System consists of 5 specialized packages that work together to ensure design consistency from Figma to production:

```
                   Figma Design
                        |
                        v
          +---------------------------+
          | figma-token-extractor     |  Extract design tokens
          +---------------------------+
                        |
                        v
          +---------------------------+
          | gluestack-theme-builder   |  Generate theme config
          +---------------------------+
                        |
                        v
+----------------------+|+------------------------+
| @jukebox/ui          ||| reanimated-motion      |
| Design tokens &      ||| Animation recipes      |
| components           |||                        |
+----------------------+|+------------------------+
                        |
                        v
          +---------------------------+
          | navigation-contracts      |  Type-safe screens
          +---------------------------+
                        |
                        v
          +---------------------------+
          | design-system-linter      |  Enforce consistency
          +---------------------------+
```

## Design-System Showcases

We maintain Figma-aligned showcase screens under `@jukebox/ui` to validate typography, colors, and UI elements. These screens are composed from reusable, Gluestack-based building blocks to keep layout logic consistent and easy to extend.

**Locations**

- Showcases: `packages/ui/src/design-system/showcases`
- Building blocks: `packages/ui/src/design-system/components`

**Principles**

- Showcases are presentation-only and must match Figma spacing/typography.
- Building blocks wrap Gluestack primitives (`Stack`, `HStack`, `VStack`, `Text`) and encapsulate repeated layout patterns.
- Reuse building blocks across showcases to avoid duplicated styling.

## Quick Start

```bash
# Install dependencies
bun install

# Extract tokens from Figma
cd packages/figma-token-extractor
bun run extract --input figma.json --node-id "11:1011"

# Build Gluestack theme
cd packages/gluestack-theme-builder
bun run build-theme

# Lint your components
cd packages/design-system-linter
bun run lint -i "apps/mobile/src/**/*.tsx"
```

## Packages

### 1. @jukebox/figma-token-extractor

Extracts design tokens from Figma JSON exports with node-aware targeting.

**Installation:**

```bash
cd packages/figma-token-extractor
bun install
```

**CLI Usage:**

```bash
bun run extract --input figma-export.json --node-id "11:1011" --output ./tokens
```

**Programmatic Usage:**

```typescript
import {
  extractTokens,
  generateTokenFiles,
} from "@jukebox/figma-token-extractor";

// Extract from Figma JSON
const result = extractTokens(figmaJson, { nodeId: "11:1011" });

// Generate TypeScript files
const files = generateTokenFiles(result);
```

**Extracted Token Types:**

- Colors & Gradients
- Typography (font families, sizes, weights, line heights)
- Spacing & Radii
- Shadows
- Component Inventory

---

### 2. @jukebox/gluestack-theme-builder

Transforms extracted tokens into Gluestack UI theme configuration.

**Installation:**

```bash
cd packages/gluestack-theme-builder
bun install
```

**CLI Usage:**

```bash
bun run build-theme --input ./tokens --output ./theme
```

**Programmatic Usage:**

```typescript
import {
  buildTheme,
  generateGluestackConfig,
} from "@jukebox/gluestack-theme-builder";
import { extractTokens } from "@jukebox/figma-token-extractor";

// Extract tokens from Figma
const tokens = extractTokens(figmaJson);

// Build Gluestack theme
const theme = buildTheme(tokens, { includeComponents: true });

// Generate config file
const configCode = generateGluestackConfig(theme);
```

**Features:**

- Token-to-theme mapping
- Component variant generation
- State handling (pressed, disabled, focused)
- Dark mode support via `generateDarkModeTheme()`

---

### 3. @jukebox/reanimated-motion

Performance-optimized animation recipes for React Native Reanimated.

**Installation:**

```bash
cd packages/reanimated-motion
bun install
```

**Peer Dependencies:**

```json
{
  "react-native-reanimated": ">=3.0.0",
  "react-native-gesture-handler": ">=2.0.0"
}
```

**Usage:**

```typescript
import {
  Vinyl,
  useVinylRotation,
  useNeonPulse,
  usePressAnimation,
  jukeboxSprings,
  jukeboxEasings,
} from '@jukebox/reanimated-motion';

// Animated vinyl record component
<Vinyl
  source={albumArt}
  isPlaying={isPlaying}
  scratchEnabled
  onScratch={handleScratch}
/>

// Vinyl rotation hook
const { animatedStyle } = useVinylRotation(isPlaying, { rpm: 33.33 });

// Neon pulse effect
const { glowStyle } = useNeonPulse({ color: '#00FFFF', speed: 'medium' });

// Press animation for buttons
const { animatedStyle, handlePressIn, handlePressOut } = usePressAnimation();
```

**Animation Categories:**
| Category | Animations |
|----------|------------|
| Vinyl | Rotation, Scratch, Wobble |
| Neon | Pulse, Flicker, Glow |
| Interactions | Press, Scale, Haptic feedback |
| Transitions | Entrance, Exit, Stagger |

**Spring Presets:**

```typescript
jukeboxSprings.bouncy; // High bounce, playful
jukeboxSprings.smooth; // Smooth transitions
jukeboxSprings.stiff; // Quick, responsive
jukeboxSprings.gentle; // Subtle animations
```

---

### 4. @jukebox/navigation-contracts

Type-safe navigation contracts for React Navigation.

**Installation:**

```bash
cd packages/navigation-contracts
bun install
```

**Peer Dependencies:**

```json
{
  "@react-navigation/native": ">=7.0.0",
  "@react-navigation/native-stack": ">=7.0.0",
  "@react-navigation/bottom-tabs": ">=7.0.0"
}
```

**Define Screen Contracts:**

```typescript
import { defineScreen, params } from "@jukebox/navigation-contracts";

const TrackDetailScreen = defineScreen({
  name: "TrackDetail",
  displayName: "Track",
  params: [params.id("trackId"), params.optional("autoPlay", "boolean")],
  deepLink: "/track/:trackId",
  requiresAuth: true,
});
```

**Validate Params:**

```typescript
import { validateParams } from "@jukebox/navigation-contracts";

const result = validateParams(TrackDetailScreen, { trackId: "123" });
if (!result.valid) {
  console.error(result.errors);
}
```

**Build Deep Links:**

```typescript
import { buildDeepLink, parseDeepLink } from "@jukebox/navigation-contracts";

// Build
const link = buildDeepLink(TrackDetailScreen, { trackId: "123" });
// => '/track/123'

// Parse
const params = parseDeepLink("/track/456");
// => { screen: 'TrackDetail', params: { trackId: '456' } }
```

**Pre-defined Jukebox Screens:**

```typescript
import {
  LoginScreen,
  HomeScreen,
  TrackDetailScreen,
  AlbumDetailScreen,
  PlaylistDetailScreen,
  // ... and more
} from "@jukebox/navigation-contracts";
```

---

### 5. @jukebox/design-system-linter

Human-in-the-loop linter for design system consistency.

**Installation:**

```bash
cd packages/design-system-linter
bun install
```

**CLI Usage:**

```bash
# Lint specific files
bun run lint -i "apps/mobile/src/**/*.tsx"

# With custom rules
bun run lint -i "src/**/*.tsx" --rules no-hardcoded-colors,spacing-scale
```

**Programmatic Usage:**

```typescript
import { lint, defaultConfig } from "@jukebox/design-system-linter";

const results = await lint({
  ...defaultConfig,
  include: ["src/**/*.tsx"],
});

console.log(results.passed ? "All good!" : `Found ${results.errors} errors`);
```

**Available Rules:**
| Rule | Description | Severity |
|------|-------------|----------|
| `no-hardcoded-colors` | Detects hex/rgb colors not using tokens | error |
| `spacing-scale` | Enforces spacing scale values | warning |
| `typography-scale` | Validates font sizes against scale | warning |
| `component-state-coverage` | Checks for missing states (disabled, loading) | info |
| `token-usage` | Validates token reference patterns | error |

**Configuration:**

```typescript
import { createConfig } from "@jukebox/design-system-linter";

const config = createConfig({
  rules: {
    "no-hardcoded-colors": "error",
    "spacing-scale": "warning",
    "typography-scale": "off",
  },
  include: ["src/**/*.tsx"],
  exclude: ["**/*.test.tsx"],
});
```

---

## Design Tokens

The design system includes pre-defined tokens in `packages/ui/src/tokens/`:

### Colors

```typescript
import { colors, getColor } from "@jukebox/ui";

// Primary brand
colors.primary[500]; // #FF2567 (Orange/Pink)

// Secondary palette
colors.secondary.green[500]; // #25FF99 (JB-Green)
colors.secondary.cyan[500]; // #25DBFF (JB-Cyan)
colors.secondary.yellow[500]; // #FEC21D (JB-Yellow)

// Semantic
colors.semantic.success; // #25FF99
colors.semantic.error; // #EE646B

// Backgrounds (dark theme)
colors.background.primary; // #000000
colors.background.secondary; // #111111
colors.background.card; // #1C1C1E
```

### Typography

```typescript
import { typography } from "@jukebox/ui";

// Font sizes (in pixels)
typography.fontSize.sm; // 14
typography.fontSize.md; // 16
typography.fontSize.lg; // 18
typography.fontSize.xl; // 20

// Pre-defined text styles
typography.textStyles.h1; // 48px, Bold, tight leading
typography.textStyles.body; // 16px, Regular, normal leading
typography.textStyles.button; // 16px, SemiBold, wide tracking
typography.textStyles.caption; // 12px, Regular
```

### Spacing

```typescript
import { spacing } from "@jukebox/ui";

// Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64
spacing.xs; // 4
spacing.sm; // 8
spacing.md; // 16
spacing.lg; // 24
spacing.xl; // 32
```

---

## Workflow Examples

### Complete Token Pipeline

```bash
# 1. Export from Figma (via MCP or manual export)
# 2. Extract tokens
cd packages/figma-token-extractor
bun run extract --input figma.json --node-id "11:1011" --output ../ui/src/tokens

# 3. Generate Gluestack theme
cd ../gluestack-theme-builder
bun run build-theme

# 4. Validate usage
cd ../design-system-linter
bun run lint -i "apps/mobile/src/**/*.tsx"
```

### Creating a New Component

```typescript
// apps/mobile/src/components/PlayButton.tsx
import React from 'react';
import { Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import { usePressAnimation, useNeonPulse } from '@jukebox/reanimated-motion';
import { Typography } from '@jukebox/ui';
import { colors, spacing } from '@jukebox/ui/tokens';

interface PlayButtonProps {
  onPress: () => void;
  isPlaying: boolean;
  testID?: string;
}

export function PlayButton({ onPress, isPlaying, testID }: PlayButtonProps) {
  const { animatedStyle, handlePressIn, handlePressOut } = usePressAnimation();
  const { glowStyle } = useNeonPulse({
    color: colors.primary[500],
    speed: 'medium',
    active: isPlaying,
  });

  return (
    <Animated.View style={[animatedStyle, isPlaying && glowStyle]}>
      <Pressable
        testID={testID}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={{
          backgroundColor: colors.primary[500],
          padding: spacing.md,
          borderRadius: 999,
        }}
      >
        <Typography variant="button" color={colors.text.primary}>
          {isPlaying ? 'Pause' : 'Play'}
        </Typography>
      </Pressable>
    </Animated.View>
  );
}
```

### Adding a New Screen

```typescript
// 1. Define contract in navigation-contracts
import { defineScreen, params } from "@jukebox/navigation-contracts";

export const NewFeatureScreen = defineScreen({
  name: "NewFeature",
  displayName: "New Feature",
  params: [params.id("itemId")],
  deepLink: "/feature/:itemId",
  requiresAuth: true,
});

// 2. Create screen component
// apps/mobile/src/screens/NewFeatureScreen.tsx

// 3. Add to navigation
// apps/mobile/src/nav/AppNav.tsx
```

---

## Best Practices

### Do's

- Use tokens for all colors, spacing, and typography
- Use `@jukebox/reanimated-motion` presets for animations
- Define screen contracts before implementing screens
- Add testIDs to all interactive elements
- Run the linter before committing UI changes

### Don'ts

- Don't hardcode hex colors (`#FF0000` -> `colors.semantic.error`)
- Don't use arbitrary spacing values (`15` -> `spacing.md`)
- Don't create custom animations without using worklets
- Don't skip param validation for navigation

---

## Resources

- [Mobile Developer Skill](../skills/mobile-developer/SKILL.md) - Comprehensive development guide
- [Component Template](../skills/mobile-developer/assets/component-template.tsx) - Starting point for new components
- [Token Naming Conventions](../skills/mobile-developer/assets/token-naming-conventions.md)
- [Animation Notes](../skills/mobile-developer/assets/vinyl-player-animation-notes.md)
- [E2E Testing Patterns](../skills/mobile-developer/assets/e2e-patterns.md)

---

## Package Versions

| Package                          | Version |
| -------------------------------- | ------- |
| @jukebox/figma-token-extractor   | 0.0.1   |
| @jukebox/gluestack-theme-builder | 0.0.1   |
| @jukebox/reanimated-motion       | 0.0.1   |
| @jukebox/navigation-contracts    | 0.0.1   |
| @jukebox/design-system-linter    | 0.0.1   |
| @jukebox/ui                      | 0.0.0   |
