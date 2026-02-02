# Tool Versions Lock

This document specifies the versions of external tools that are known to work together.

## iOS E2E Testing Stack

- **Detox**: `20.47.0` (locked in `apps/mobile/package.json`)
- **applesimutils**: `0.9.12` (Homebrew package)

## Version Compatibility Notes

Detox v20.27.0 was incompatible with applesimutils v0.9.12 due to changes in the `--list` command:

- Old: `applesimutils --list --byType "iPhone 16e"`
- New: `applesimutils --list 1 --byType "iPhone 16e"`

Detox v20.47.0+ includes the fix for this compatibility issue.

## Installation Commands

```bash
# Install/upgrade detox (automatically handled by package.json)
cd apps/mobile && bun install

# Install/upgrade applesimutils
brew install applesimutils
brew upgrade applesimutils
```

## Verification

To verify the working versions:

```bash
# Check detox version
cd apps/mobile && npx detox --version

# Check applesimutils version
applesimutils --version
```

## When Updating

1. Update detox in `apps/mobile/package.json` first
2. Test e2e:ios thoroughly before committing
3. Update this document if versions change
4. Consider applesimutils compatibility when updating detox
