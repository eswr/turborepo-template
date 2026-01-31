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

// Negative-path atomicity: force a constraint failure inside the RPC and verify no audit row is created.
export const suite14_rpc_rollback = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const { client } = yield* service(SupabaseAnon);

  const cases = yield* Effect.all([
    testCase(
      "RPC failure does not create audit_log",
      tryP(async () => {
        await client.auth.signInWithPassword({
          email: env("E2E_USER_A_EMAIL"),
          password: env("E2E_USER_A_PASSWORD"),
        });

        const title = `rpc-bad-${Date.now()}`;

        // This should fail because qty must be > 0
        const bad = await client.rpc("rpc_create_item_with_audit", {
          p_title: title,
          p_qty: 0,
          p_status: "open",
          p_tags: [],
          p_meta: { via: "rpc" },
          p_test_run_id: cfg.TEST_RUN_ID,
        });

        if (!bad.error) throw new Error("expected RPC to fail, got success");

        // Verify no audit row for that title (details.title)
        const q = await client
          .from("audit_log")
          .select("id,details")
          .eq("test_run_id", cfg.TEST_RUN_ID)
          .eq("entity", "items")
          .contains("details", { title });

        if (q.error) throw new Error(q.error.message);
        if ((q.data ?? []).length !== 0) {
          throw new Error("expected 0 audit rows for failed RPC");
        }
      }),
    ),
  ]);

  return { suite: "14_rpc_rollback", cases } satisfies SuiteResult;
});
