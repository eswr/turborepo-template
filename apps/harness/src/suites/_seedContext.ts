export type SeedContext = {
  orgIds: { orgA: string; orgB: string };
  userIds: { uA: string; aA: string; uB: string };
  persistUsers?: boolean;
};

export const readSeedContext = async (
  testRunId: string,
): Promise<SeedContext> => {
  const fs = await import("node:fs/promises");
  const p = `reports/seed-${testRunId}.json`;
  const txt = await fs.readFile(p, "utf8");
  const parsed = JSON.parse(txt);
  if (!parsed?.orgIds?.orgA || !parsed?.userIds?.uA) {
    throw new Error(`Invalid seed context file: ${p}`);
  }
  return parsed as SeedContext;
};
