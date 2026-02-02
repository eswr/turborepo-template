#!/bin/bash
#
# Verify Reanimated & Gesture Handler Setup
# Checks that animation libraries are correctly configured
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

PASS=0
FAIL=0
WARN=0

print_header() {
    echo ""
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}  Reanimated & Gesture Handler Verification${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo ""
}

check_pass() {
    echo -e "${GREEN}✓${NC} $1"
    ((PASS++))
}

check_fail() {
    echo -e "${RED}✗${NC} $1"
    if [ -n "$2" ]; then
        echo -e "  ${YELLOW}→ Fix: $2${NC}"
    fi
    ((FAIL++))
}

check_warn() {
    echo -e "${YELLOW}!${NC} $1"
    if [ -n "$2" ]; then
        echo -e "  ${YELLOW}→ $2${NC}"
    fi
    ((WARN++))
}

section() {
    echo ""
    echo -e "${BLUE}▸ $1${NC}"
    echo ""
}

print_header

# ═══════════════════════════════════════════════════════════════════════════════
# Package Installation
# ═══════════════════════════════════════════════════════════════════════════════

section "Package Installation"

# Check package.json for dependencies
if [ -f "$MOBILE_DIR/package.json" ]; then
    # Reanimated
    if grep -q '"react-native-reanimated"' "$MOBILE_DIR/package.json"; then
        VERSION=$(grep '"react-native-reanimated"' "$MOBILE_DIR/package.json" | head -1 | sed 's/.*: *"\([^"]*\)".*/\1/')
        check_pass "react-native-reanimated installed: $VERSION"
    else
        check_fail "react-native-reanimated not in package.json" "bun add react-native-reanimated"
    fi
    
    # Gesture Handler
    if grep -q '"react-native-gesture-handler"' "$MOBILE_DIR/package.json"; then
        VERSION=$(grep '"react-native-gesture-handler"' "$MOBILE_DIR/package.json" | head -1 | sed 's/.*: *"\([^"]*\)".*/\1/')
        check_pass "react-native-gesture-handler installed: $VERSION"
    else
        check_fail "react-native-gesture-handler not in package.json" "bun add react-native-gesture-handler"
    fi
else
    check_fail "apps/mobile/package.json not found"
fi

# ═══════════════════════════════════════════════════════════════════════════════
# Babel Configuration
# ═══════════════════════════════════════════════════════════════════════════════

section "Babel Configuration"

BABEL_CONFIG="$MOBILE_DIR/babel.config.js"

if [ -f "$BABEL_CONFIG" ]; then
    # Reanimated plugin must be LAST
    if grep -q "react-native-reanimated/plugin" "$BABEL_CONFIG"; then
        # Check if it's the last plugin
        LAST_PLUGIN=$(grep -E "^\s*['\"]" "$BABEL_CONFIG" | tail -1)
        if echo "$LAST_PLUGIN" | grep -q "reanimated"; then
            check_pass "Reanimated Babel plugin is last in plugins array"
        else
            check_warn "Reanimated Babel plugin found but may not be last" "Must be LAST in plugins array"
        fi
    else
        check_fail "Reanimated Babel plugin not configured" "Add 'react-native-reanimated/plugin' as LAST item in plugins array"
        echo ""
        echo -e "  ${YELLOW}Example babel.config.js:${NC}"
        echo "  module.exports = function(api) {"
        echo "    api.cache(true);"
        echo "    return {"
        echo "      presets: ['babel-preset-expo'],"
        echo "      plugins: ["
        echo "        // ... other plugins ..."
        echo "        'react-native-reanimated/plugin', // MUST BE LAST"
        echo "      ],"
        echo "    };"
        echo "  };"
    fi
else
    check_fail "babel.config.js not found at apps/mobile/"
fi

# ═══════════════════════════════════════════════════════════════════════════════
# App Setup
# ═══════════════════════════════════════════════════════════════════════════════

section "App Setup"

APP_TSX="$MOBILE_DIR/src/App.tsx"

if [ -f "$APP_TSX" ]; then
    # Check for GestureHandlerRootView
    if grep -q "GestureHandlerRootView" "$APP_TSX"; then
        check_pass "GestureHandlerRootView found in App.tsx"
        
        # Check it wraps the app content
        if grep -A5 "GestureHandlerRootView" "$APP_TSX" | grep -q "flex.*1\|style="; then
            check_pass "GestureHandlerRootView has proper styling"
        else
            check_warn "GestureHandlerRootView may need style={{ flex: 1 }}"
        fi
    else
        check_fail "GestureHandlerRootView not found in App.tsx" "Wrap app content with <GestureHandlerRootView>"
        echo ""
        echo -e "  ${YELLOW}Example:${NC}"
        echo "  import { GestureHandlerRootView } from 'react-native-gesture-handler';"
        echo ""
        echo "  export default function App() {"
        echo "    return ("
        echo "      <GestureHandlerRootView style={{ flex: 1 }}>"
        echo "        {/* Your app content */}"
        echo "      </GestureHandlerRootView>"
        echo "    );"
        echo "  }"
    fi
    
    # Check import is at the top (before other RN imports for gesture handler)
    FIRST_IMPORT=$(grep -n "^import" "$APP_TSX" | head -1)
    if echo "$FIRST_IMPORT" | grep -q "gesture-handler"; then
        check_pass "gesture-handler import is early in App.tsx"
    else
        check_warn "gesture-handler should be imported early" "Best practice: import gesture-handler before other RN imports"
    fi
