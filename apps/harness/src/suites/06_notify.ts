import { Effect } from "effect";
import { PgDirect } from "../services/PgDirect";
import { AppConfig } from "../services/AppConfig";
import { service } from "../services/service";
import type { SuiteResult } from "../types";
import { testCase } from "./_util";

export const suite06_notify = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const pg = yield* service(PgDirect);

  const cases = yield* Effect.all([
    testCase(
      "LISTEN/NOTIFY receives items_changed payload",
      pg.withClient(async (c) => {
        // Use postgres role connection; RLS doesn't matter.
        const orgIds = (globalThis as any).__ORG_IDS__;
        const users = (globalThis as any).__USER_IDS__;
        if (!orgIds || !users) throw new Error("seed globals missing");

        await c.query("listen items_changed");

        const payloadP = new Promise<string>((resolve, reject) => {
          const t = setTimeout(() => reject(new Error("timed out waiting for notify")), 5000);
          c.once("notification", (m: any) => {
            clearTimeout(t);
            resolve(String(m.payload ?? ""));
          });
        });

        await c.query(
          `insert into public.items(org_id,title,qty,status,tags,meta,test_run_id,created_by)
           values ($1,$2,1,'open','{}'::text[],'{}'::jsonb,$3,$4)`,
          [orgIds.orgA, `notify-${Date.now()}`, cfg.TEST_RUN_ID, users.uA]
        );

        const payload = await payloadP;
        if (!payload.includes(cfg.TEST_RUN_ID)) {
          throw new Error(`notify payload did not include test_run_id: ${payload}`);
        }
      })
    )
  ]);

  return { suite: "06_notify", cases } satisfies SuiteResult;
});
