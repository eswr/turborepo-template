import { Effect } from "effect";
import { AppConfig } from "../services/AppConfig";
import { service } from "../services/service";
import { suite02_seed } from "./02_seed";
import { SupabaseAdmin } from "../services/Supabase";
import type { SuiteResult } from "../types";
import { testCase } from "./_util";

export const suite17_reseed_twice = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const { client: admin } = yield* service(SupabaseAdmin);

  const cases = yield* Effect.all([
    testCase(
      "reseed twice in-process (should be idempotent)",
      Effect.gen(function* () {
        // IMPORTANT: run in the current Effect environment (no Effect.runPromise).
        yield* suite02_seed;
        yield* suite02_seed;
      }),
    ),
    testCase(
      "post-reseed invariants: orgs/docs/places stable",
      Effect.gen(function* () {
        const orgs = yield* Effect.tryPromise({
          try: async () =>
            admin
              .from("orgs")
              .select("id", { head: true, count: "exact" })
              .eq("test_run_id", cfg.TEST_RUN_ID),
          catch: (e) => (e instanceof Error ? e : new Error(String(e))),
        });
        if (orgs.error) throw new Error(orgs.error.message);
        if ((orgs.count ?? 0) !== 2)
          throw new Error(`expected 2 orgs, got ${orgs.count}`);

        const docs = yield* Effect.tryPromise({
          try: async () =>
            admin
              .from("docs")
              .select("id", { head: true, count: "exact" })
              .eq("test_run_id", cfg.TEST_RUN_ID),
          catch: (e) => (e instanceof Error ? e : new Error(String(e))),
        });
        if (docs.error) throw new Error(docs.error.message);
        if ((docs.count ?? 0) !== 2)
          throw new Error(`expected 2 docs, got ${docs.count}`);

        const places = yield* Effect.tryPromise({
          try: async () =>
            admin
              .from("places")
              .select("id", { head: true, count: "exact" })
              .eq("test_run_id", cfg.TEST_RUN_ID),
          catch: (e) => (e instanceof Error ? e : new Error(String(e))),
        });
        if (places.error) throw new Error(places.error.message);
        if ((places.count ?? 0) !== 2)
          throw new Error(`expected 2 places, got ${places.count}`);
      }),
    ),
  ]);

  return { suite: "17_reseed_twice", cases } satisfies SuiteResult;
});
