import { Effect } from "effect";
import { SupabaseAnon } from "../services/Supabase";
import { AppConfig } from "../services/AppConfig";
import { PgDirect } from "../services/PgDirect";
import { service } from "../services/service";
import type { SuiteResult } from "../types";
import { testCase } from "./_util";

const env = (k: string) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

export const suite05_jsonb = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const pg = yield* service(PgDirect);
  const { client } = yield* service(SupabaseAnon);

  const cases = yield* Effect.all([
    testCase(
      "insert + query by JSONB containment",
      Effect.tryPromise({
        try: async () => {
          await client.auth.signInWithPassword({
            email: env("E2E_USER_A_EMAIL"),
            password: env("E2E_USER_A_PASSWORD"),
          });

          const title = `jsonb-${Date.now()}`;
          const meta = { priority: "high", attrs: { source: "x" } };

          const ins = await client.from("items").insert({
            title,
            qty: 1,
            status: "open",
            tags: [],
            meta,
            test_run_id: cfg.TEST_RUN_ID,
          });
          if (ins.error) throw new Error(ins.error.message);

          const q = await client
            .from("items")
            .select("id,title,meta")
            .eq("test_run_id", cfg.TEST_RUN_ID)
            .contains("meta", { priority: "high" });

          if (q.error) throw new Error(q.error.message);
          const found = (q.data ?? []).some((r: any) => r.title === title);
          if (!found)
            throw new Error(
              "inserted JSONB row not found via containment query",
            );
        },
        catch: (e) => (e instanceof Error ? e : new Error(String(e))),
      }),
    ),
    testCase(
      "GIN index exists and is used for JSONB @> query (EXPLAIN)",
      pg.withClient(async (c) => {
        // sanity: expected index from migrations
        const idx = await c.query(
          "select indexname from pg_indexes where schemaname='public' and tablename='items' and indexname ilike '%meta%gin%'",
        );
        if ((idx.rows ?? []).length < 1) {
          throw new Error(
            "expected a GIN index on items.meta (indexname like %meta%gin%)",
          );
        }

        // Force planner away from seq scans (tables are tiny in tests).
        // SET LOCAL only applies within a transaction, so wrap EXPLAIN.
        await c.query("begin");
        try {
          await c.query("set local enable_seqscan = off");

          const explain = await c.query(
            `explain (format json) select id from public.items where test_run_id = $1 and meta @> $2::jsonb`,
            [cfg.TEST_RUN_ID, JSON.stringify({ priority: "high" })],
          );

          const plan =
            explain.rows?.[0]?.["QUERY PLAN"]?.[0] ?? explain.rows?.[0]?.[0];
          const text = JSON.stringify(plan);
          // Heuristic: we just want evidence of index usage (Bitmap Index Scan / Index Scan)
          if (!text.includes("Index Scan") && !text.includes("Bitmap")) {
            throw new Error(`expected index-based plan, got: ${text}`);
          }
        } finally {
          await c.query("rollback");
        }
      }),
    ),
  ]);

  return { suite: "05_jsonb", cases } satisfies SuiteResult;
});
