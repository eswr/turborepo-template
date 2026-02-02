#!/bin/bash
#
# Mobile Developer Doctor
# Diagnoses common issues with the React Native development environment
#

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Counters
PASS=0
FAIL=0
WARN=0

print_header() {
    echo ""
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}  Mobile Developer Doctor${NC}"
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
        echo -e "  ${YELLOW}→ $2${NC}"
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

# Get repo root
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../../.." && pwd)"
MOBILE_DIR="$REPO_ROOT/apps/mobile"

print_header

# ═══════════════════════════════════════════════════════════════════════════════
# System Dependencies
# ═══════════════════════════════════════════════════════════════════════════════

section "System Dependencies"

# Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    if [[ "$NODE_VERSION" =~ ^v(1[89]|2[0-9]) ]]; then
        check_pass "Node.js $NODE_VERSION"
    else
        check_warn "Node.js $NODE_VERSION (recommend v18+ for React Native)"
    fi
else
    check_fail "Node.js not found" "Install from https://nodejs.org/"
fi

# Bun
if command -v bun &> /dev/null; then
    BUN_VERSION=$(bun -v)
    check_pass "Bun $BUN_VERSION"
else
    check_fail "Bun not found" "Install: curl -fsSL https://bun.sh/install | bash"
fi

# Watchman
if command -v watchman &> /dev/null; then
    WATCHMAN_VERSION=$(watchman -v 2>/dev/null || echo "unknown")
    check_pass "Watchman $WATCHMAN_VERSION"
else
    check_warn "Watchman not found" "Install: brew install watchman (improves file watching)"
fi

# ═══════════════════════════════════════════════════════════════════════════════
# iOS Development
# ═══════════════════════════════════════════════════════════════════════════════

section "iOS Development"

# Xcode
if command -v xcodebuild &> /dev/null; then
    XCODE_VERSION=$(xcodebuild -version 2>/dev/null | head -n1)
    check_pass "$XCODE_VERSION"
else
    check_fail "Xcode not found" "Install from App Store or https://developer.apple.com/xcode/"
fi

# Xcode Command Line Tools
if xcode-select -p &> /dev/null; then
    check_pass "Xcode Command Line Tools installed"
else
    check_fail "Xcode Command Line Tools not installed" "Run: xcode-select --install"
fi

# CocoaPods
if command -v pod &> /dev/null; then
    POD_VERSION=$(pod --version)
    check_pass "CocoaPods $POD_VERSION"
else
    check_fail "CocoaPods not found" "Install: sudo gem install cocoapods"
fi

# iOS Simulator
if xcrun simctl list devices 2>/dev/null | grep -q "iPhone"; then
    check_pass "iOS Simulator available"
else
    check_warn "No iOS Simulators found" "Install via Xcode → Preferences → Platforms"
fi

# ═══════════════════════════════════════════════════════════════════════════════
# Android Development
# ═══════════════════════════════════════════════════════════════════════════════

section "Android Development"

# Java
if command -v java &> /dev/null; then
    JAVA_VERSION=$(java -version 2>&1 | head -n1)
    if [[ "$JAVA_VERSION" =~ "17" ]] || [[ "$JAVA_VERSION" =~ "21" ]]; then
        check_pass "Java: $JAVA_VERSION"
    else
        check_warn "Java: $JAVA_VERSION" "React Native recommends Java 17"
    fi
else
    check_fail "Java not found" "Install: brew install openjdk@17"
fi

# ANDROID_HOME
if [ -n "$ANDROID_HOME" ]; then
    if [ -d "$ANDROID_HOME" ]; then
        check_pass "ANDROID_HOME: $ANDROID_HOME"
    else
        check_fail "ANDROID_HOME set but directory doesn't exist: $ANDROID_HOME"
    fi
else
    # Check common locations
    if [ -d "$HOME/Library/Android/sdk" ]; then
        check_warn "ANDROID_HOME not set" "Add to shell: export ANDROID_HOME=\$HOME/Library/Android/sdk"
    else
        check_fail "Android SDK not found" "Install Android Studio or set ANDROID_HOME"
    fi
fi

# Android Emulator
if command -v emulator &> /dev/null || [ -f "$ANDROID_HOME/emulator/emulator" ]; then
    check_pass "Android Emulator available"
else
    check_warn "Android Emulator not in PATH" "Add to PATH: \$ANDROID_HOME/emulator"
fi

# ═══════════════════════════════════════════════════════════════════════════════
# Project Configuration
# ═══════════════════════════════════════════════════════════════════════════════

section "Project Configuration"

# Check we're in the right repo
if [ -f "$REPO_ROOT/package.json" ]; then
    check_pass "Repository root found"
else
    check_fail "Not in correct repository"
fi

# Check mobile app exists
if [ -f "$MOBILE_DIR/package.json" ]; then
    check_pass "Mobile app found at apps/mobile"
else
    check_fail "Mobile app not found at apps/mobile"
fi

# Check node_modules
if [ -d "$REPO_ROOT/node_modules" ]; then
    check_pass "Root node_modules installed"
else
    check_fail "Root node_modules missing" "Run: bun install"
fi

if [ -d "$MOBILE_DIR/node_modules" ]; then
    check_pass "Mobile node_modules installed"
else
    check_warn "Mobile node_modules might be hoisted" "This is normal for monorepos"
fi

# Check iOS pods
if [ -d "$MOBILE_DIR/ios/Pods" ]; then
    check_pass "iOS Pods installed"
else
    check_warn "iOS Pods not installed" "Run: cd apps/mobile/ios && pod install"
fi

# ═══════════════════════════════════════════════════════════════════════════════
# Reanimated & Gesture Handler
# ═══════════════════════════════════════════════════════════════════════════════

section "Reanimated & Gesture Handler"

# Check babel.config.js for reanimated plugin
if [ -f "$MOBILE_DIR/babel.config.js" ]; then
    if grep -q "react-native-reanimated/plugin" "$MOBILE_DIR/babel.config.js"; then
        check_pass "Reanimated Babel plugin configured"
    else
        check_fail "Reanimated Babel plugin missing" "Add 'react-native-reanimated/plugin' to babel.config.js plugins"
    fi
else
    check_fail "babel.config.js not found"
fi

# Check for GestureHandlerRootView in App
if [ -f "$MOBILE_DIR/src/App.tsx" ]; then
    if grep -q "GestureHandlerRootView" "$MOBILE_DIR/src/App.tsx"; then
        check_pass "GestureHandlerRootView found in App"
    else
        check_warn "GestureHandlerRootView not found in App.tsx" "Gestures may not work without it"
    fi
fi

# ═══════════════════════════════════════════════════════════════════════════════
# Environment Variables
# ═══════════════════════════════════════════════════════════════════════════════

section "Environment Variables"

# Check for .env files
if [ -f "$MOBILE_DIR/.env" ] || [ -f "$REPO_ROOT/.env" ]; then
    check_pass "Environment file found"
else
    check_warn "No .env file found" "Create one if environment variables are needed"
fi

# Check Supabase vars
if [ -n "$SUPABASE_URL" ] || grep -q "SUPABASE_URL" "$REPO_ROOT/.env" 2>/dev/null; then
    check_pass "Supabase URL configured"
else
    check_warn "SUPABASE_URL not set" "Required for backend features"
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
    echo -e "${GREEN}Environment looks good! Ready for mobile development.${NC}"
    exit 0
else
    echo -e "${YELLOW}Some issues found. Fix the failures above before proceeding.${NC}"
    exit 1
fi
