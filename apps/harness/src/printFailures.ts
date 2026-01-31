import "./dotenv";

import { HarnessSummarySchema } from "./reportSchema";

const testRunId = process.env.TEST_RUN_ID;
if (!testRunId) {
  console.error("Missing TEST_RUN_ID");
  process.exit(2);
}

const path = `reports/summary-${testRunId}.json`;

try {
  const txt = await Bun.file(path).text();
  const summary = HarnessSummarySchema.parse(JSON.parse(txt));

  const failing = summary.failing;
  if (failing.length === 0) {
    process.exit(0);
  }

  for (const f of failing) {
    console.log(`${f.suite} :: ${f.name}`);
    if (f.error) console.log(f.error);
    if (f.meta !== undefined) console.log(`meta=${JSON.stringify(f.meta)}`);
    console.log("---");
  }

  process.exit(1);
} catch (e) {
  console.error(`Failed to read/parse ${path}`);
  console.error(e);
  process.exit(1);
}
