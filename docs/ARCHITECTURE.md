# Jukebox Architecture

Technical architecture documentation for the Jukebox monorepo, covering the design system infrastructure, application structure, and data flow.

## Repository Structure

```
turborepo-template/
├── apps/
│   ├── mobile/                 # React Native Expo app
│   │   ├── src/
│   │   │   ├── nav/           # Navigation configuration
│   │   │   ├── screens/       # Screen components
│   │   │   ├── effect/        # Effect-TS runtime
│   │   │   └── App.tsx        # App entry point
│   │   ├── e2e/               # Detox E2E tests
│   │   └── ios/android/       # Native projects
│   │
│   └── harness/               # Effect-TS backend testing harness
│
├── packages/
│   ├── ui/                    # @jukebox/ui
│   │   └── src/
│   │       ├── tokens/        # Design tokens (colors, typography, spacing)
│   │       ├── components/    # UI components (Typography, etc.)
│   │       └── design-system/
│   │           ├── components/ # Building blocks for showcases
│   │           └── showcases/  # Figma-aligned showcase screens
│   │
│   ├── figma-token-extractor/ # @jukebox/figma-token-extractor
│   │   └── src/
│   │       ├── extractors/    # Color, typography, spacing extractors
│   │       ├── transformers/  # Token transformations
│   │       ├── generators/    # TypeScript file generators
│   │       └── cli.ts         # CLI entry point
│   │
│   ├── gluestack-theme-builder/ # @jukebox/gluestack-theme-builder
│   │   └── src/
│   │       ├── transformers/  # Token-to-theme transformers
│   │       ├── builders/      # Theme and component builders
│   │       └── generators/    # Config file generators
│   │
│   ├── reanimated-motion/     # @jukebox/reanimated-motion
│   │   └── src/
│   │       ├── animations/    # Animation presets (vinyl, neon, etc.)
│   │       ├── hooks/         # Animation hooks
│   │       └── components/    # Animated components (Vinyl)
│   │
│   ├── navigation-contracts/  # @jukebox/navigation-contracts
│   │   └── src/
│   │       ├── contracts/     # Screen definitions
│   │       ├── validators/    # Param validators
│   │       └── deep-links/    # Deep link builder/parser
│   │
│   ├── design-system-linter/  # @jukebox/design-system-linter
│   │   └── src/
│   │       ├── rules/         # Lint rules
│   │       └── reporters/     # Output formatters
│   │
│   ├── shared/                # @acme/shared - Shared utilities
│   ├── platform/              # @acme/platform - Platform abstractions
│   └── supabase-types/        # @acme/supabase-types - DB types
│
├── skills/
│   └── mobile-developer/      # AI agent skill for mobile development
│       ├── SKILL.md           # Skill documentation
│       ├── scripts/           # Helper scripts
│       ├── assets/            # Templates and conventions
│       └── tests/             # Skill validation
│
├── supabase/                  # Supabase configuration
└── turbo.json                 # Turborepo configuration
```

## Technology Stack

```
┌─────────────────────────────────────────────────────────────┐
│                      PRESENTATION LAYER                      │
├─────────────────────────────────────────────────────────────┤
│  React Native 0.81.5  │  Expo 54  │  React 19              │
│  Gluestack UI         │  Reanimated 3  │  Gesture Handler  │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                       DESIGN SYSTEM                          │
├─────────────────────────────────────────────────────────────┤
│  @jukebox/ui          │  Design tokens, Typography          │
│  @jukebox/reanimated-motion  │  Animation presets           │
│  @jukebox/navigation-contracts  │  Type-safe navigation     │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                       BUILD TOOLS                            │
├─────────────────────────────────────────────────────────────┤
│  figma-token-extractor  │  Figma -> Tokens                  │
│  gluestack-theme-builder  │  Tokens -> Theme                │
│  design-system-linter  │  Consistency enforcement           │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                       DATA LAYER                             │
├─────────────────────────────────────────────────────────────┤
│  Effect-TS 3.5        │  Supabase 2.45                      │
│  Async Storage        │  Real-time subscriptions            │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                       TOOLING                                │
├─────────────────────────────────────────────────────────────┤
│  Bun 1.3.8 (package manager)  │  Turborepo 2.3 (monorepo)  │
│  TypeScript 5.9       │  ESLint 9  │  Detox 20 (E2E)        │
└─────────────────────────────────────────────────────────────┘
```

## Design System Data Flow

### Token Extraction Pipeline

