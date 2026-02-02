# Jukebox Documentation

Welcome to the Jukebox monorepo documentation. This repository contains a React Native mobile application with a comprehensive design system infrastructure.

## Documentation Index

### Design & UI

| Document                               | Description                                               |
| -------------------------------------- | --------------------------------------------------------- |
| [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) | Complete design system guide: tokens, packages, workflows |
| [ARCHITECTURE.md](./ARCHITECTURE.md)   | Technical architecture, data flows, system diagrams       |

### Development

| Document                   | Description                                    |
| -------------------------- | ---------------------------------------------- |
| [runbook.md](./runbook.md) | Getting started, setup, and running the app    |
| [spec.md](./spec.md)       | Harness conventions, task graph, env contracts |
| [agents.md](./agents.md)   | Turbo cache notes and non-cacheable tasks      |

### Skills (AI Agent)

| Document                                                         | Description                            |
| ---------------------------------------------------------------- | -------------------------------------- |
| [mobile-developer SKILL.md](../skills/mobile-developer/SKILL.md) | Comprehensive mobile development guide |

## Quick Links

### Packages

| Package                                                                  | Purpose                         |
| ------------------------------------------------------------------------ | ------------------------------- |
| [@jukebox/ui](../packages/ui/)                                           | Design tokens and UI components |
| [@jukebox/figma-token-extractor](../packages/figma-token-extractor/)     | Extract tokens from Figma       |
| [@jukebox/gluestack-theme-builder](../packages/gluestack-theme-builder/) | Generate Gluestack themes       |
| [@jukebox/reanimated-motion](../packages/reanimated-motion/)             | Animation recipes               |
| [@jukebox/navigation-contracts](../packages/navigation-contracts/)       | Type-safe navigation            |
| [@jukebox/design-system-linter](../packages/design-system-linter/)       | Design consistency linting      |

### Apps

| App                         | Purpose                       |
| --------------------------- | ----------------------------- |
| [mobile](../apps/mobile/)   | React Native Expo application |
| [harness](../apps/harness/) | Backend testing harness       |

## Getting Started

```bash
# Install dependencies
bun install

# Start mobile app
cd apps/mobile
bun run start
bun run ios    # or bun run android

# Run backend
bun run backend:all
```

See [runbook.md](./runbook.md) for detailed setup instructions.

## Tech Stack

- **Frontend**: Expo 54, React Native 0.81.5, React 19
- **UI**: Gluestack UI, Reanimated 3, Gesture Handler 2
- **Backend**: Supabase, Effect-TS
- **Testing**: Detox, Jest
- **Tooling**: Bun, Turborepo, TypeScript 5.9
