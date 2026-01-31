import dotenv from "dotenv";
import path from "node:path";

// Turbo runs this package with cwd=apps/harness.
// Load the repo-root .env by default.
const rootEnvPath = path.resolve(process.cwd(), "../../.env");

dotenv.config({ path: rootEnvPath });
