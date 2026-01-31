import { Effect } from "effect";
import { AppConfig } from "../services/AppConfig";
import { SupabaseAdmin } from "../services/Supabase";
import { service } from "../services/service";
import type { SuiteResult } from "../types";
import { testCase } from "./_util";

const tryP = <T>(fn: () => Promise<T>) =>
  Effect.tryPromise({
    try: fn,
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });

// This suite asserts that the seed step is safe to re-run.
// We intentionally run the same operations as suite02_seed would, against the same TEST_RUN_ID.
export const suite16_seed_idempotent = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const { client: admin } = yield* service(SupabaseAdmin);

  const cases = yield* Effect.all([
    testCase(
      "seed idempotency: orgs upsert (no duplicates)",
      tryP(async () => {
        const { data, error } = await admin
          .from("orgs")
          .upsert(
            [
              { name: `orgA-${cfg.TEST_RUN_ID}`, test_run_id: cfg.TEST_RUN_ID },
              { name: `orgB-${cfg.TEST_RUN_ID}`, test_run_id: cfg.TEST_RUN_ID },
            ],
            { onConflict: "test_run_id,name" },
          )
          .select("id,name");
        if (error) throw new Error(error.message);
        if (!data || data.length < 2) throw new Error("expected orgs to exist");

        const { count, error: cErr } = await admin
          .from("orgs")
          .select("id", { head: true, count: "exact" })
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (cErr) throw new Error(cErr.message);
        if ((count ?? 0) !== 2)
          throw new Error(`expected 2 orgs, got ${count}`);
      }),
    ),
    testCase(
      "seed idempotency: baseline docs/places recreated",
      tryP(async () => {
        // baseline is defined by suite02_seed; it now deletes and reinserts docs/places.
        // Assert the baseline counts are stable.
        const { count: docsCount, error: dErr } = await admin
          .from("docs")
          .select("id", { head: true, count: "exact" })
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (dErr) throw new Error(dErr.message);
        if ((docsCount ?? 0) !== 2)
          throw new Error(`expected 2 docs baseline, got ${docsCount}`);

        const { count: placesCount, error: pErr } = await admin
          .from("places")
          .select("id", { head: true, count: "exact" })
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (pErr) throw new Error(pErr.message);
        if ((placesCount ?? 0) !== 2)
          throw new Error(`expected 2 places baseline, got ${placesCount}`);
      }),
    ),
  ]);

  return { suite: "16_seed_idempotent", cases } satisfies SuiteResult;
});
