#!/bin/bash
#
# Run iOS Simulator
# Consistent iOS run command with useful options
#

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Get repo root
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../../.." && pwd)"
MOBILE_DIR="$REPO_ROOT/apps/mobile"

# Options
DEVICE=""
RESET_CACHE=false
RELEASE=false

print_usage() {
    echo ""
    echo "Run iOS Simulator"
    echo ""
    echo "Usage: $0 [options]"
    echo ""
    echo "Options:"
    echo "  --device <name>   Specify device (e.g., 'iPhone 15 Pro')"
    echo "  --reset-cache     Reset Metro cache before starting"
    echo "  --release         Build release version"
    echo "  --list            List available simulators"
    echo "  -h, --help        Show this help message"
    echo ""
}

list_simulators() {
    echo ""
    echo -e "${BLUE}Available iOS Simulators:${NC}"
    echo ""
    xcrun simctl list devices available | grep -E "iPhone|iPad" | head -20
    echo ""
}

# Parse arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        --device)
            DEVICE="$2"
            shift 2
            ;;
        --reset-cache)
            RESET_CACHE=true
            shift
            ;;
        --release)
            RELEASE=true
            shift
            ;;
        --list)
            list_simulators
            exit 0
            ;;
        -h|--help)
            print_usage
            exit 0
            ;;
        *)
            echo "Unknown option: $1"
            print_usage
            exit 1
            ;;
    esac
done

echo ""
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}  Running iOS${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

# Change to mobile directory
cd "$MOBILE_DIR"

# Build command
CMD="bun run ios"

if [ -n "$DEVICE" ]; then
    CMD="$CMD --device \"$DEVICE\""
    echo -e "${GREEN}Device:${NC} $DEVICE"
fi

if $RELEASE; then
    CMD="$CMD --configuration Release"
    echo -e "${GREEN}Configuration:${NC} Release"
else
    echo -e "${GREEN}Configuration:${NC} Debug"
fi

# Reset cache if requested
if $RESET_CACHE; then
    echo ""
    echo -e "${YELLOW}Resetting Metro cache...${NC}"
    # Kill any existing Metro process
    pkill -f "metro" 2>/dev/null || true
    sleep 1
fi

echo ""
echo -e "${BLUE}Running:${NC} $CMD"
echo ""

# Execute
if $RESET_CACHE; then
    # Start Metro with reset cache in background, then run iOS
    bun run start --reset-cache &
    METRO_PID=$!
    sleep 5
    eval "$CMD"
else
    eval "$CMD"
fi
