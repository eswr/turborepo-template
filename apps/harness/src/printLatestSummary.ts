import "./dotenv";

// Print the most recent summary file from reports/, as a single line.
// Useful when TEST_RUN_ID changes but you still want a quick CI/log snippet.

const dir = "reports";

try {
  const fs = await import("node:fs/promises");
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const summaries = entries
    .filter((e) => e.isFile() && e.name.startsWith("summary-") && e.name.endsWith(".json"))
    .map((e) => e.name);

  if (summaries.length === 0) {
    console.error("No summary-*.json files found in reports/");
    process.exit(1);
  }

  // Sort by mtime desc
  const withStat = await Promise.all(
    summaries.map(async (name) => {
      const st = await fs.stat(`${dir}/${name}`);
      return { name, mtimeMs: st.mtimeMs };
    })
  );
  withStat.sort((a, b) => b.mtimeMs - a.mtimeMs);

  const newest = `${dir}/${withStat[0].name}`;
  const txt = await Bun.file(newest).text();
  console.log(txt.replace(/\s+/g, " ").trim());
} catch (e) {
  console.error("Failed to print latest summary");
  console.error(e);
  process.exit(1);
}
