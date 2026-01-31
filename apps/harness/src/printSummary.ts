import "./dotenv";

const testRunId = process.env.TEST_RUN_ID;
if (!testRunId) {
  console.error("Missing TEST_RUN_ID");
  process.exit(2);
}

const path = `reports/summary-${testRunId}.json`;

try {
  const txt = await Bun.file(path).text();
  // single-line for CI logs
  console.log(txt.replace(/\s+/g, " ").trim());
} catch (e) {
  console.error(`Failed to read ${path}`);
  console.error(e);
  process.exit(1);
}
