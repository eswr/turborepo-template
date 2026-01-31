module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  testTimeout: 120000,
  testMatch: ["**/*.e2e.ts"],
  setupFilesAfterEnv: ["<rootDir>/e2e/init.e2e.ts"],
};
