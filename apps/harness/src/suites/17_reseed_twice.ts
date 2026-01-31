import { Effect } from "effect";
import { AppConfig } from "../services/AppConfig";
import { service } from "../services/service";
import { suite02_seed } from "./02_seed";
import { SupabaseAdmin } from "../services/Supabase";
import type { SuiteResult } from "../types";
import { testCase } from "./_util";

const tryP = <T>(fn: () => Promise<T>) =>
  Effect.tryPromise({
    try: fn,
    catch: (e) => (e instanceof Error ? e : new Error(String(e)))
  });

export const suite17_reseed_twice = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const { client: admin } = yield* service(SupabaseAdmin);

  const cases = yield* Effect.all([
    testCase(
      "reseed twice in-process (should be idempotent)",
      tryP(async () => {
        // Run seed twice in same node process.
        await Effect.runPromise(suite02_seed);
        await Effect.runPromise(suite02_seed);
      })
    ),
    testCase(
      "post-reseed invariants: orgs/docs/places stable",
      tryP(async () => {
        const orgs = await admin
          .from("orgs")
          .select("id", { head: true, count: "exact" })
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (orgs.error) throw new Error(orgs.error.message);
        if ((orgs.count ?? 0) !== 2) throw new Error(`expected 2 orgs, got ${orgs.count}`);

        const docs = await admin
          .from("docs")
          .select("id", { head: true, count: "exact" })
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (docs.error) throw new Error(docs.error.message);
        if ((docs.count ?? 0) !== 2) throw new Error(`expected 2 docs, got ${docs.count}`);

        const places = await admin
          .from("places")
          .select("id", { head: true, count: "exact" })
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (places.error) throw new Error(places.error.message);
        if ((places.count ?? 0) !== 2) throw new Error(`expected 2 places, got ${places.count}`);
      })
    )
  ]);

  return { suite: "17_reseed_twice", cases } satisfies SuiteResult;
});
