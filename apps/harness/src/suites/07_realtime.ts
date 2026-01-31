import { Duration, Effect } from "effect";
import { SupabaseAnon, SupabaseAdmin } from "../services/Supabase";
import { AppConfig } from "../services/AppConfig";
import { service } from "../services/service";
import type { SuiteResult, TestCaseResult } from "../types";
import { readSeedContext } from "./_seedContext";

const env = (k: string) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

const toErrorText = (e: unknown) => {
  if (e instanceof Error) return `${e.name}: ${e.message}\n${e.stack ?? ""}`;
  if (typeof e === "object") return JSON.stringify(e);
  return String(e);
};

// Realtime is inherently timing sensitive.
// Policy:
// - default: REALTIME_MODE=required => failures fail the run
// - REALTIME_MODE=quarantine => timeout/subscribe failures are marked as skip
export const suite07_realtime = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const { client } = yield* service(SupabaseAnon);
  const { client: admin } = yield* service(SupabaseAdmin);

  const mode = process.env.REALTIME_MODE ?? "required";

  const eff = Effect.tryPromise({
    try: async () => {
      const { orgIds, userIds: users } = await readSeedContext(cfg.TEST_RUN_ID);

      await client.auth.signInWithPassword({
        email: env("E2E_USER_A_EMAIL"),
        password: env("E2E_USER_A_PASSWORD"),
      });

      const expectedBody = `rt-own-${cfg.TEST_RUN_ID}-${Date.now()}`;

      const statusLog: Array<{ t: number; s: string }> = [];
      let attempts = 0;

      const attemptOnce = async () => {
        attempts++;
        let gotOwn = false;
        let gotOther = false;

        let resolveOwn: (() => void) | null = null;
        const ownP = new Promise<void>((resolve) => {
          resolveOwn = resolve;
        });

        const ch = client
          .channel(`rt-${cfg.TEST_RUN_ID}-${Date.now()}`)
          .on(
            "postgres_changes",
            {
              event: "INSERT",
              schema: "public",
              table: "messages",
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
            45_000,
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
              reject(new Error(`realtime subscribe failed: ${status}`));
            }
          });
        });

        // allow server-side filters to fully apply
        await new Promise((r) => setTimeout(r, 1200));

        // Insert orgA message via admin for determinism.
        {
          const { error } = await admin.from("messages").insert({
            org_id: orgIds.orgA,
            body: expectedBody,
            test_run_id: cfg.TEST_RUN_ID,
            created_by: users.uA,
          });
          if (error) throw new Error(error.message);
        }

        // Insert orgB message via admin (should never be delivered to userA subscription)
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
              () => reject(new Error("timeout waiting for realtime event")),
              45_000,
            ),
          ),
        ]);

        await client.removeChannel(ch);

        if (!gotOwn) throw new Error("did not receive own-org realtime event");
        if (gotOther)
          throw new Error("received other-org realtime event (RLS leak)");
      };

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

      return { attempts, statusLog };
    },
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });

  const name = "receives realtime INSERT for own org and not for other org";

  const realtimeCase: Effect.Effect<TestCaseResult> = Effect.timed(
    Effect.either(eff),
  ).pipe(
    Effect.map(([d, either]) => {
      const durationMs = Number(Duration.toMillis(d));
      if (either._tag === "Right") {
        return {
          name,
          status: "pass",
          durationMs,
          meta: (either as any).right,
        } satisfies TestCaseResult;
      }

      const err: unknown = (either as any).left;
      const errorText = toErrorText(err);
      const meta = { mode, error: errorText };

      if (
        mode === "quarantine" &&
        (errorText.includes("timeout") || errorText.includes("subscribe"))
      ) {
        return {
          name,
          status: "skip",
          durationMs,
          error: "realtime quarantined",
          meta,
        } satisfies TestCaseResult;
      }

      return {
        name,
        status: "fail",
        durationMs,
        error: errorText,
        meta,
      } satisfies TestCaseResult;
    }),
  );

  const cases = yield* Effect.all([realtimeCase]);

  return { suite: "07_realtime", cases } satisfies SuiteResult;
});
