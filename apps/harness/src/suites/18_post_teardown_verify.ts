import { Effect } from "effect";
import { AppConfig } from "../services/AppConfig";
import { PgDirect } from "../services/PgDirect";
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

// Unlike suite13 (best-effort cleanup), this suite is meant to be the "assertion layer":
// if we can reach the DB, these checks must be true.
export const suite18_post_teardown_verify = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const pg = yield* service(PgDirect);
  const persistUsers = process.env.E2E_PERSIST_USERS === "1";

  const cases = yield* Effect.all([
    testCase(
      "post-teardown: verify TEST_RUN_ID rows are zero (DB direct)",
      pg.withClient(async (c) => {
        const tables = [
          "public.messages",
          "public.audit_log",
          "public.item_comments",
          "public.items",
          "public.docs",
          "public.places",
          "public.profiles",
          "public.orgs",
        ] as const;

        for (const t of tables) {
          const r = await c.query(
            `select count(*)::int as n from ${t} where test_run_id = $1`,
            [cfg.TEST_RUN_ID],
          );
          const n = r.rows?.[0]?.n ?? 0;
          if (n !== 0)
            throw new Error(
              `${t}: expected 0 rows for test_run_id=${cfg.TEST_RUN_ID}, got ${n}`,
            );
        }
      }),
    ),
    testCase(
      "post-teardown: verify auth.users deleted (DB direct by id/email)",
      persistUsers
        ? skipCase(
            "post-teardown: verify auth.users deleted (DB direct by id/email)",
            "E2E_PERSIST_USERS=1 (keeping static users)",
          )
        : Effect.tryPromise({
            try: async () => {
              const { userIds } = await readSeedContext(cfg.TEST_RUN_ID);
              const ids = [userIds.uA, userIds.aA, userIds.uB].filter(
                Boolean,
              ) as string[];

              const emails = [
                process.env.E2E_USER_A_EMAIL,
                process.env.E2E_ADMIN_A_EMAIL,
                process.env.E2E_USER_B_EMAIL,
              ]
                .filter(Boolean)
                .map((e) => String(e).toLowerCase());

              await Effect.runPromise(
                pg.withClient(async (c) => {
                  if (ids.length) {
                    const r = await c.query(
                      "select count(*)::int as n from auth.users where id = any($1::uuid[])",
                      [ids],
                    );
                    const n = r.rows?.[0]?.n ?? 0;
                    if (n !== 0)
                      throw new Error(
                        `auth.users: expected 0 users by id, got ${n}`,
                      );
                  }

                  if (emails.length) {
                    const r = await c.query(
                      "select count(*)::int as n from auth.users where lower(email) = any($1::text[])",
                      [emails],
                    );
                    const n = r.rows?.[0]?.n ?? 0;
                    if (n !== 0)
                      throw new Error(
                        `auth.users: expected 0 users by email, got ${n}`,
                      );
                  }
                }),
              );
            },
            catch: (e) => {
              // If the DB itself is offline, don't fail the whole run (parity with best-effort teardown).
              // But: if the DB is reachable, the assertions above should be strict.
              if (isOffline(e)) return undefined;
              return e instanceof Error ? e : new Error(String(e));
            },
          }),
    ),
  ]);

  return { suite: "18_post_teardown_verify", cases } satisfies SuiteResult;
});
