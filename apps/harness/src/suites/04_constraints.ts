import { Effect } from "effect";
import { SupabaseAnon } from "../services/Supabase";
import { AppConfig } from "../services/AppConfig";
import { service } from "../services/service";
import type { SuiteResult } from "../types";
import { testCase } from "./_util";

const env = (k: string) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

const tryP = <T>(fn: () => Promise<T>) =>
  Effect.tryPromise({
    try: fn,
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });

export const suite04_constraints = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const { client } = yield* service(SupabaseAnon);

  const cases = yield* Effect.all([
    testCase(
      "check constraint qty>0 enforced",
      tryP(async () => {
        await client.auth.signInWithPassword({
          email: env("E2E_USER_A_EMAIL"),
          password: env("E2E_USER_A_PASSWORD"),
        });

        const { error } = await client.from("items").insert({
          title: `invalid-qty-${Date.now()}`,
          qty: 0,
          status: "open",
          tags: [],
          meta: {},
          test_run_id: cfg.TEST_RUN_ID,
        });

        if (!error) throw new Error("expected constraint violation, got none");
      }),
    ),
    testCase(
      "unique (org_id,title,test_run_id) enforced",
      tryP(async () => {
        await client.auth.signInWithPassword({
          email: env("E2E_USER_A_EMAIL"),
          password: env("E2E_USER_A_PASSWORD"),
        });

        const title = `dup-title-${Date.now()}`;
        const row = {
          title,
          qty: 1,
          status: "open",
          tags: [],
          meta: {},
          test_run_id: cfg.TEST_RUN_ID,
        };

        const a = await client.from("items").insert(row);
        if (a.error) throw new Error(a.error.message);

        const b = await client.from("items").insert(row);
        if (!b.error) throw new Error("expected unique violation, got none");
      }),
    ),
  ]);

  return { suite: "04_constraints", cases } satisfies SuiteResult;
});
