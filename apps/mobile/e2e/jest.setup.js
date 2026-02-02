/* eslint-disable @typescript-eslint/no-require-imports */
// Loaded by Jest before running Detox E2E tests.
//
// We intentionally support a separate, uncommitted env file for secrets (e.g. test user creds).
// - .env: non-secret config (urls/anon key)
// - .env.e2e: local-only secrets for E2E (ignored)

const path = require("node:path");
const fs = require("node:fs");
const { execSync } = require("node:child_process");

const dotenv = require("dotenv");

function loadIfExists(p) {
  if (!fs.existsSync(p)) return;
  dotenv.config({ path: p, override: false });
}

const root = __dirname ? path.resolve(__dirname, "..") : process.cwd();

loadIfExists(path.join(root, ".env"));
loadIfExists(path.join(root, ".env.e2e"));

// Suppress child process shell deprecation warning
process.noDeprecationWarnings = process.noDeprecationWarnings || [];
process.noDeprecationWarnings.push("DEP0190");

// Disable iOS Simulator password autofill to prevent "Save Password?" dialogs blocking tests
try {
  // Get booted simulator UDID
  const bootsimOutput = execSync("xcrun simctl list devices booted -j", {
    encoding: "utf8",
  });
  const bootedDevices = JSON.parse(bootsimOutput);

  for (const runtime of Object.values(bootedDevices.devices || {})) {
    for (const device of runtime) {
      if (device.state === "Booted") {
        // Disable password autofill for this simulator
        execSync(
          `xcrun simctl spawn "${device.udid}" defaults write com.apple.Preferences AutoFillPasswords -bool NO`,
          { stdio: "ignore" },
        );
        execSync(
          `xcrun simctl spawn "${device.udid}" defaults write -g AutoFillPasswords -bool NO`,
          { stdio: "ignore" },
        );
      }
    }
  }
} catch {
  // Ignore errors - simulator may not be booted yet
  console.log(
    "Note: Could not disable password autofill on simulator (may not be booted yet)",
  );
}
