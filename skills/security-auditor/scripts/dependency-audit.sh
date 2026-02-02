#!/bin/bash
# Dependency security audit for Jukebox
# Usage: ./dependency-audit.sh [--fix]

set -e

FIX_MODE=false
if [ "$1" = "--fix" ]; then
  FIX_MODE=true
fi

REPO_ROOT="$(dirname "$0")/../../.."
cd "$REPO_ROOT"

echo "=== Jukebox Dependency Security Audit ==="
echo "Date: $(date)"
echo "Fix mode: $FIX_MODE"
echo ""

# Check if bun is available
if command -v bun &> /dev/null; then
  PKG_MANAGER="bun"
elif command -v npm &> /dev/null; then
  PKG_MANAGER="npm"
else
  echo "Error: No package manager found (bun or npm)"
  exit 1
fi

echo "Using package manager: $PKG_MANAGER"
echo ""

# Run audit
echo "=== Running Dependency Audit ==="
echo ""

AUDIT_OUTPUT=""
AUDIT_EXIT=0

if [ "$PKG_MANAGER" = "bun" ]; then
  AUDIT_OUTPUT=$(bun pm audit 2>&1) || AUDIT_EXIT=$?
else
  AUDIT_OUTPUT=$(npm audit 2>&1) || AUDIT_EXIT=$?
fi

echo "$AUDIT_OUTPUT"
echo ""

# Parse results
CRITICAL=$(echo "$AUDIT_OUTPUT" | grep -c "critical" || echo "0")
HIGH=$(echo "$AUDIT_OUTPUT" | grep -c "high" || echo "0")
MODERATE=$(echo "$AUDIT_OUTPUT" | grep -c "moderate" || echo "0")
LOW=$(echo "$AUDIT_OUTPUT" | grep -c "low" || echo "0")

echo "=== Audit Summary ==="
echo "Critical: $CRITICAL"
echo "High: $HIGH"
echo "Moderate: $MODERATE"
echo "Low: $LOW"
echo ""

# Fix if requested
if [ "$FIX_MODE" = true ]; then
  echo "=== Attempting Auto-Fix ==="
  if [ "$PKG_MANAGER" = "bun" ]; then
    echo "Note: bun doesn't have audit fix. Use npm for fixing."
    echo "Run: npm audit fix"
  else
    npm audit fix
  fi
  echo ""
fi

# Check for outdated packages
echo "=== Checking Outdated Packages ==="
if [ "$PKG_MANAGER" = "bun" ]; then
  bun outdated || true
else
  npm outdated || true
fi
echo ""

# Recommendations
echo "=== Recommendations ==="

if [ "$CRITICAL" -gt 0 ]; then
  echo "!! CRITICAL vulnerabilities found - fix immediately before release"
fi

if [ "$HIGH" -gt 0 ]; then
  echo "!! HIGH vulnerabilities found - fix before release"
fi

if [ "$MODERATE" -gt 0 ]; then
  echo "- MODERATE vulnerabilities found - fix within sprint"
fi

if [ "$LOW" -gt 0 ]; then
  echo "- LOW vulnerabilities found - track in backlog"
fi

if [ "$CRITICAL" -eq 0 ] && [ "$HIGH" -eq 0 ] && [ "$MODERATE" -eq 0 ] && [ "$LOW" -eq 0 ]; then
  echo "No known vulnerabilities found. Good!"
fi

echo ""
echo "=== Audit Complete ==="

# Exit with error if critical/high found
if [ "$CRITICAL" -gt 0 ] || [ "$HIGH" -gt 0 ]; then
  exit 1
fi
