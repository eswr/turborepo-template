import { Effect } from "effect";
import { AppConfig } from "../services/AppConfig";
import { SupabaseAdmin } from "../services/Supabase";
import { service } from "../services/service";
import { readSeedContext } from "./_seedContext";
import type { SuiteResult } from "../types";
import { testCase } from "./_util";

const tryP = <T>(fn: () => Promise<T>) =>
  Effect.tryPromise({
    try: fn,
    catch: (e) => (e instanceof Error ? e : new Error(String(e)))
  });

export const suite13_teardown = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const { client: admin } = yield* service(SupabaseAdmin);

  const cases = yield* Effect.all([
    testCase(
      "teardown: delete messages",
      tryP(async () => {
        const { error } = await admin
          .from("messages")
          .delete()
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (error) throw new Error(error.message);
      })
    ),
    testCase(
      "teardown: delete audit_log",
      tryP(async () => {
        const { error } = await admin
          .from("audit_log")
          .delete()
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (error) throw new Error(error.message);
      })
    ),
    testCase(
      "teardown: delete items",
      tryP(async () => {
        const { error } = await admin
          .from("items")
          .delete()
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (error) throw new Error(error.message);
      })
    ),
    testCase(
      "teardown: delete docs",
      tryP(async () => {
        const { error } = await admin
          .from("docs")
          .delete()
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (error) throw new Error(error.message);
      })
    ),
    testCase(
      "teardown: delete places",
      tryP(async () => {
        const { error } = await admin
          .from("places")
          .delete()
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (error) throw new Error(error.message);
      })
    ),
    testCase(
      "teardown: delete profiles",
      tryP(async () => {
        const { error } = await admin
          .from("profiles")
          .delete()
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (error) throw new Error(error.message);
      })
    ),
    testCase(
      "teardown: delete orgs",
      tryP(async () => {
        const { error } = await admin
          .from("orgs")
          .delete()
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (error) throw new Error(error.message);
      })
    ),
    testCase(
      "teardown: delete auth users",
      tryP(async () => {
        // Read ids from the seed context file (written by seed step)
        const { userIds } = await readSeedContext(cfg.TEST_RUN_ID);
        const ids = [userIds.uA, userIds.aA, userIds.uB].filter(Boolean);

        for (const id of ids) {
          const { error } = await admin.auth.admin.deleteUser(id);
          if (error) throw new Error(error.message);
        }
      })
    )
  ]);

  return { suite: "13_teardown", cases } satisfies SuiteResult;
});
