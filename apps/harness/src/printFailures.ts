import "./dotenv";

const testRunId = process.env.TEST_RUN_ID;
if (!testRunId) {
  console.error("Missing TEST_RUN_ID");
  process.exit(2);
}

const path = `reports/summary-${testRunId}.json`;

try {
  const txt = await Bun.file(path).text();
  const summary = JSON.parse(txt) as {
    failing?: Array<{
      suite: string;
      name: string;
      error?: string;
      meta?: any;
    }>;
  };
  const failing = summary.failing ?? [];
  if (failing.length === 0) {
    process.exit(0);
  }

  for (const f of failing) {
    console.log(`${f.suite} :: ${f.name}`);
    if (f.error) console.log(f.error);
    if (f.meta) console.log(`meta=${JSON.stringify(f.meta)}`);
    console.log("---");
  }

  process.exit(1);
} catch (e) {
  console.error(`Failed to read/parse ${path}`);
  console.error(e);
  process.exit(1);
}
