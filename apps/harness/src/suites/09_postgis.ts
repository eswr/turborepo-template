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
  const { client } = yield* service(SupabaseAnon);

  const cases = yield* Effect.all([
    testCase(
      "geo radius search returns PlaceA",
      Effect.tryPromise({
        try: async () => {
        await client.auth.signInWithPassword({
          email: env("E2E_USER_A_EMAIL"),
          password: env("E2E_USER_A_PASSWORD")
        });

        const { data, error } = await client.rpc("search_places_within_radius", {
          p_lat: 12.9716,
          p_lon: 77.5946,
          p_radius_m: 2000
        });
        if (error) throw new Error(error.message);

        const rows = (data ?? []) as Array<{ name: string }>;
        if (!rows.some((r) => r.name === "PlaceA")) {
          throw new Error(`expected PlaceA in results, got ${JSON.stringify(rows)}`);
        }
        },
        catch: (e) => (e instanceof Error ? e : new Error(String(e)))
      })
    )
  ]);

  return { suite: "09_postgis", cases } satisfies SuiteResult;
});
