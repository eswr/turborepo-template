import { Effect } from "effect";
import { SupabaseAnon, SupabaseAdmin } from "../services/Supabase";
import { AppConfig } from "../services/AppConfig";
import { service } from "../services/service";
import type { SuiteResult } from "../types";
import { testCase } from "./_util";

const env = (k: string) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

export const suite07_realtime = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const { client } = yield* service(SupabaseAnon);
  const { client: admin } = yield* service(SupabaseAdmin);

  const cases = yield* Effect.all([
    testCase(
      "receives realtime INSERT for own org and not for other org",
      Effect.tryPromise({
        try: async () => {
        const orgIds = (globalThis as any).__ORG_IDS__;
        const users = (globalThis as any).__USER_IDS__;
        if (!orgIds || !users) throw new Error("seed globals missing");

        await client.auth.signInWithPassword({
          email: env("E2E_USER_A_EMAIL"),
          password: env("E2E_USER_A_PASSWORD")
        });

        let gotOwn = false;
        let gotOther = false;

        const ch = client
          .channel(`rt-${Date.now()}`)
          .on(
            "postgres_changes",
            { event: "INSERT", schema: "public", table: "messages" },
            (payload) => {
              const row: any = payload.new;
              if (row?.org_id === orgIds.orgA && row?.test_run_id === cfg.TEST_RUN_ID) gotOwn = true;
              if (row?.org_id === orgIds.orgB && row?.test_run_id === cfg.TEST_RUN_ID) gotOther = true;
            }
          );

        await new Promise<void>((resolve, reject) => {
          const t = setTimeout(() => reject(new Error("realtime subscribe timeout")), 15000);
          ch.subscribe((status) => {
            if (status === "SUBSCRIBED") {
              clearTimeout(t);
              resolve();
            }
          });
        });

        // Insert orgA message via the user client
        {
          const { error } = await client.from("messages").insert({
            body: `hello-${Date.now()}`,
            test_run_id: cfg.TEST_RUN_ID
          });
          if (error) throw new Error(error.message);
        }

        // Insert orgB message via admin (should be filtered out by RLS for userA)
        {
          const { error } = await admin.from("messages").insert({
            org_id: orgIds.orgB,
            body: `other-${Date.now()}`,
            test_run_id: cfg.TEST_RUN_ID,
            created_by: users.uB
          });
          if (error) throw new Error(error.message);
        }

        await new Promise((r) => setTimeout(r, 3000));
        await client.removeChannel(ch);

        if (!gotOwn) throw new Error("did not receive own-org realtime event");
        if (gotOther) throw new Error("received other-org realtime event (RLS leak)");
        },
        catch: (e) => (e instanceof Error ? e : new Error(String(e)))
      })
    )
  ]);

  return { suite: "07_realtime", cases } satisfies SuiteResult;
});
