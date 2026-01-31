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

export const suite05_jsonb = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const { client } = yield* service(SupabaseAnon);

  const cases = yield* Effect.all([
    testCase(
      "insert + query by JSONB containment",
      Effect.tryPromise({
        try: async () => {
        await client.auth.signInWithPassword({
          email: env("E2E_USER_A_EMAIL"),
          password: env("E2E_USER_A_PASSWORD")
        });

        const title = `jsonb-${Date.now()}`;
        const meta = { priority: "high", attrs: { source: "x" } };

        const ins = await client.from("items").insert({
          title,
          qty: 1,
          status: "open",
          tags: [],
          meta,
          test_run_id: cfg.TEST_RUN_ID
        });
        if (ins.error) throw new Error(ins.error.message);

        const q = await client
          .from("items")
          .select("id,title,meta")
          .eq("test_run_id", cfg.TEST_RUN_ID)
          .contains("meta", { priority: "high" });

        if (q.error) throw new Error(q.error.message);
        const found = (q.data ?? []).some((r: any) => r.title === title);
        if (!found) throw new Error("inserted JSONB row not found via containment query");
        },
        catch: (e) => (e instanceof Error ? e : new Error(String(e)))
      })
    )
  ]);

  return { suite: "05_jsonb", cases } satisfies SuiteResult;
});
