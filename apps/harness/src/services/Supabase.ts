import { Context, Effect, Layer } from "effect";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { AppConfig } from "./AppConfig";
import { service } from "./service";

export type SupabaseAnon = { client: SupabaseClient };
export const SupabaseAnon = Context.GenericTag<SupabaseAnon>(
  "harness/SupabaseAnon",
);

export const SupabaseAnonLive = Layer.effect(
  SupabaseAnon,
  Effect.gen(function* () {
    const cfg = yield* service(AppConfig);
    const client = createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
      auth: { persistSession: false },
    });
    return { client };
  }),
);

export type SupabaseAdmin = { client: SupabaseClient };
export const SupabaseAdmin = Context.GenericTag<SupabaseAdmin>(
  "harness/SupabaseAdmin",
);

export const SupabaseAdminLive = Layer.effect(
  SupabaseAdmin,
  Effect.gen(function* () {
    const cfg = yield* service(AppConfig);
    const client = createClient(
      cfg.SUPABASE_URL,
      cfg.SUPABASE_SERVICE_ROLE_KEY,
      {
        auth: { persistSession: false },
      },
    );
    return { client };
  }),
);