```
┌─────────────────┐     ┌──────────────────────┐     ┌─────────────────┐
│  Figma Design   │────>│  figma-token-        │────>│  Raw Tokens     │
│  (JSON/MCP)     │     │  extractor           │     │  (TypeScript)   │
└─────────────────┘     └──────────────────────┘     └─────────────────┘
                                  │
                                  │ Extractors:
                                  │ - color-extractor
                                  │ - typography-extractor
                                  │ - spacing-extractor
                                  │ - component-inventory
                                  v
┌──────────────────────────────────────────────────────────────────────┐
│                         TokenExtractionResult                         │
│  {                                                                    │
│    colors: ColorToken[],                                             │
│    gradients: GradientToken[],                                       │
│    typography: TypographyToken[],                                    │
│    spacing: SpacingToken[],                                          │
│    radii: RadiusToken[],                                             │
│    shadows: ShadowToken[],                                           │
│    componentInventory: ComponentInfo[],                              │
│    metadata: { extractedAt, sourceNodeId, totalTokens }              │
│  }                                                                    │
└──────────────────────────────────────────────────────────────────────┘
```

### Theme Generation Pipeline

```
┌─────────────────┐     ┌──────────────────────┐     ┌─────────────────┐
│  Raw Tokens     │────>│  gluestack-theme-    │────>│  Gluestack      │
│  (TypeScript)   │     │  builder             │     │  Theme Config   │
└─────────────────┘     └──────────────────────┘     └─────────────────┘
                                  │
                                  │ Builders:
                                  │ - buildTheme()
                                  │ - buildComponentThemes()
                                  │ - buildStateVariants()
                                  │ - generateDarkModeTheme()
                                  v
┌──────────────────────────────────────────────────────────────────────┐
│                         GluestackTheme                                │
│  {                                                                    │
│    tokens: { colors, space, fontSizes, lineHeights, ... },           │
│    components: {                                                      │
│      Button: { variants: { solid, outline }, states: {...} },        │
│      Text: { variants: { h1, body, caption } },                      │
│      ...                                                             │
│    }                                                                  │
│  }                                                                    │
└──────────────────────────────────────────────────────────────────────┘
```

### Design System Usage Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                        Component Development                         │
└─────────────────────────────────────────────────────────────────────┘
        │                         │                         │
        v                         v                         v
┌───────────────┐       ┌─────────────────┐       ┌─────────────────┐
│ @jukebox/ui   │       │ reanimated-     │       │ navigation-     │
│               │       │ motion          │       │ contracts       │
│ - Typography  │       │ - useVinyl      │       │ - defineScreen  │
│ - colors      │       │ - useNeonPulse  │       │ - validateParams│
│ - spacing     │       │ - usePressAnim  │       │ - buildDeepLink │
└───────────────┘       └─────────────────┘       └─────────────────┘
        │                         │                         │
        └─────────────────────────┼─────────────────────────┘
                                  │
                                  v
                    ┌─────────────────────────┐
                    │  design-system-linter   │
                    │                         │
                    │  Rules:                 │
                    │  - no-hardcoded-colors  │
                    │  - spacing-scale        │
                    │  - typography-scale     │
                    │  - token-usage          │
                    └─────────────────────────┘
```

## Navigation Architecture

### Screen Contract System

```
┌─────────────────────────────────────────────────────────────────────┐
│                        Screen Contract Definition                    │
└─────────────────────────────────────────────────────────────────────┘

defineScreen({
  name: 'TrackDetail',          // Unique screen identifier
  displayName: 'Track',         // Human-readable name
  params: [                     // Type-safe parameters
    params.id('trackId'),
    params.optional('autoPlay', 'boolean'),
  ],
  deepLink: '/track/:trackId',  // Deep link pattern
  requiresAuth: true,           // Auth requirement
  testIdPrefix: 'track-detail', // E2E test ID prefix
})

        │
        v

┌─────────────────────────────────────────────────────────────────────┐
│                         Param Validation                             │
└─────────────────────────────────────────────────────────────────────┘

validateParams(TrackDetailScreen, { trackId: '123' })
  │
  ├── Checks required params present
  ├── Validates param types
  ├── Returns { valid: boolean, errors: string[] }
  │
  v

┌─────────────────────────────────────────────────────────────────────┐
│                         Deep Link Builder                            │
└─────────────────────────────────────────────────────────────────────┘

buildDeepLink(TrackDetailScreen, { trackId: '123' })
  │
  └── Returns: '/track/123'

parseDeepLink('/track/123')
  │
  └── Returns: { screen: 'TrackDetail', params: { trackId: '123' } }
