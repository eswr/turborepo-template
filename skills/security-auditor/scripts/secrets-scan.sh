#!/bin/bash
# Scan codebase for potential secrets
# Usage: ./secrets-scan.sh

set -e

REPO_ROOT="$(dirname "$0")/../../.."
cd "$REPO_ROOT"

echo "=== Jukebox Secrets Scanner ==="
echo "Date: $(date)"
echo ""

ISSUES_FOUND=0

# Patterns to search for
PATTERNS=(
  "password\s*[:=]"
  "secret\s*[:=]"
  "api_key\s*[:=]"
  "apikey\s*[:=]"
  "api-key\s*[:=]"
  "token\s*[:=]\s*['\"]"
  "bearer\s"
  "sk_live"
  "pk_live"
  "sk_test"
  "pk_test"
  "-----BEGIN.*PRIVATE KEY-----"
  "-----BEGIN.*RSA.*-----"
  "AWS_ACCESS_KEY_ID"
  "AWS_SECRET_ACCESS_KEY"
  "GITHUB_TOKEN"
  "ghp_"
  "gho_"
  "SUPABASE_SERVICE_ROLE_KEY\s*[:=]\s*['\"][^'\"]*['\"]"
)

# Files to exclude
EXCLUDE_PATTERNS=(
  "node_modules"
  ".git"
  "*.lock"
  "*.log"
  "dist"
  "build"
  ".env.example"
  "secrets-scan.sh"
)

# Build exclude args
EXCLUDE_ARGS=""
for pattern in "${EXCLUDE_PATTERNS[@]}"; do
  EXCLUDE_ARGS="$EXCLUDE_ARGS --exclude-dir=$pattern --exclude=$pattern"
done

echo "Scanning for potential secrets..."
echo ""

# Scan for each pattern
for pattern in "${PATTERNS[@]}"; do
  echo "Checking pattern: $pattern"
  
  # Use grep with case-insensitive matching
  MATCHES=$(grep -r -i -n -E "$pattern" \
    --include="*.ts" \
    --include="*.tsx" \
    --include="*.js" \
    --include="*.jsx" \
    --include="*.json" \
    --include="*.yml" \
    --include="*.yaml" \
    --include="*.env*" \
    $EXCLUDE_ARGS \
    . 2>/dev/null || true)
  
  if [ -n "$MATCHES" ]; then
    echo "  FOUND potential matches:"
    echo "$MATCHES" | head -10
    if [ $(echo "$MATCHES" | wc -l) -gt 10 ]; then
      echo "  ... and more (showing first 10)"
    fi
    echo ""
    ISSUES_FOUND=$((ISSUES_FOUND + 1))
  fi
done

echo ""
echo "=== Checking for Committed .env Files ==="
ENV_FILES=$(git ls-files | grep -E "\.env$|\.env\.local$|\.env\.production$" || true)
if [ -n "$ENV_FILES" ]; then
  echo "WARNING: Found committed .env files:"
  echo "$ENV_FILES"
  ISSUES_FOUND=$((ISSUES_FOUND + 1))
else
  echo "No .env files committed. Good!"
fi

echo ""
echo "=== Checking .gitignore ==="
if grep -q "\.env" .gitignore; then
  echo ".env patterns found in .gitignore. Good!"
else
  echo "WARNING: .env not in .gitignore"
  ISSUES_FOUND=$((ISSUES_FOUND + 1))
fi

echo ""
echo "=== Scan Summary ==="
if [ $ISSUES_FOUND -gt 0 ]; then
  echo "Found $ISSUES_FOUND potential issue(s)"
  echo ""
  echo "IMPORTANT: Review each finding manually."
  echo "Not all matches are actual secrets - some may be:"
  echo "  - Environment variable references (process.env.X)"
  echo "  - Example/placeholder values"
  echo "  - Documentation"
  echo ""
  echo "If real secrets are found:"
  echo "  1. Remove from code immediately"
  echo "  2. Rotate the compromised secret"
  echo "  3. Check git history: git log -p -S 'secret_value'"
  echo "  4. Consider BFG Repo-Cleaner if needed"
else
  echo "No potential secrets found. Good!"
fi

echo ""
echo "=== Scan Complete ==="

# Don't exit with error - findings need manual review
exit 0
