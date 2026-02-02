#!/bin/bash
# Performance profiling helper for Jukebox mobile app
# Usage: ./profile-mobile.sh [ios|android] [debug|release]

set -e

PLATFORM="${1:-ios}"
BUILD_TYPE="${2:-release}"

MOBILE_DIR="$(dirname "$0")/../../../apps/mobile"

echo "=== Jukebox Mobile Performance Profiler ==="
echo "Platform: $PLATFORM"
echo "Build type: $BUILD_TYPE"
echo ""

# Navigate to mobile directory
cd "$MOBILE_DIR"

case "$PLATFORM" in
  ios)
    if [ "$BUILD_TYPE" = "release" ]; then
      echo "Building iOS Release..."
      npx expo run:ios --configuration Release
    else
      echo "Building iOS Debug..."
      npx expo run:ios
    fi
    
    echo ""
    echo "=== iOS Profiling Tips ==="
    echo "1. In Simulator, press Cmd+D to open dev menu"
    echo "2. Enable 'Performance Monitor' to see FPS"
    echo "3. For detailed profiling, use Xcode Instruments:"
    echo "   - Product > Profile (Cmd+I)"
    echo "   - Select 'Time Profiler' or 'Allocations'"
    echo ""
    echo "4. Check memory in Xcode:"
    echo "   - Debug Navigator > Memory"
    echo ""
    ;;
    
  android)
    if [ "$BUILD_TYPE" = "release" ]; then
      echo "Building Android Release..."
      npx expo run:android --variant release
    else
      echo "Building Android Debug..."
      npx expo run:android
    fi
    
    echo ""
    echo "=== Android Profiling Tips ==="
    echo "1. In emulator, press Cmd+M to open dev menu"
    echo "2. Enable 'Performance Monitor' to see FPS"
    echo "3. For detailed profiling, use Android Studio Profiler:"
    echo "   - View > Tool Windows > Profiler"
    echo "   - Attach to running process"
    echo ""
    echo "4. Check logcat for performance warnings:"
    echo "   adb logcat | grep -E 'Choreographer|ReactNative'"
    echo ""
    ;;
    
  *)
    echo "Unknown platform: $PLATFORM"
    echo "Usage: $0 [ios|android] [debug|release]"
    exit 1
    ;;
esac

echo "=== Bundle Size Check ==="
echo "Generating bundle to check size..."

if [ "$PLATFORM" = "ios" ]; then
  npx react-native bundle \
    --platform ios \
    --entry-file index.js \
    --bundle-output /tmp/jukebox-bundle-ios.js \
    --sourcemap-output /tmp/jukebox-bundle-ios.map \
    --dev false 2>/dev/null || true
    
  if [ -f /tmp/jukebox-bundle-ios.js ]; then
    BUNDLE_SIZE=$(ls -lh /tmp/jukebox-bundle-ios.js | awk '{print $5}')
    echo "iOS Bundle size: $BUNDLE_SIZE"
  fi
else
  npx react-native bundle \
    --platform android \
    --entry-file index.js \
    --bundle-output /tmp/jukebox-bundle-android.js \
    --sourcemap-output /tmp/jukebox-bundle-android.map \
    --dev false 2>/dev/null || true
    
  if [ -f /tmp/jukebox-bundle-android.js ]; then
    BUNDLE_SIZE=$(ls -lh /tmp/jukebox-bundle-android.js | awk '{print $5}')
    echo "Android Bundle size: $BUNDLE_SIZE"
  fi
fi

echo ""
echo "=== Performance Targets ==="
echo "Cold start (TTI): < 2s"
echo "JS thread FPS: 60"
echo "UI thread FPS: 60"
echo "Bundle size: < 10MB"
echo ""
echo "Profile complete. Use the tips above to investigate further."