```

### Navigation Structure

```
┌─────────────────────────────────────────────────────────────────────┐
│                          NavigationContainer                         │
└─────────────────────────────────────────────────────────────────────┘
                                  │
        ┌─────────────────────────┼─────────────────────────┐
        │                         │                         │
        v                         v                         v
┌───────────────┐       ┌─────────────────┐       ┌───────────────┐
│   AuthStack   │       │    MainTabs     │       │  ModalStack   │
│               │       │                 │       │               │
│ - Login       │       │ ┌─────────────┐ │       │ - Settings    │
│ - Register    │       │ │  HomeStack  │ │       │ - CreatePost  │
│ - ForgotPwd   │       │ │  - Home     │ │       └───────────────┘
└───────────────┘       │ │  - Track    │ │
                        │ │  - Album    │ │
                        │ └─────────────┘ │
                        │ ┌─────────────┐ │
                        │ │SearchStack  │ │
                        │ │  - Search   │ │
                        │ │  - Results  │ │
                        │ └─────────────┘ │
                        │ ┌─────────────┐ │
                        │ │LibraryStack │ │
                        │ │  - Library  │ │
                        │ │  - Playlist │ │
                        │ └─────────────┘ │
                        └─────────────────┘
```

## Animation Architecture

### Reanimated Motion System

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Animation Categories                         │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│     Vinyl       │  │      Neon       │  │   Interactions  │
│                 │  │                 │  │                 │
│ useVinylRotation│  │ useNeonPulse    │  │ usePressAnim    │
│ useVinylScratch │  │ useNeonFlicker  │  │ useScaleAnim    │
│ useVinylWobble  │  │ useGlowEffect   │  │ useHapticAnim   │
└─────────────────┘  └─────────────────┘  └─────────────────┘
        │                    │                    │
        └────────────────────┼────────────────────┘
                             │
                             v
┌─────────────────────────────────────────────────────────────────────┐
│                        Shared Animation Config                       │
├─────────────────────────────────────────────────────────────────────┤
│  jukeboxSprings:                                                    │
│    bouncy:  { damping: 10, stiffness: 100 }                        │
│    smooth:  { damping: 15, stiffness: 150 }                        │
│    stiff:   { damping: 20, stiffness: 300 }                        │
│    gentle:  { damping: 20, stiffness: 80  }                        │
│                                                                      │
│  jukeboxEasings:                                                    │
│    easeInOut, easeIn, easeOut, bounce, elastic                     │
│                                                                      │
│  jukeboxDurations:                                                  │
│    fast: 150ms, normal: 300ms, slow: 500ms                         │
└─────────────────────────────────────────────────────────────────────┘
```

### Animation Execution Flow

```
┌───────────────┐     ┌───────────────┐     ┌───────────────┐
│   JS Thread   │────>│   UI Thread   │────>│   Native      │
│               │     │   (Worklet)   │     │   Driver      │
└───────────────┘     └───────────────┘     └───────────────┘
                             │
                             │  'worklet' directive ensures
                             │  animation runs on UI thread
                             │
                             v
┌─────────────────────────────────────────────────────────────────────┐
│                     useVinylRotation Example                         │
├─────────────────────────────────────────────────────────────────────┤
│  const rotation = useSharedValue(0);                                │
│                                                                      │
│  useEffect(() => {                                                  │
│    if (isPlaying) {                                                 │
│      rotation.value = withRepeat(                                   │
│        withTiming(360, {                                            │
│          duration: (60 / rpm) * 1000,  // 33.33 RPM                │
│          easing: Easing.linear,                                     │
│        }),                                                          │
│        -1,  // infinite                                             │
│        false // no reverse                                          │
│      );                                                             │
│    } else {                                                         │
│      cancelAnimation(rotation);                                     │
│    }                                                                 │
│  }, [isPlaying]);                                                   │
│                                                                      │
│  const animatedStyle = useAnimatedStyle(() => ({                    │
│    transform: [{ rotate: `${rotation.value}deg` }],                 │
│  }));                                                               │
└─────────────────────────────────────────────────────────────────────┘
```

## Linting Architecture

### Rule Execution Flow

