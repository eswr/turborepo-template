import "./dotenv";

// Print the most recent summary file from reports/, as a single line.
// Optional filter:
//   REPORT_MAX_AGE_SEC=600  -> ignore summaries older than 10 minutes

const dir = "reports";
const maxAgeSec = process.env.REPORT_MAX_AGE_SEC
  ? Number(process.env.REPORT_MAX_AGE_SEC)
  : null;

try {
  const fs = await import("node:fs/promises");
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const summaries = entries
    .filter(
      (e) =>
        e.isFile() && e.name.startsWith("summary-") && e.name.endsWith(".json"),
    )
    .map((e) => e.name);

  if (summaries.length === 0) {
    console.error("No summary-*.json files found in reports/");
    process.exit(1);
  }

  const now = Date.now();

  // Sort by mtime desc
  const withStat = await Promise.all(
    summaries.map(async (name) => {
      const st = await fs.stat(`${dir}/${name}`);
      return { name, mtimeMs: st.mtimeMs };
    }),
  );
  withStat.sort((a, b) => b.mtimeMs - a.mtimeMs);

  const filtered = maxAgeSec
    ? withStat.filter((x) => now - x.mtimeMs <= maxAgeSec * 1000)
    : withStat;

  if (filtered.length === 0) {
    console.error(
      `No summary files within REPORT_MAX_AGE_SEC=${maxAgeSec} seconds in reports/`,
    );
    process.exit(1);
  }

  const newest = `${dir}/${filtered[0].name}`;
  const txt = await Bun.file(newest).text();
  console.log(txt.replace(/\s+/g, " ").trim());
} catch (e) {
  console.error("Failed to print latest summary");
  console.error(e);
  process.exit(1);
}
