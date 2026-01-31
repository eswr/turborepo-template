import "./dotenv";
import { Effect, Layer } from "effect";
import { AppConfigLive } from "./services/AppConfig";
import { SupabaseAnonLive, SupabaseAdminLive } from "./services/Supabase";
import { PgDirectLive } from "./services/PgDirect";
import type { HarnessReport, SuiteResult } from "./types";
import { collectDiagnostics } from "./diagnostics";
import { suite01 } from "./suites/01_smoke";
import { suite02_seed } from "./suites/02_seed";
import { suite03_rls } from "./suites/03_rls";
import { suite04_constraints } from "./suites/04_constraints";
import { suite05_jsonb } from "./suites/05_jsonb";
import { suite06_notify } from "./suites/06_notify";
import { suite19_schema_introspection } from "./suites/19_schema_introspection";
import { suite07_realtime } from "./suites/07_realtime";
import { suite08_fts } from "./suites/08_fts";
import { suite09_postgis } from "./suites/09_postgis";
import { suite10_locks } from "./suites/10_locks";
import { suite11_explain } from "./suites/11_explain";
import { suite12_rpc_atomicity } from "./suites/12_rpc_atomicity";
import { suite13_teardown } from "./suites/13_teardown";
import { suite18_post_teardown_verify } from "./suites/18_post_teardown_verify";
import { suite14_rpc_rollback } from "./suites/14_rpc_rollback";
import { suite15_fk } from "./suites/15_fk";
import { suite16_seed_idempotent } from "./suites/16_seed_idempotent";
import { suite17_reseed_twice } from "./suites/17_reseed_twice";
import { preflightSupabase } from "./preflightSupabase";

const mode = Bun.argv[2] as "seed" | "test" | undefined;

const program = Effect.gen(function* () {
  const startedAt = new Date().toISOString();
  const testRunId = process.env.TEST_RUN_ID ?? "(missing)";

  const suites: SuiteResult[] = [];

  // Always smoke
  suites.push(yield* suite01);

  if (mode === "seed") {
    suites.push(yield* suite02_seed);
  } else if (mode === "test") {
    // Direct invocation guardrail: fail fast if Supabase isn't reachable.
    // (Turbo runs supabase:start separately; this is for `cd apps/harness && bun run src/run.ts test`.)
    const dbUrl = process.env.DATABASE_URL;
    if (!dbUrl) throw new Error("Missing DATABASE_URL");
    yield* preflightSupabase(dbUrl);

    // Make `bun run src/run.ts test` standalone and deterministic.
    // Always run seed (idempotent) because teardown may have deleted users/orgs.
    suites.push(yield* suite02_seed);

    suites.push(yield* suite03_rls);
    suites.push(yield* suite04_constraints);
    suites.push(yield* suite05_jsonb);
    suites.push(yield* suite06_notify);
    suites.push(yield* suite19_schema_introspection);
    suites.push(yield* suite07_realtime);
    suites.push(yield* suite08_fts);
    suites.push(yield* suite09_postgis);
    suites.push(yield* suite10_locks);
    suites.push(yield* suite11_explain);
    suites.push(yield* suite12_rpc_atomicity);
    suites.push(yield* suite14_rpc_rollback);
    suites.push(yield* suite15_fk);
    suites.push(yield* suite16_seed_idempotent);
    suites.push(yield* suite17_reseed_twice);

    // Best-effort cleanup: include results in report but don't fail the run because of teardown.
    suites.push(yield* suite13_teardown);
    // Post-teardown assertions (DB-direct). If DB is reachable, this should be strict.
    suites.push(yield* suite18_post_teardown_verify);
  } else {
    throw new Error("Usage: bun run src/run.ts <seed|test>");
  }

  const totals = suites
    .flatMap((s) => s.cases)
    .reduce(
      (acc, c) => {
        acc[c.status]++;
        return acc;
      },
      { pass: 0, fail: 0, skip: 0 },
    );

  const finishedAt = new Date().toISOString();

  const diagnostics = yield* Effect.tryPromise({
    try: () => collectDiagnostics(),
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });

  const suiteTimings = suites.map((s) => ({
    suite: s.suite,
    durationMs: s.cases.reduce((acc, c) => acc + (c.durationMs ?? 0), 0),
  }));

  const report: HarnessReport = {
    testRunId,
    startedAt,
    finishedAt,
    totals,
    suites,
    diagnostics,
    suiteTimings,
  };

  const summary = {
    testRunId,
    startedAt,
    finishedAt,
    totals,
    suiteTimings,
    diagnostics,
    failing: suites.flatMap((s) =>
      s.cases
        .filter((c) => c.status === "fail")
        .map((c) => ({
          suite: s.suite,
          name: c.name,
          error: c.error,
          meta: c.meta,
        })),
    ),
  };

  yield* Effect.tryPromise({
    try: async () => {
      const fs = await import("node:fs/promises");
      await fs.mkdir("reports", { recursive: true });
      await Bun.write(
        `reports/report-${testRunId}.json`,
        JSON.stringify(report, null, 2),
      );
      await Bun.write(
        `reports/summary-${testRunId}.json`,
        JSON.stringify(summary, null, 2),
      );
    },
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });

  // Only fail the process for non-teardown failures.
  const nonTeardownFails = suites
    .filter((s) => s.suite !== "13_teardown")
    .flatMap((s) => s.cases)
    .filter((c) => c.status === "fail").length;

  if (nonTeardownFails > 0) {
    throw new Error(`Harness failed: ${nonTeardownFails} failing cases`);
  }
});

const ClientsLive = Layer.mergeAll(
  SupabaseAnonLive,
  SupabaseAdminLive,
  PgDirectLive,
);
const MainLive = Layer.provideMerge(ClientsLive, AppConfigLive);

const main = Effect.scoped(Effect.provide(program, MainLive));

Effect.runPromise(main).catch((e) => {
  console.error(e);
  process.exit(1);
});
