import "./dotenv";

// Human-friendly report printer.
// Prefers the most recent summary/report in reports/.

import { HarnessReportSchema, HarnessSummarySchema } from "./reportSchema";

type Summary = import("./reportSchema").HarnessSummary;
type Report = import("./reportSchema").HarnessReport;

type CaseRow = {
  suite: string;
  name: string;
  status: string;
  durationMs: number;
  error?: string;
};

const fs = await import("node:fs/promises");
const dir = "reports";

const findNewest = async (prefix: string) => {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = entries
    .filter(
      (e) =>
        e.isFile() && e.name.startsWith(prefix) && e.name.endsWith(".json"),
    )
    .map((e) => e.name);
  if (files.length === 0) return null;
  const withStat = await Promise.all(
    files.map(async (name) => {
      const st = await fs.stat(`${dir}/${name}`);
      return { name, mtimeMs: st.mtimeMs };
    }),
  );
  withStat.sort((a, b) => b.mtimeMs - a.mtimeMs);
  return `${dir}/${withStat[0].name}`;
};

const pad = (s: string, n: number) =>
  s.length >= n ? s : s + " ".repeat(n - s.length);
const ms = (n: number) => `${Math.round(n)}ms`;

const summaryPath = await findNewest("summary-");
const reportPath = await findNewest("report-");

if (!summaryPath || !reportPath) {
  console.error("Missing reports/*.json. Run harness first.");
  process.exit(1);
}

const summary = HarnessSummarySchema.parse(
  JSON.parse(await Bun.file(summaryPath).text()),
) as Summary;
const report = HarnessReportSchema.parse(
  JSON.parse(await Bun.file(reportPath).text()),
) as Report;

const started = new Date(summary.startedAt);
const finished = new Date(summary.finishedAt);
const dur = finished.getTime() - started.getTime();

console.log(`\nHarness run: ${summary.testRunId}`);
console.log(
  `Totals: pass=${summary.totals.pass} fail=${summary.totals.fail} skip=${summary.totals.skip} | wall=${ms(dur)}`,
);

if (summary.diagnostics) {
  const d = summary.diagnostics as any;
  const supa = d.supabaseUrl ? `supabase=${d.supabaseUrl}` : "";
  const db = d.database
    ? `db=${d.database.host}:${d.database.port}/${d.database.database}`
    : "";
  const sha = d.gitSha ? `git=${d.gitSha.slice(0, 8)}` : "";
  const node = d.node?.version ? `node=${d.node.version}` : "";
  console.log([supa, db, sha, node].filter(Boolean).join(" | "));
}

if (summary.failing.length > 0) {
  console.log("\nFailing cases:");
  for (const f of summary.failing) {
    console.log(`- ${f.suite} :: ${f.name}`);
    if (f.error) console.log(f.error.trim());
    if (f.meta) console.log(`meta=${JSON.stringify(f.meta)}`);
    console.log();
  }
}

// Slowest suites
if (summary.suiteTimings?.length) {
  const slowSuites = [...summary.suiteTimings]
    .sort((a, b) => b.durationMs - a.durationMs)
    .slice(0, 8);
  console.log("\nSlowest suites:");
  for (const s of slowSuites) {
    console.log(`- ${pad(s.suite, 26)} ${ms(s.durationMs)}`);
  }
}

// Slowest cases
const cases: CaseRow[] = report.suites.flatMap((s) =>
  s.cases.map((c) => ({
    suite: s.suite,
    name: c.name,
    status: c.status,
    durationMs: c.durationMs,
    error: c.error,
  })),
);
const slowCases = [...cases]
  .sort((a, b) => b.durationMs - a.durationMs)
  .slice(0, 12);
console.log("\nSlowest cases:");
for (const c of slowCases) {
  const label = `${c.suite} :: ${c.name}`;
  console.log(`- ${pad(label, 64)} ${pad(c.status, 5)} ${ms(c.durationMs)}`);

  if (c.status !== "pass") {
    if (c.error) console.log(`  ${c.error.split("\n")[0]}`);

    // Also try to show meta (from summary failing list) for quick diagnosis.
    const meta = summary.failing.find(
      (f) => f.suite === c.suite && f.name === c.name,
    )?.meta;
    if (meta !== undefined) console.log(`  meta=${JSON.stringify(meta)}`);
  }
}

console.log("");
