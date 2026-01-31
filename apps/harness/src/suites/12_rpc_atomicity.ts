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

export const suite12_rpc_atomicity = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const { client } = yield* service(SupabaseAnon);

  const cases = yield* Effect.all([
    testCase(
      "RPC inserts item and audit_log atomically",
      Effect.tryPromise({
        try: async () => {
          await client.auth.signInWithPassword({
            email: env("E2E_USER_A_EMAIL"),
            password: env("E2E_USER_A_PASSWORD"),
          });

          const title = `rpc-${Date.now()}`;
          const { data, error } = await client.rpc(
            "rpc_create_item_with_audit",
            {
              p_title: title,
              p_qty: 1,
              p_status: "open",
              p_tags: [],
              p_meta: { via: "rpc" },
              p_test_run_id: cfg.TEST_RUN_ID,
            },
          );
          if (error) throw new Error(error.message);

          const itemId = data as string;

          const it = await client
            .from("items")
            .select("id,title")
            .eq("id", itemId)
            .single();
          if (it.error) throw new Error(it.error.message);
          if (it.data.title !== title) throw new Error("item title mismatch");

          const audit = await client
            .from("audit_log")
            .select("id,entity,entity_id")
            .eq("test_run_id", cfg.TEST_RUN_ID)
            .eq("entity", "items")
            .eq("entity_id", itemId);
          if (audit.error) throw new Error(audit.error.message);
          if ((audit.data ?? []).length < 1)
            throw new Error("missing audit_log row");
        },
        catch: (e) => (e instanceof Error ? e : new Error(String(e))),
      }),
    ),
  ]);

  return { suite: "12_rpc_atomicity", cases } satisfies SuiteResult;
});
