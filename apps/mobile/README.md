# apps/mobile (bare RN)

This repo **does not** vendor the full React Native iOS/Android project scaffolding yet.

Reason: `react-native init` pulls a large template and platform deps (Pods/Gradle) and is best done on your machine with Xcode/Android configured.

## Initialize

From repo root:

```bash
cd apps

# Create bare RN project in-place (will create ios/ android/ etc)
# You may need to temporarily move this folder aside or re-apply our src/ + config files.
npx react-native@latest init Mobile --directory mobile --template react-native-template-typescript
```

Then restore/merge:

- `src/` from this repo (screens + config + e2eIds)
- `detox.config.js`, `jest.e2e.config.js`, `e2e/*`
- package.json scripts

## Detox prerequisites

Follow Detox docs for iOS + Android setup.
