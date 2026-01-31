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

export const suite08_fts = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const { client } = yield* service(SupabaseAnon);

  const cases = yield* Effect.all([
    testCase(
      "FTS ranked search returns expected ordering (title hit outranks body-only)",
      Effect.tryPromise({
        try: async () => {
          await client.auth.signInWithPassword({
            email: env("E2E_USER_A_EMAIL"),
            password: env("E2E_USER_A_PASSWORD"),
          });

          // Preflight: ensure seed baseline exists
          {
            const pre = await client
              .from("docs")
              .select("id", { count: "exact" })
              .eq("test_run_id", cfg.TEST_RUN_ID);
            if (pre.error) throw new Error(pre.error.message);
            if ((pre.count ?? 0) < 2) {
              throw new Error(
                `seed missing: expected >=2 docs for ${cfg.TEST_RUN_ID}, got ${pre.count}`,
              );
            }
          }

          const { data, error } = await client.rpc("search_docs", {
            p_query: "battery",
          });
          if (error) throw new Error(error.message);

          const rows = (data ?? []) as Array<{ title: string; rank: number }>;
          if (rows.length < 2)
            throw new Error(`expected >=2 search results, got ${rows.length}`);

          const top = rows[0];
          if (!top.title.toLowerCase().includes("battery")) {
            throw new Error(
              `expected top result to be title-hit doc, got: ${top.title}`,
            );
          }

          // ensure ranks are non-increasing
          for (let i = 1; i < rows.length; i++) {
            if (rows[i - 1].rank < rows[i].rank) {
              throw new Error("expected ranks to be sorted desc");
            }
          }
        },
        catch: (e) => (e instanceof Error ? e : new Error(String(e))),
      }),
    ),
    testCase(
      "FTS query for nonsense returns empty",
      Effect.tryPromise({
        try: async () => {
          await client.auth.signInWithPassword({
            email: env("E2E_USER_A_EMAIL"),
            password: env("E2E_USER_A_PASSWORD"),
          });

          const { data, error } = await client.rpc("search_docs", {
            p_query: "zzzz_nonexistent_token",
          });
          if (error) throw new Error(error.message);
          const rows = (data ?? []) as Array<any>;
          if (rows.length !== 0)
            throw new Error(`expected 0 results, got ${rows.length}`);
        },
        catch: (e) => (e instanceof Error ? e : new Error(String(e))),
      }),
    ),
  ]);

  return { suite: "08_fts", cases } satisfies SuiteResult;
});
