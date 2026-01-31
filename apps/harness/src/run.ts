import "./dotenv";
import { Effect, Layer } from "effect";
import { AppConfigLive } from "./services/AppConfig";
import { SupabaseAnonLive, SupabaseAdminLive } from "./services/Supabase";
import { PgDirectLive } from "./services/PgDirect";
import type { HarnessReport, SuiteResult } from "./types";
import { suite01 } from "./suites/01_smoke";
import { suite02_seed } from "./suites/02_seed";
import { suite03_rls } from "./suites/03_rls";

const mode = process.argv[2] as "seed" | "test" | undefined;

const program = Effect.gen(function* () {
  const startedAt = new Date().toISOString();
  const testRunId = process.env.TEST_RUN_ID ?? "(missing)";

  const suites: SuiteResult[] = [];

  // Always smoke
  suites.push(yield* suite01);

  if (mode === "seed") {
    suites.push(yield* suite02_seed);
  } else if (mode === "test") {
    // assumes seed already ran (via turbo dependsOn)
    suites.push(yield* suite03_rls);
  } else {
    throw new Error("Usage: bun run src/run.ts <seed|test>");
  }

  const totals = suites.flatMap((s) => s.cases).reduce(
    (acc, c) => {
      acc[c.status]++;
      return acc;
    },
    { pass: 0, fail: 0, skip: 0 }
  );

  const finishedAt = new Date().toISOString();
  const report: HarnessReport = { testRunId, startedAt, finishedAt, totals, suites };

  // Bun disallows top-level await inside Effect.gen; write via Effect.
  yield* Effect.tryPromise(async () => {
    await Bun.mkdir("reports", { recursive: true });
    await Bun.write(
      `reports/report-${testRunId}.json`,
      JSON.stringify(report, null, 2)
    );
  });

  if (totals.fail > 0) {
    throw new Error(`Harness failed: ${totals.fail} failing cases`);
  }
});

const ClientsLive = Layer.mergeAll(SupabaseAnonLive, SupabaseAdminLive, PgDirectLive);
const MainLive = Layer.provideMerge(ClientsLive, AppConfigLive);

// Build a Context from the Layer (requires Scope), then provide it.
const main = Effect.scoped(
  Effect.gen(function* () {
    const ctx = yield* Layer.build(MainLive);
    yield* Effect.provide(program, ctx);
  })
);

Effect.runPromise(main).catch((e) => {
  console.error(e);
  process.exit(1);
});
