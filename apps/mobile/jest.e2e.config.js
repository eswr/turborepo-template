module.exports = {
  preset: "ts-jest",

  // Load env vars (including local-only .env.e2e) before tests execute.
  setupFiles: ["<rootDir>/e2e/jest.setup.js"],

  // Use Detox's Jest environment so the worker is installed.
  testEnvironment: "detox/runners/jest/testEnvironment",
  globalSetup: "detox/runners/jest/globalSetup",
  globalTeardown: "detox/runners/jest/globalTeardown",

  testTimeout: 120000,
  testMatch: ["**/*.e2e.ts"],

  // Keep deterministic single-worker until we explicitly support multi-worker.
  maxWorkers: 1,
};
