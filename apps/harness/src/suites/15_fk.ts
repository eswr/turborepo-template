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

export const suite15_fk = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const { client } = yield* service(SupabaseAnon);

  const cases = yield* Effect.all([
    testCase(
      "FK: item_comments.item_id must reference existing items.id",
      tryP(async () => {
        await client.auth.signInWithPassword({
          email: env("E2E_USER_A_EMAIL"),
          password: env("E2E_USER_A_PASSWORD"),
        });

        // guaranteed non-existent UUID
        const fakeItemId = "00000000-0000-0000-0000-000000000000";

        const { error } = await client.from("item_comments").insert({
          item_id: fakeItemId,
          body: "hello",
          test_run_id: cfg.TEST_RUN_ID,
        });

        if (!error) throw new Error("expected FK violation, got none");
      }),
    ),
  ]);

  return { suite: "15_fk", cases } satisfies SuiteResult;
});
