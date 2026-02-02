#!/bin/bash
# E2E test runner for Jukebox mobile app
# Usage: ./run-e2e.sh [ios|android] [--build] [--reuse]

set -e

PLATFORM="${1:-ios}"
BUILD=false
REUSE=false

# Parse flags
for arg in "$@"; do
  case $arg in
    --build)
      BUILD=true
      ;;
    --reuse)
      REUSE=true
      ;;
  esac
done

MOBILE_DIR="$(dirname "$0")/../../../apps/mobile"
cd "$MOBILE_DIR"

echo "=== Jukebox E2E Test Runner ==="
echo "Platform: $PLATFORM"
echo "Build: $BUILD"
echo "Reuse: $REUSE"
echo ""

# Check for required tools
if ! command -v detox &> /dev/null; then
  echo "Error: Detox CLI not found. Install with: npm install -g detox-cli"
  exit 1
fi

case "$PLATFORM" in
  ios)
    CONFIG="ios.sim.debug"
    
    if [ "$BUILD" = true ]; then
      echo "Building iOS app for Detox..."
      detox build -c $CONFIG
    fi
    
    echo ""
    echo "Running iOS E2E tests..."
    
    if [ "$REUSE" = true ]; then
      detox test -c $CONFIG --reuse
    else
      detox test -c $CONFIG
    fi
    ;;
    
  android)
    CONFIG="android.emu.debug"
    
    # Check for running emulator
    if ! adb devices | grep -q "emulator"; then
      echo "Warning: No Android emulator detected."
      echo "Please start an emulator before running tests."
      echo ""
      echo "Available AVDs:"
      emulator -list-avds 2>/dev/null || echo "(none found)"
      echo ""
      echo "Start an emulator with: emulator @AVD_NAME"
      exit 1
    fi
    
    if [ "$BUILD" = true ]; then
      echo "Building Android app for Detox..."
      detox build -c $CONFIG
    fi
    
    echo ""
    echo "Running Android E2E tests..."
    
    if [ "$REUSE" = true ]; then
      detox test -c $CONFIG --reuse
    else
      detox test -c $CONFIG
    fi
    ;;
    
  *)
    echo "Unknown platform: $PLATFORM"
    echo "Usage: $0 [ios|android] [--build] [--reuse]"
    exit 1
    ;;
esac

echo ""
echo "=== E2E Tests Complete ==="
