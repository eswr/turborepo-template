#!/bin/bash
# Collect logs for debugging Jukebox mobile app
# Usage: ./collect-logs.sh [ios|android] [duration_seconds]

set -e

PLATFORM="${1:-ios}"
DURATION="${2:-30}"
OUTPUT_DIR="$(dirname "$0")/../../../apps/mobile/logs"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

mkdir -p "$OUTPUT_DIR"

echo "=== Jukebox Log Collector ==="
echo "Platform: $PLATFORM"
echo "Duration: ${DURATION}s"
echo "Output: $OUTPUT_DIR"
echo ""

case "$PLATFORM" in
  ios)
    LOG_FILE="$OUTPUT_DIR/ios_${TIMESTAMP}.log"
    
    echo "Collecting iOS logs for ${DURATION} seconds..."
    echo "Reproduce the bug now!"
    echo ""
    
    # Collect simulator logs
    timeout "$DURATION" xcrun simctl spawn booted log stream \
      --level debug \
      --predicate 'subsystem CONTAINS "com.apple" OR eventMessage CONTAINS[c] "react" OR eventMessage CONTAINS[c] "jukebox" OR eventMessage CONTAINS[c] "error" OR eventMessage CONTAINS[c] "exception"' \
      > "$LOG_FILE" 2>&1 || true
    
    echo ""
    echo "Logs saved to: $LOG_FILE"
    echo "Lines collected: $(wc -l < "$LOG_FILE")"
    
    # Extract errors
    echo ""
    echo "=== Errors Found ==="
    grep -i "error\|exception\|crash\|fatal" "$LOG_FILE" | head -20 || echo "(none)"
    ;;
    
  android)
    LOG_FILE="$OUTPUT_DIR/android_${TIMESTAMP}.log"
    
    # Check for connected device/emulator
    if ! adb devices | grep -q "device$"; then
      echo "Error: No Android device/emulator connected."
      echo "Connect a device or start an emulator first."
      exit 1
    fi
    
    echo "Clearing existing logs..."
    adb logcat -c
    
    echo "Collecting Android logs for ${DURATION} seconds..."
    echo "Reproduce the bug now!"
    echo ""
    
    # Collect logcat
    timeout "$DURATION" adb logcat \
      -v time \
      ReactNative:V \
      ReactNativeJS:V \
      Jukebox:V \
      AndroidRuntime:E \
      *:S \
      > "$LOG_FILE" 2>&1 || true
    
    echo ""
    echo "Logs saved to: $LOG_FILE"
    echo "Lines collected: $(wc -l < "$LOG_FILE")"
    
    # Extract errors
    echo ""
    echo "=== Errors Found ==="
    grep -i "error\|exception\|fatal\|crash" "$LOG_FILE" | head -20 || echo "(none)"
    ;;
    
  *)
    echo "Unknown platform: $PLATFORM"
    echo "Usage: $0 [ios|android] [duration_seconds]"
    exit 1
    ;;
esac

echo ""
echo "=== Collection Complete ==="
echo ""
echo "Next steps:"
echo "1. Open the log file: $LOG_FILE"
echo "2. Search for ERROR or EXCEPTION"
echo "3. Look for stack traces"
echo "4. Find timestamps around the bug reproduction"
