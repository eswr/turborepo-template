import { Effect } from "effect";
import { PgDirect } from "../services/PgDirect";
import { AppConfig } from "../services/AppConfig";
import { service } from "../services/service";
import type { SuiteResult } from "../types";
import { testCase } from "./_util";
import { readSeedContext } from "./_seedContext";

export const suite11_explain = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const pg = yield* service(PgDirect);

  const cases = yield* Effect.all([
    testCase(
      "EXPLAIN plan references JSONB GIN index (best-effort)",
      pg.withClient(async (c) => {
        const { orgIds, userIds: users } = await readSeedContext(cfg.TEST_RUN_ID);

        // insert enough rows to encourage index usage
        await c.query("set local synchronous_commit = off");
        for (let i = 0; i < 400; i++) {
          await c.query(
            `insert into public.items(org_id,title,qty,status,tags,meta,test_run_id,created_by)
             values ($1,$2,1,'open','{}'::text[],$3,$4,$5)`,
            [
              orgIds.orgA,
              `plan-${cfg.TEST_RUN_ID}-${i}-${Date.now()}`,
              JSON.stringify({ priority: i % 2 === 0 ? "high" : "low" }),
              cfg.TEST_RUN_ID,
              users.uA
            ]
          );
        }

        const exp = await c.query(
          `explain (analyze, buffers, format text)
           select * from public.items
           where org_id = $1 and test_run_id = $2 and meta @> '{"priority":"high"}'::jsonb`,
          [orgIds.orgA, cfg.TEST_RUN_ID]
        );

        const txt = exp.rows.map((r: any) => r["QUERY PLAN"] as string).join("\n");

        // Planner choice is environment-dependent; validate that:
        // - query ran under EXPLAIN ANALYZE
        // - JSONB filter is present
        // - some index condition exists (tenant scoping)
        if (!txt.includes("meta @>")) {
          throw new Error(`expected JSONB filter in plan:\n${txt}`);
        }
        if (!txt.toLowerCase().includes("index") && !txt.toLowerCase().includes("bitmap")) {
          throw new Error(`expected some index/bitmap usage in plan:\n${txt}`);
        }

        // If we ever want to force GIN, we can tweak planner GUCs.
      })
    )
  ]);

  return { suite: "11_explain", cases } satisfies SuiteResult;
});