```
┌─────────────────┐     ┌───────────────────┐     ┌─────────────────┐
│   Source Files  │────>│   Lint Engine     │────>│   Report        │
│   (*.tsx)       │     │                   │     │   (violations)  │
└─────────────────┘     └───────────────────┘     └─────────────────┘
                               │
        ┌──────────────────────┼──────────────────────┐
        │                      │                      │
        v                      v                      v
┌───────────────┐    ┌─────────────────┐    ┌───────────────┐
│ no-hardcoded- │    │ spacing-scale   │    │ typography-   │
│ colors        │    │                 │    │ scale         │
│               │    │ Detects:        │    │               │
│ Detects:      │    │ - margin: 15    │    │ Detects:      │
│ - #FF0000     │    │ - padding: 7    │    │ - fontSize:17 │
│ - rgb(...)    │    │ - gap: 13       │    │ - lineHeight  │
│ - rgba(...)   │    │                 │    │   not in scale│
└───────────────┘    └─────────────────┘    └───────────────┘
        │                      │                      │
        └──────────────────────┼──────────────────────┘
                               │
                               v
┌─────────────────────────────────────────────────────────────────────┐
│                           LintViolation                              │
│  {                                                                   │
│    rule: 'no-hardcoded-colors',                                     │
│    severity: 'error',                                                │
│    message: 'Hardcoded color "#FF0000" found. Use token instead.',  │
│    file: 'src/components/Button.tsx',                               │
│    line: 42,                                                         │
│    column: 15,                                                       │
│    suggestion: 'colors.semantic.error'                              │
│  }                                                                   │
└─────────────────────────────────────────────────────────────────────┘
```

## Package Dependencies

```
┌─────────────────────────────────────────────────────────────────────┐
│                         @acme/mobile                                 │
└─────────────────────────────────────────────────────────────────────┘
    │
    ├── @jukebox/ui ────────────────────────────┐
    │   └── Design tokens, Typography           │
    │                                           │
    ├── @jukebox/reanimated-motion ─────────────┤
    │   └── Animation hooks and components      │
    │   └── Peer: react-native-reanimated       │
    │   └── Peer: react-native-gesture-handler  │
    │                                           │
    ├── @jukebox/navigation-contracts ──────────┤
    │   └── Screen contracts, deep links        │
    │   └── Peer: @react-navigation/*           │
    │                                           │
    ├── @acme/shared ───────────────────────────┤
    │   └── Shared utilities                    │
    │                                           │
    └── @acme/supabase-types ───────────────────┘
        └── Database type definitions

┌─────────────────────────────────────────────────────────────────────┐
│                    Build-time Dependencies                           │
└─────────────────────────────────────────────────────────────────────┘
    │
    ├── @jukebox/figma-token-extractor
    │   └── Standalone (no workspace deps)
    │
    ├── @jukebox/gluestack-theme-builder
    │   └── Depends on: @jukebox/figma-token-extractor
    │   └── Peer: @gluestack-ui/themed
    │
    └── @jukebox/design-system-linter
        └── Standalone (reads token patterns)
```

## Mobile Developer Skill

The repository includes an AI agent skill for mobile development at `skills/mobile-developer/`:

```
skills/mobile-developer/
├── SKILL.md                    # Main skill documentation
├── scripts/
│   ├── doctor.sh              # Environment diagnostics
│   ├── clean.sh               # Cache cleaning (dry-run mode)
│   ├── verify-reanimated.sh   # Reanimated setup validation
│   ├── run-ios.sh             # iOS run wrapper
│   ├── run-android.sh         # Android run wrapper
│   └── tokens-lint.ts         # Token naming validator
├── assets/
│   ├── token-naming-conventions.md
│   ├── vinyl-player-animation-notes.md
│   ├── component-template.tsx
│   └── e2e-patterns.md
└── tests/
    └── validate-skill.ts       # Skill structure validator
```

**Skill Triggers:**

- apps/mobile
- react native / expo
- gluestack / reanimated
- ios build / android build
- mobile animation / vinyl player

## Development Commands

```bash
# Root level
bun install                    # Install all dependencies
turbo run build               # Build all packages
turbo run typecheck           # Typecheck all packages

# Mobile app
cd apps/mobile
bun run start                 # Start Metro bundler
bun run ios                   # Run on iOS
bun run android               # Run on Android
bun run e2e:ios              # Run E2E tests (iOS)

# Design system
cd packages/figma-token-extractor
bun run extract --input X --output Y

cd packages/gluestack-theme-builder
bun run build-theme

cd packages/design-system-linter
bun run lint -i "apps/mobile/src/**/*.tsx"

# Skill scripts
./skills/mobile-developer/scripts/doctor.sh
./skills/mobile-developer/scripts/clean.sh --dry-run
./skills/mobile-developer/scripts/verify-reanimated.sh
```
