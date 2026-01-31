import { Effect } from "effect";
import { PgDirect } from "../services/PgDirect";
import { AppConfig } from "../services/AppConfig";
import { service } from "../services/service";
import type { SuiteResult } from "../types";
import { testCase } from "./_util";

export const suite11_explain = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const pg = yield* service(PgDirect);

  const cases = yield* Effect.all([
    testCase(
      "EXPLAIN plan references JSONB GIN index (best-effort)",
      pg.withClient(async (c) => {
        const orgIds = (globalThis as any).__ORG_IDS__;
        const users = (globalThis as any).__USER_IDS__;
        if (!orgIds || !users) throw new Error("seed globals missing");

        // insert enough rows to encourage index usage
        const rows: any[] = [];
        for (let i = 0; i < 200; i++) {
          rows.push({
            org_id: orgIds.orgA,
            title: `plan-${cfg.TEST_RUN_ID}-${i}-${Date.now()}`,
            qty: 1,
            status: "open",
            tags: [],
            meta: { priority: i % 2 === 0 ? "high" : "low" },
            test_run_id: cfg.TEST_RUN_ID,
            created_by: users.uA
          });
        }
        await c.query("set local synchronous_commit = off");
        // bulk insert via jsonb
        await c.query(
          `insert into public.items(org_id,title,qty,status,tags,meta,test_run_id,created_by)
           select (r->>'org_id')::uuid, r->>'title', (r->>'qty')::int, (r->>'status')::item_status,
                  (r->'tags')::jsonb::text[], (r->'meta')::jsonb, r->>'test_run_id', (r->>'created_by')::uuid
           from jsonb_array_elements($1::jsonb) as r`,
          [JSON.stringify(rows)]
        );

        const exp = await c.query(
          `explain (analyze, buffers, format text)
           select * from public.items
           where org_id = $1 and test_run_id = $2 and meta @> '{"priority":"high"}'::jsonb`,
          [orgIds.orgA, cfg.TEST_RUN_ID]
        );

        const txt = exp.rows.map((r: any) => r["QUERY PLAN"] as string).join("\n");
        // best-effort: planner can choose seq scan; don't fail hard if it doesn't
        if (!txt.includes("items_meta_gin_idx") && !txt.toLowerCase().includes("bitmap")) {
          throw new Error(`plan did not show expected index usage hint:\n${txt}`);
        }
      })
    )
  ]);

  return { suite: "11_explain", cases } satisfies SuiteResult;
});
