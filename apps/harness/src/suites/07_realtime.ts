import { Effect } from "effect";
import { SupabaseAnon, SupabaseAdmin } from "../services/Supabase";
import { AppConfig } from "../services/AppConfig";
import { service } from "../services/service";
import type { SuiteResult } from "../types";
import { testCase } from "./_util";
import { readSeedContext } from "./_seedContext";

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
          const { orgIds, userIds: users } = await readSeedContext(
            cfg.TEST_RUN_ID,
          );

          await client.auth.signInWithPassword({
            email: env("E2E_USER_A_EMAIL"),
            password: env("E2E_USER_A_PASSWORD"),
          });

          // Make this deterministic by waiting for a specific inserted body.
          const expectedBody = `rt-own-${cfg.TEST_RUN_ID}-${Date.now()}`;

          const attemptOnce = async () => {
            let gotOwn = false;
            let gotOther = false;

            let resolveOwn: (() => void) | null = null;
            const ownP = new Promise<void>((resolve) => {
              resolveOwn = resolve;
            });

            const statusLog: Array<{ t: number; s: string }> = [];

            const ch = client
              .channel(`rt-${cfg.TEST_RUN_ID}-${Date.now()}`)
              .on(
                "postgres_changes",
                {
                  event: "INSERT",
                  schema: "public",
                  table: "messages",
                  // reduce noise + make timing more deterministic
                  filter: `org_id=eq.${orgIds.orgA}`,
                },
                (payload) => {
                  const row: any = payload.new;
                  if (
                    row?.org_id === orgIds.orgA &&
                    row?.test_run_id === cfg.TEST_RUN_ID &&
                    row?.body === expectedBody
                  ) {
                    gotOwn = true;
                    resolveOwn?.();
                  }
                },
              )
              .on(
                "postgres_changes",
                {
                  event: "INSERT",
                  schema: "public",
                  table: "messages",
                  filter: `org_id=eq.${orgIds.orgB}`,
                },
                (payload) => {
                  const row: any = payload.new;
                  if (row?.test_run_id === cfg.TEST_RUN_ID) gotOther = true;
                },
              );

            await new Promise<void>((resolve, reject) => {
              const t = setTimeout(
                () => reject(new Error("realtime subscribe timeout")),
                45000,
              );
              ch.subscribe((status) => {
                statusLog.push({ t: Date.now(), s: String(status) });
                if (status === "SUBSCRIBED") {
                  clearTimeout(t);
                  resolve();
                }
                if (
                  status === "CHANNEL_ERROR" ||
                  status === "TIMED_OUT" ||
                  status === "CLOSED"
                ) {
                  clearTimeout(t);
                  reject(
                    new Error(
                      `realtime subscribe failed: ${status}; statusLog=${JSON.stringify(statusLog)}`,
                    ),
                  );
                }
              });
            });

            // allow server-side filters to fully apply
            await new Promise((r) => setTimeout(r, 1200));

            // Insert orgA message via admin for determinism (RLS visibility is determined on subscribe)
            {
              const { error } = await admin.from("messages").insert({
                org_id: orgIds.orgA,
                body: expectedBody,
                test_run_id: cfg.TEST_RUN_ID,
                created_by: users.uA,
              });
              if (error) throw new Error(error.message);
            }

            // Insert orgB message via admin (should be filtered out by RLS for userA)
            {
              const { error } = await admin.from("messages").insert({
                org_id: orgIds.orgB,
                body: `other-${Date.now()}`,
                test_run_id: cfg.TEST_RUN_ID,
                created_by: users.uB,
              });
              if (error) throw new Error(error.message);
            }

            await Promise.race([
              ownP,
              new Promise<void>((_, reject) =>
                setTimeout(
                  () =>
                    reject(
                      new Error(
                        `timeout waiting for realtime event; statusLog=${JSON.stringify(statusLog)}`,
                      ),
                    ),
                  45000,
                ),
              ),
            ]);

            await client.removeChannel(ch);

            if (!gotOwn)
              throw new Error("did not receive own-org realtime event");
            if (gotOther)
              throw new Error("received other-org realtime event (RLS leak)");
          };

          // Retry once for known realtime flakiness.
          try {
            await attemptOnce();
          } catch (e) {
            const msg = e instanceof Error ? e.message : String(e);
            if (msg.includes("timeout") || msg.includes("subscribe")) {
              await new Promise((r) => setTimeout(r, 1500));
              await attemptOnce();
            } else {
              throw e;
            }
          }
        },
        catch: (e) => (e instanceof Error ? e : new Error(String(e))),
      }),
    ),
  ]);

  return { suite: "07_realtime", cases } satisfies SuiteResult;
});
