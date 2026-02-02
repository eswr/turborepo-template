/* eslint-disable @typescript-eslint/no-require-imports */
// Loaded by Jest before running Detox E2E tests.
//
// We intentionally support a separate, uncommitted env file for secrets (e.g. test user creds).
// - .env: non-secret config (urls/anon key)
// - .env.e2e: local-only secrets for E2E (ignored)

const path = require("node:path");
const fs = require("node:fs");

const dotenv = require("dotenv");

function loadIfExists(p) {
  if (!fs.existsSync(p)) return;
  dotenv.config({ path: p, override: false });
}

const root = __dirname ? path.resolve(__dirname, "..") : process.cwd();

loadIfExists(path.join(root, ".env"));
loadIfExists(path.join(root, ".env.e2e"));
