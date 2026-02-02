#!/bin/bash
# Generate TypeScript types from Supabase schema
# Usage: ./generate-types.sh [local|remote]

set -e

MODE="${1:-local}"
REPO_ROOT="$(dirname "$0")/../../.."
OUTPUT_FILE="$REPO_ROOT/packages/supabase-types/src/database.types.ts"

echo "=== Supabase Type Generation ==="
echo "Mode: $MODE"
echo "Output: $OUTPUT_FILE"
echo ""

case "$MODE" in
  local)
    echo "Generating types from local Supabase..."
    
    # Check if Supabase is running
    if ! supabase status &>/dev/null; then
      echo "Error: Local Supabase is not running."
      echo "Start it with: bun run supabase:start"
      exit 1
    fi
    
    # Generate types
    supabase gen types typescript --local --workdir "$REPO_ROOT" > "$OUTPUT_FILE"
    ;;
    
  remote)
    echo "Generating types from remote Supabase..."
    
    # Check for project ID
    if [ -z "$SUPABASE_PROJECT_ID" ]; then
      echo "Error: SUPABASE_PROJECT_ID environment variable not set."
      echo "Set it to your Supabase project ID."
      exit 1
    fi
    
    # Generate types
    supabase gen types typescript --project-id "$SUPABASE_PROJECT_ID" > "$OUTPUT_FILE"
    ;;
    
  *)
    echo "Unknown mode: $MODE"
    echo "Usage: $0 [local|remote]"
    exit 1
    ;;
esac

echo ""
echo "Types generated successfully!"
echo ""
echo "Output file: $OUTPUT_FILE"
echo "Lines: $(wc -l < "$OUTPUT_FILE")"
echo ""

# Verify the output
if grep -q "export type Database" "$OUTPUT_FILE"; then
  echo "Verification: Database type found. Types look valid."
else
  echo "Warning: Database type not found. Check the output file."
  exit 1
fi
