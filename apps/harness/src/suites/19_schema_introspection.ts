import { Effect } from "effect";
import { PgDirect } from "../services/PgDirect";
import { service } from "../services/service";
import type { SuiteResult } from "../types";
import { testCase } from "./_util";

// DB-direct schema checks. These should catch accidental migration regressions.
export const suite19_schema_introspection = Effect.gen(function* () {
  const pg = yield* service(PgDirect);

  const cases = yield* Effect.all([
    testCase(
      "RLS enabled on core tables",
      pg.withClient(async (c) => {
        const tables = ["items", "docs", "places", "messages"] as const;
        for (const t of tables) {
          const r = await c.query(
            "select relrowsecurity as rls from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relname=$1",
            [t],
          );
          const rls = r.rows?.[0]?.rls;
          if (rls !== true)
            throw new Error(`expected RLS enabled for public.${t}`);
        }
      }),
    ),
    testCase(
      "Policies exist on core tables",
      pg.withClient(async (c) => {
        const tables = ["items", "docs", "places", "messages"] as const;
        for (const t of tables) {
          const r = await c.query(
            "select count(*)::int as n from pg_policies where schemaname='public' and tablename=$1",
            [t],
          );
          const n = r.rows?.[0]?.n ?? 0;
          if (n < 1) throw new Error(`expected >=1 RLS policy on public.${t}`);
        }
      }),
    ),
    testCase(
      "Expected indexes exist (GIN/GiST/unique)",
      pg.withClient(async (c) => {
        const idx = async (name: string) => {
          const r = await c.query(
            "select 1 from pg_indexes where schemaname='public' and indexname=$1",
            [name],
          );
          if ((r.rows ?? []).length < 1)
            throw new Error(`missing index: ${name}`);
        };

        await idx("items_meta_gin_idx");
        await idx("docs_search_tsv_gin_idx");
        await idx("places_geog_gist_idx");
        await idx("items_unique_title_per_org_test");
      }),
    ),
    testCase(
      "Realtime publication includes messages",
      pg.withClient(async (c) => {
        const r = await c.query(
          "select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='messages'",
        );
        if ((r.rows ?? []).length < 1) {
          throw new Error(
            "expected public.messages in publication supabase_realtime",
          );
        }
      }),
    ),
  ]);

  return { suite: "19_schema_introspection", cases } satisfies SuiteResult;
});