else
    check_warn "App.tsx not found at expected location" "Checking alternative locations..."
    
    # Try alternative locations
    for ALT in "$MOBILE_DIR/App.tsx" "$MOBILE_DIR/src/index.tsx"; do
        if [ -f "$ALT" ]; then
            echo "  Found app at: $ALT"
        fi
    done
fi

# ═══════════════════════════════════════════════════════════════════════════════
# iOS Setup
# ═══════════════════════════════════════════════════════════════════════════════

section "iOS Native Setup"

PODFILE="$MOBILE_DIR/ios/Podfile"

if [ -f "$PODFILE" ]; then
    check_pass "Podfile exists"
    
    # Check for Pods directory
    if [ -d "$MOBILE_DIR/ios/Pods" ]; then
        check_pass "Pods installed"
        
        # Check for Reanimated pod
        if [ -d "$MOBILE_DIR/ios/Pods/RNReanimated" ] || grep -q "RNReanimated" "$MOBILE_DIR/ios/Podfile.lock" 2>/dev/null; then
            check_pass "RNReanimated pod present"
        else
            check_warn "RNReanimated pod may need reinstall" "cd apps/mobile/ios && pod install"
        fi
        
        # Check for GestureHandler pod
        if [ -d "$MOBILE_DIR/ios/Pods/RNGestureHandler" ] || grep -q "RNGestureHandler" "$MOBILE_DIR/ios/Podfile.lock" 2>/dev/null; then
            check_pass "RNGestureHandler pod present"
        else
            check_warn "RNGestureHandler pod may need reinstall" "cd apps/mobile/ios && pod install"
        fi
    else
        check_fail "Pods not installed" "cd apps/mobile/ios && pod install"
    fi
else
    check_warn "No Podfile found" "iOS project may not be set up yet"
fi

# ═══════════════════════════════════════════════════════════════════════════════
# Android Setup
# ═══════════════════════════════════════════════════════════════════════════════

section "Android Native Setup"

MAIN_APPLICATION="$MOBILE_DIR/android/app/src/main/java"

if [ -d "$MOBILE_DIR/android" ]; then
    check_pass "Android project exists"
    
    # Check for Hermes (recommended for Reanimated)
    if grep -r "hermesEnabled" "$MOBILE_DIR/android/gradle.properties" 2>/dev/null | grep -q "true"; then
        check_pass "Hermes engine enabled"
    else
        check_warn "Hermes may not be enabled" "Reanimated works best with Hermes"
    fi
    
    # Check build.gradle for reanimated
    if grep -r "react-native-reanimated" "$MOBILE_DIR/android/app/build.gradle" 2>/dev/null; then
        check_pass "Reanimated in Android build"
    else
        check_warn "Reanimated not found in build.gradle" "May be auto-linked by Expo"
    fi
else
    check_warn "Android project not found" "May need: npx expo prebuild"
fi

# ═══════════════════════════════════════════════════════════════════════════════
# Jukebox Animation Package
# ═══════════════════════════════════════════════════════════════════════════════

section "Jukebox Animation Package"

MOTION_PKG="$REPO_ROOT/packages/reanimated-motion"

if [ -d "$MOTION_PKG" ]; then
    check_pass "@jukebox/reanimated-motion package exists"
    
    if [ -f "$MOTION_PKG/src/index.ts" ]; then
        check_pass "Package has entry point"
    fi
    
    # Check if mobile app uses it
    if grep -r "@jukebox/reanimated-motion" "$MOBILE_DIR/src" 2>/dev/null | head -1 | grep -q "import"; then
        check_pass "Mobile app imports @jukebox/reanimated-motion"
    else
        check_warn "Mobile app doesn't import @jukebox/reanimated-motion yet" "Use it for consistent animations"
    fi
else
    check_warn "@jukebox/reanimated-motion package not found" "Animation presets not available"
fi

# ═══════════════════════════════════════════════════════════════════════════════
# Summary
# ═══════════════════════════════════════════════════════════════════════════════

echo ""
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}  Summary${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo -e "  ${GREEN}Passed:${NC}   $PASS"
echo -e "  ${YELLOW}Warnings:${NC} $WARN"
echo -e "  ${RED}Failed:${NC}   $FAIL"
echo ""

if [ $FAIL -eq 0 ]; then
    echo -e "${GREEN}Reanimated & Gesture Handler are properly configured!${NC}"
    echo ""
    echo "Test with:"
    echo "  1. bun run start --reset-cache"
    echo "  2. bun run ios"
    echo "  3. Try a gesture or animation in the app"
    exit 0
else
    echo -e "${RED}Some configuration issues found. Fix the failures above.${NC}"
    echo ""
    echo "After fixing, run:"
    echo "  1. bun run start --reset-cache"
    echo "  2. Rebuild: bun run ios / bun run android"
    exit 1
fi
