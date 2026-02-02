#!/bin/bash
#
# Run Android Emulator
# Consistent Android run command with useful options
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
    echo "Run Android Emulator"
    echo ""
    echo "Usage: $0 [options]"
    echo ""
    echo "Options:"
    echo "  --device <name>   Specify device/emulator"
    echo "  --reset-cache     Reset Metro cache before starting"
    echo "  --release         Build release APK"
    echo "  --list            List available emulators"
    echo "  -h, --help        Show this help message"
    echo ""
}

list_emulators() {
    echo ""
    echo -e "${BLUE}Available Android Emulators:${NC}"
    echo ""
    
    if [ -n "$ANDROID_HOME" ]; then
        "$ANDROID_HOME/emulator/emulator" -list-avds 2>/dev/null || echo "No emulators found"
    else
        echo "ANDROID_HOME not set"
    fi
    
    echo ""
    echo -e "${BLUE}Connected Devices:${NC}"
    adb devices 2>/dev/null || echo "ADB not available"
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
            list_emulators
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
echo -e "${BLUE}  Running Android${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

# Check for running emulator or device
RUNNING_DEVICES=$(adb devices 2>/dev/null | grep -v "List" | grep "device$" | wc -l)
if [ "$RUNNING_DEVICES" -eq 0 ]; then
    echo -e "${YELLOW}No Android device/emulator detected.${NC}"
    echo ""
    echo "Start an emulator with:"
    echo "  \$ANDROID_HOME/emulator/emulator -avd <avd_name>"
    echo ""
    echo "Or connect a physical device with USB debugging enabled."
    echo ""
    list_emulators
    exit 1
fi

# Change to mobile directory
cd "$MOBILE_DIR"

# Build command
CMD="bun run android"

if [ -n "$DEVICE" ]; then
    CMD="$CMD --deviceId \"$DEVICE\""
    echo -e "${GREEN}Device:${NC} $DEVICE"
fi

if $RELEASE; then
    CMD="$CMD --variant release"
    echo -e "${GREEN}Variant:${NC} Release"
else
    echo -e "${GREEN}Variant:${NC} Debug"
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
    # Start Metro with reset cache in background, then run Android
    bun run start --reset-cache &
    METRO_PID=$!
    sleep 5
    eval "$CMD"
else
    eval "$CMD"
fi
