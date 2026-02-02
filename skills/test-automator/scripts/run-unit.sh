#!/bin/bash
# Unit test runner for Jukebox
# Usage: ./run-unit.sh [--coverage] [--watch] [pattern]

set -e

COVERAGE=false
WATCH=false
PATTERN=""

# Parse arguments
for arg in "$@"; do
  case $arg in
    --coverage)
      COVERAGE=true
      ;;
    --watch)
      WATCH=true
      ;;
    *)
      PATTERN="$arg"
      ;;
  esac
done

MOBILE_DIR="$(dirname "$0")/../../../apps/mobile"
cd "$MOBILE_DIR"

echo "=== Jukebox Unit Test Runner ==="
echo "Coverage: $COVERAGE"
echo "Watch: $WATCH"
echo "Pattern: ${PATTERN:-all}"
echo ""

# Build command
CMD="bun run test"

if [ "$COVERAGE" = true ]; then
  CMD="$CMD -- --coverage"
fi

if [ "$WATCH" = true ]; then
  CMD="$CMD -- --watch"
fi

if [ -n "$PATTERN" ]; then
  CMD="$CMD -- $PATTERN"
fi

echo "Running: $CMD"
echo ""

# Execute
eval $CMD

echo ""
echo "=== Unit Tests Complete ==="
