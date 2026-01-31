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

export const suite09_postgis = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const { client } = yield* service(SupabaseAnon);

  const cases = yield* Effect.all([
    testCase(
      "geo radius search returns PlaceA (and excludes far place)",
      Effect.tryPromise({
        try: async () => {
          await client.auth.signInWithPassword({
            email: env("E2E_USER_A_EMAIL"),
            password: env("E2E_USER_A_PASSWORD"),
          });

          // Preflight: ensure seed baseline exists
          {
            const pre = await client
              .from("places")
              .select("id", { count: "exact" })
              .eq("test_run_id", cfg.TEST_RUN_ID);
            if (pre.error) throw new Error(pre.error.message);
            if ((pre.count ?? 0) < 2) {
              throw new Error(
                `seed missing: expected >=2 places for ${cfg.TEST_RUN_ID}, got ${pre.count}`,
              );
            }
          }

          const { data, error } = await client.rpc(
            "search_places_within_radius",
            {
              p_lat: 12.9716,
              p_lon: 77.5946,
              p_radius_m: 2000,
            },
          );
          if (error) throw new Error(error.message);

          const rows = (data ?? []) as Array<{ name: string }>;
          const names = rows.map((r) => r.name);
          if (!names.includes("PlaceA")) {
            throw new Error(
              `expected PlaceA in results, got ${JSON.stringify(rows)}`,
            );
          }
          if (names.includes("PlaceFar")) {
            throw new Error(
              `expected PlaceFar to be excluded within 2km, got ${JSON.stringify(rows)}`,
            );
          }
        },
        catch: (e) => (e instanceof Error ? e : new Error(String(e))),
      }),
    ),
  ]);

  return { suite: "09_postgis", cases } satisfies SuiteResult;
});
