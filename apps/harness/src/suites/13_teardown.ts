import { Effect } from "effect";
import { AppConfig } from "../services/AppConfig";
import { SupabaseAdmin } from "../services/Supabase";
import { service } from "../services/service";
import { readSeedContext } from "./_seedContext";
import type { SuiteResult } from "../types";
import { skipCase, testCase } from "./_util";

const isOffline = (e: unknown) => {
  const msg = e instanceof Error ? `${e.message}\n${e.stack ?? ""}` : String(e);
  return (
    msg.includes("Unable to connect") ||
    msg.includes("fetch failed") ||
    msg.includes("ECONN")
  );
};

const tryP = <T>(fn: () => Promise<T>) =>
  Effect.tryPromise({
    try: async () => {
      try {
        return await fn();
      } catch (e) {
        // Teardown is best-effort; if Supabase is offline, don't fail the entire run.
        if (isOffline(e)) return undefined as any as T;
        throw e;
      }
    },
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });

export const suite13_teardown = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const { client: admin } = yield* service(SupabaseAdmin);
  const persistUsers = process.env.E2E_PERSIST_USERS === "1";

  const cases = yield* Effect.all([
    testCase(
      "teardown: delete messages",
      tryP(async () => {
        const { error } = await admin
          .from("messages")
          .delete()
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (error) throw new Error(error.message);
      }),
    ),
    testCase(
      "teardown: delete audit_log",
      tryP(async () => {
        const { error } = await admin
          .from("audit_log")
          .delete()
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (error) throw new Error(error.message);
      }),
    ),
    testCase(
      "teardown: delete item_comments",
      tryP(async () => {
        const { error } = await admin
          .from("item_comments")
          .delete()
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (error) throw new Error(error.message);
      }),
    ),
    testCase(
      "teardown: delete items",
      tryP(async () => {
        const { error } = await admin
          .from("items")
          .delete()
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (error) throw new Error(error.message);
      }),
    ),
    testCase(
      "teardown: delete docs",
      tryP(async () => {
        const { error } = await admin
          .from("docs")
          .delete()
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (error) throw new Error(error.message);
      }),
    ),
    testCase(
      "teardown: delete places",
      tryP(async () => {
        const { error } = await admin
          .from("places")
          .delete()
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (error) throw new Error(error.message);
      }),
    ),
    testCase(
      "teardown: delete profiles",
      tryP(async () => {
        const { error } = await admin
          .from("profiles")
          .delete()
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (error) throw new Error(error.message);
      }),
    ),
    testCase(
      "teardown: delete orgs",
      tryP(async () => {
        const { error } = await admin
          .from("orgs")
          .delete()
          .eq("test_run_id", cfg.TEST_RUN_ID);
        if (error) throw new Error(error.message);
      }),
    ),
    testCase(
      "teardown: delete user-linked rows (by user ids)",
      tryP(async () => {
        const { userIds } = await readSeedContext(cfg.TEST_RUN_ID);
        const ids = [userIds.uA, userIds.aA, userIds.uB].filter(Boolean);
        if (ids.length === 0) return;

        const tablesByCreatedBy = [
          "messages",
          "audit_log",
          "item_comments",
          "items",
          "docs",
          "places",
        ] as const;

        for (const t of tablesByCreatedBy) {
          const { error } = await admin.from(t).delete().in("created_by", ids);
          if (error) throw new Error(`${t}: ${error.message}`);
        }

        const { error: profilesError } = await admin
          .from("profiles")
          .delete()
          .in("user_id", ids);
        if (profilesError) throw new Error(profilesError.message);
      }),
    ),
    testCase(
      "teardown: delete playlists (by user ids)",
      tryP(async () => {
        const { userIds } = await readSeedContext(cfg.TEST_RUN_ID);
        const ids = [userIds.uA, userIds.aA, userIds.uB].filter(Boolean);
        if (ids.length === 0) return;

        const { error: tracksError } = await admin
          .from("playlist_tracks")
          .delete()
          .in("added_by", ids);
        if (tracksError) throw new Error(tracksError.message);

        const { error: playlistsError } = await admin
          .from("playlists")
          .delete()
          .in("created_by", ids);
        if (playlistsError) throw new Error(playlistsError.message);
      }),
    ),
    testCase(
      "teardown: delete auth users",
      persistUsers
        ? skipCase(
            "teardown: delete auth users",
            "E2E_PERSIST_USERS=1 (keeping static users)",
          )
        : tryP(async () => {
            // Read ids from the seed context file (written by seed step)
            const { userIds } = await readSeedContext(cfg.TEST_RUN_ID);
            const ids = [userIds.uA, userIds.aA, userIds.uB].filter(Boolean);

            for (const id of ids) {
              const { error } = await admin.auth.admin.deleteUser(id);
              if (error) throw new Error(error.message);
            }
          }),
    ),
    testCase(
      "teardown: verify TEST_RUN_ID rows are gone (tables)",
      tryP(async () => {
        const tables = [
          "messages",
          "audit_log",
          "item_comments",
          "items",
          "docs",
          "places",
          "profiles",
          "orgs",
        ] as const;

        for (const t of tables) {
          const { count, error } = await admin
            .from(t)
            .select("id", { head: true, count: "exact" })
            .eq("test_run_id", cfg.TEST_RUN_ID);
          if (error) throw new Error(`${t}: ${error.message}`);
          if ((count ?? 0) !== 0)
            throw new Error(`${t}: expected 0 rows, got ${count}`);
        }
      }),
    ),
    testCase(
      "teardown: verify auth users deleted",
      persistUsers
        ? skipCase(
            "teardown: verify auth users deleted",
            "E2E_PERSIST_USERS=1 (keeping static users)",
          )
        : tryP(async () => {
            const { userIds } = await readSeedContext(cfg.TEST_RUN_ID);
            const ids = [userIds.uA, userIds.aA, userIds.uB].filter(Boolean);

            for (const id of ids) {
              // supabase-js supports getUserById on admin in most versions; fall back to listUsers search.
              const anyAdmin: any = admin.auth.admin as any;
              if (typeof anyAdmin.getUserById === "function") {
                const { data, error } = await anyAdmin.getUserById(id);
                if (error) {
                  // treat as deleted if not found
                  continue;
                }
                if (data?.user) throw new Error(`user still exists: ${id}`);
              } else {
                const { data, error } = await admin.auth.admin.listUsers({
                  page: 1,
                  perPage: 200,
                });
                if (error) throw new Error(error.message);
                if (data.users.some((u: any) => u.id === id))
                  throw new Error(`user still exists: ${id}`);
              }
            }
          }),
    ),
    testCase(
      "teardown: verify auth users deleted by email",
      persistUsers
        ? skipCase(
            "teardown: verify auth users deleted by email",
            "E2E_PERSIST_USERS=1 (keeping static users)",
          )
        : tryP(async () => {
            const emails = [
              process.env.E2E_USER_A_EMAIL,
              process.env.E2E_ADMIN_A_EMAIL,
              process.env.E2E_USER_B_EMAIL,
            ].filter(Boolean) as string[];

            const target = new Set(emails.map((e) => e.toLowerCase()));

            // Scan first 3 pages (should be enough for local)
            for (let page = 1; page <= 3; page++) {
              const { data, error } = await admin.auth.admin.listUsers({
                page,
                perPage: 200,
              });
              if (error) throw new Error(error.message);
              for (const u of data.users) {
                const em = (u.email ?? "").toLowerCase();
                if (target.has(em))
                  throw new Error(`user still exists by email: ${em}`);
              }
              if (!data.nextPage) break;
            }
          }),
    ),
    testCase(
      "teardown: keep seed context file (for debugging)",
      tryP(async () => {
        // Intentionally do nothing. Keeping this file avoids races and helps debugging.
      }),
    ),
  ]);

  return { suite: "13_teardown", cases } satisfies SuiteResult;
});
