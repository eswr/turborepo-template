#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

# Avoid one giant command chain in a single exec session (we've observed occasional SIGKILL).

echo "== fmt =="
bun run fmt

echo "== quality =="
bun run quality

echo "== test =="
bun run test

echo "== report:pretty =="
bun run report:pretty
