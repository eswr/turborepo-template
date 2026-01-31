import { Effect } from "effect";
import { AppConfig } from "../services/AppConfig";
import { SupabaseAnon } from "../services/Supabase";
import { service } from "../services/service";
import type { SuiteResult } from "../types";
import { testCase } from "./_util";

const env = (k: string) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

export const suite03_rls = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const { client } = yield* service(SupabaseAnon);

  const signIn = async (email: string, password: string) => {
    const { data, error } = await client.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw new Error(error.message);
    if (!data.session) throw new Error("no session");
    return data.session;
  };

  const cases = yield* Effect.all([
    testCase(
      "userA can read own-org rows",
      Effect.tryPromise({
        try: async () => {
          await signIn(env("E2E_USER_A_EMAIL"), env("E2E_USER_A_PASSWORD"));

          // should be able to see orgA docs seeded under this TEST_RUN_ID
          const { data, error } = await client
            .from("docs")
            .select("id")
            .eq("test_run_id", cfg.TEST_RUN_ID);

          if (error) throw new Error(error.message);
          if ((data ?? []).length < 1)
            throw new Error("expected to see >=1 own-org rows");
        },
        catch: (e) => (e instanceof Error ? e : new Error(String(e))),
      }),
    ),
    testCase(
      "userA cannot read orgB data",
      Effect.tryPromise({
        try: async () => {
          await signIn(env("E2E_USER_A_EMAIL"), env("E2E_USER_A_PASSWORD"));

          // orgB marker exists but must be invisible
          const { data, error } = await client
            .from("items")
            .select("title")
            .eq("test_run_id", cfg.TEST_RUN_ID)
            .eq("title", "ORG_B_MARKER");

          if (error) throw new Error(error.message);
          if ((data ?? []).length !== 0) throw new Error("saw cross-org row");
        },
        catch: (e) => (e instanceof Error ? e : new Error(String(e))),
      }),
    ),
  ]);

  return { suite: "03_rls", cases } satisfies SuiteResult;
});
