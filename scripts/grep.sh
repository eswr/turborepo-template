#!/usr/bin/env bash
set -euo pipefail
# Portable fallback when ripgrep (rg) isn't installed.
# Usage: scripts/grep.sh <pattern> [path]
pat="$1"
path="${2:-.}"
grep -RIn --exclude-dir node_modules --exclude-dir .turbo --exclude-dir reports -- "$pat" "$path"
