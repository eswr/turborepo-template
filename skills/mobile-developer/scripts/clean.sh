#!/bin/bash
#
# Mobile Developer Clean Script
# Safely cleans caches and build artifacts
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

# Flags
DRY_RUN=true
CLEAN_ALL=false
CLEAN_METRO=false
CLEAN_WATCHMAN=false
CLEAN_IOS=false
CLEAN_ANDROID=false
CLEAN_NODE=false

print_usage() {
    echo ""
    echo "Mobile Developer Clean Script"
    echo ""
    echo "Usage: $0 [options]"
    echo ""
    echo "Options:"
    echo "  --execute     Actually perform the cleanup (default is dry-run)"
    echo "  --all         Clean everything"
    echo "  --metro       Clean Metro bundler cache"
    echo "  --watchman    Clean Watchman cache"
    echo "  --ios         Clean iOS build artifacts"
    echo "  --android     Clean Android build artifacts"
    echo "  --node        Clean node_modules"
    echo "  -h, --help    Show this help message"
    echo ""
    echo "By default, runs in dry-run mode showing what would be cleaned."
    echo "Add --execute to actually perform the cleanup."
    echo ""
}

# Parse arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        --execute)
            DRY_RUN=false
            shift
            ;;
        --all)
            CLEAN_ALL=true
            shift
            ;;
        --metro)
            CLEAN_METRO=true
            shift
            ;;
        --watchman)
            CLEAN_WATCHMAN=true
            shift
            ;;
        --ios)
            CLEAN_IOS=true
            shift
            ;;
        --android)
            CLEAN_ANDROID=true
            shift
            ;;
        --node)
            CLEAN_NODE=true
            shift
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

# If no specific option, default to metro + watchman
if ! $CLEAN_ALL && ! $CLEAN_METRO && ! $CLEAN_WATCHMAN && ! $CLEAN_IOS && ! $CLEAN_ANDROID && ! $CLEAN_NODE; then
    CLEAN_METRO=true
    CLEAN_WATCHMAN=true
fi

# If --all, set all flags
if $CLEAN_ALL; then
    CLEAN_METRO=true
    CLEAN_WATCHMAN=true
    CLEAN_IOS=true
    CLEAN_ANDROID=true
    CLEAN_NODE=true
fi

echo ""
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}  Mobile Developer Clean${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

if $DRY_RUN; then
    echo -e "${YELLOW}DRY RUN MODE - No changes will be made${NC}"
    echo -e "${YELLOW}Add --execute to actually clean${NC}"
    echo ""
fi

clean_item() {
    local path="$1"
    local desc="$2"
    
    if [ -e "$path" ]; then
        if $DRY_RUN; then
            echo -e "${BLUE}Would clean:${NC} $desc"
            echo "  → $path"
        else
            echo -e "${GREEN}Cleaning:${NC} $desc"
            rm -rf "$path"
            echo "  → Removed: $path"
        fi
    else
        echo -e "${YELLOW}Skipping:${NC} $desc (not found)"
    fi
}

run_command() {
    local cmd="$1"
    local desc="$2"
    
    if $DRY_RUN; then
        echo -e "${BLUE}Would run:${NC} $desc"
        echo "  → $cmd"
    else
        echo -e "${GREEN}Running:${NC} $desc"
        eval "$cmd" || true
    fi
}

# ═══════════════════════════════════════════════════════════════════════════════
# Metro Cache
# ═══════════════════════════════════════════════════════════════════════════════

if $CLEAN_METRO; then
    echo ""
    echo -e "${BLUE}▸ Metro Bundler Cache${NC}"
    echo ""
    
    # Metro cache locations
    clean_item "$TMPDIR/metro-*" "Metro temp cache"
    clean_item "$TMPDIR/haste-map-*" "Haste map cache"
    clean_item "$MOBILE_DIR/.metro" "Project Metro cache"
    clean_item "$HOME/.metro" "Global Metro cache"
fi

# ═══════════════════════════════════════════════════════════════════════════════
# Watchman
# ═══════════════════════════════════════════════════════════════════════════════

if $CLEAN_WATCHMAN; then
    echo ""
    echo -e "${BLUE}▸ Watchman Cache${NC}"
    echo ""
    
    if command -v watchman &> /dev/null; then
        run_command "watchman watch-del-all" "Clear all Watchman watches"
    else
        echo -e "${YELLOW}Watchman not installed, skipping${NC}"
    fi
fi

# ═══════════════════════════════════════════════════════════════════════════════
# iOS
# ═══════════════════════════════════════════════════════════════════════════════

if $CLEAN_IOS; then
    echo ""
    echo -e "${BLUE}▸ iOS Build Artifacts${NC}"
    echo ""
    
    # Derived Data
    clean_item "$HOME/Library/Developer/Xcode/DerivedData" "Xcode Derived Data"
    
    # iOS build folder
    clean_item "$MOBILE_DIR/ios/build" "iOS build folder"
    
    # Pods
    clean_item "$MOBILE_DIR/ios/Pods" "CocoaPods"
    clean_item "$MOBILE_DIR/ios/Podfile.lock" "Podfile.lock"
    
    # Note about reinstalling pods
    if ! $DRY_RUN && [ -f "$MOBILE_DIR/ios/Podfile" ]; then
        echo ""
        echo -e "${YELLOW}Note: Run 'cd apps/mobile/ios && pod install' to reinstall Pods${NC}"
    fi
fi

# ═══════════════════════════════════════════════════════════════════════════════
# Android
# ═══════════════════════════════════════════════════════════════════════════════

if $CLEAN_ANDROID; then
    echo ""
    echo -e "${BLUE}▸ Android Build Artifacts${NC}"
    echo ""
    
    # Android build folder
    clean_item "$MOBILE_DIR/android/build" "Android build folder"
    clean_item "$MOBILE_DIR/android/app/build" "Android app build folder"
    clean_item "$MOBILE_DIR/android/.gradle" "Gradle cache (project)"
    
    # Gradle daemon
    if ! $DRY_RUN && [ -d "$MOBILE_DIR/android" ]; then
        run_command "cd $MOBILE_DIR/android && ./gradlew --stop 2>/dev/null" "Stop Gradle daemon"
    fi
fi

# ═══════════════════════════════════════════════════════════════════════════════
# Node Modules
# ═══════════════════════════════════════════════════════════════════════════════

if $CLEAN_NODE; then
    echo ""
    echo -e "${BLUE}▸ Node Modules${NC}"
    echo ""
    
    clean_item "$REPO_ROOT/node_modules" "Root node_modules"
    clean_item "$MOBILE_DIR/node_modules" "Mobile node_modules"
    clean_item "$REPO_ROOT/bun.lockb" "Bun lockfile"
    
    # Note about reinstalling
    if ! $DRY_RUN; then
        echo ""
        echo -e "${YELLOW}Note: Run 'bun install' from repo root to reinstall dependencies${NC}"
    fi
fi

# ═══════════════════════════════════════════════════════════════════════════════
# Summary
# ═══════════════════════════════════════════════════════════════════════════════

echo ""
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

if $DRY_RUN; then
    echo ""
    echo -e "${YELLOW}This was a dry run. No changes were made.${NC}"
    echo -e "${YELLOW}Run with --execute to actually clean.${NC}"
else
    echo ""
    echo -e "${GREEN}Clean complete!${NC}"
    echo ""
    echo "Next steps:"
    echo "  1. bun install (if node_modules were cleaned)"
    echo "  2. cd apps/mobile/ios && pod install (if iOS was cleaned)"
    echo "  3. bun run start --reset-cache (to start fresh)"
fi

echo ""
