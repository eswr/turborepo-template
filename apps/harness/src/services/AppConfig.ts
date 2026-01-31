import { Context, Effect, Layer } from "effect";
import { z } from "zod";

const EnvSchema = z.object({
  TEST_RUN_ID: z.string().min(1),
  SUPABASE_URL: z.string().url(),
  SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  DATABASE_URL: z.string().min(1),
});

export type AppConfig = z.infer<typeof EnvSchema>;

export const AppConfig = Context.GenericTag<AppConfig>("harness/AppConfig");

export const AppConfigLive = Layer.effect(
  AppConfig,
  Effect.sync(() => {
    const parsed = EnvSchema.safeParse(process.env);
    if (!parsed.success) {
      throw new Error(parsed.error.message);
    }
    return parsed.data;
  }),
);
