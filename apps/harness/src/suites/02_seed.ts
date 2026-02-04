import { Effect } from "effect";
import { AppConfig } from "../services/AppConfig";
import { SupabaseAdmin } from "../services/Supabase";
import { service } from "../services/service";
import type { SuiteResult } from "../types";
import { testCase } from "./_util";

// Creates:
// - orgA, orgB
// - userA (member orgA), adminA (admin orgA), userB (member orgB)
// - baseline items/docs/places/messages
//
// NOTE: uses service-role; never used in mobile.

const must = (k: string) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

export const suite02_seed = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const { client: admin } = yield* service(SupabaseAdmin);

  const tryP = <T>(fn: () => Promise<T>) =>
    Effect.tryPromise({
      try: fn,
      catch: (e) => (e instanceof Error ? e : new Error(String(e))),
    });

  const fmtSupabaseError = (error: unknown) => {
    if (!error || typeof error !== "object") return String(error);
    const err = error as { message?: string; details?: string; hint?: string };
    return [err.message, err.details, err.hint].filter(Boolean).join(" | ");
  };

  const findUserIdByEmail = async (email: string) => {
    const target = email.toLowerCase();
    let page = 1;
    while (true) {
      const { data, error } = await admin.auth.admin.listUsers({
        page,
        perPage: 200,
      });
      if (error) throw new Error(fmtSupabaseError(error));
      const hit = data.users.find((u) => u.email?.toLowerCase() === target);
      if (hit) return hit.id;
      if (!data.nextPage || data.nextPage <= page) break;
      page = data.nextPage;
    }
    return null;
  };

  const cases = yield* Effect.all([
    testCase(
      "create orgs",
      tryP(async () => {
        const { data, error } = await admin
          .from("orgs")
          .upsert(
            [
              { name: `orgA-${cfg.TEST_RUN_ID}`, test_run_id: cfg.TEST_RUN_ID },
              { name: `orgB-${cfg.TEST_RUN_ID}`, test_run_id: cfg.TEST_RUN_ID },
            ],
            { onConflict: "test_run_id,name" },
          )
          .select("id,name")
          .order("name");
        if (error) throw new Error(fmtSupabaseError(error));
        if (!data || data.length < 2) throw new Error("org insert failed");

        // stash for later suites
        (globalThis as any).__ORG_IDS__ = {
          orgA: data[0].name.includes("orgA") ? data[0].id : data[1].id,
          orgB: data[0].name.includes("orgB") ? data[0].id : data[1].id,
        };
      }),
    ),
    testCase(
      "create auth users",
      tryP(async () => {
        const mk = async (email: string, password: string) => {
          const { data, error } = await admin.auth.admin.createUser({
            email,
            password,
            email_confirm: true,
          });
          if (error) {
            const existingId = await findUserIdByEmail(email);
            if (existingId) {
              // Ensure credentials match expected env (important after teardown/reseed loops)
              const upd = await admin.auth.admin.updateUserById(existingId, {
                password,
                email_confirm: true,
              });
              if (upd.error) throw new Error(fmtSupabaseError(upd.error));
              return existingId;
            }
            throw new Error(fmtSupabaseError(error));
          }
          if (!data.user) throw new Error("no user");
          return data.user.id;
        };

        const uA = await mk(
          must("E2E_USER_A_EMAIL"),
          must("E2E_USER_A_PASSWORD"),
        );
        const aA = await mk(
          must("E2E_ADMIN_A_EMAIL"),
          must("E2E_ADMIN_A_PASSWORD"),
        );
        const uB = await mk(
          must("E2E_USER_B_EMAIL"),
          must("E2E_USER_B_PASSWORD"),
        );

        (globalThis as any).__USER_IDS__ = { uA, aA, uB };
      }),
    ),
    testCase(
      "insert profiles",
      tryP(async () => {
        const orgIds = (globalThis as any).__ORG_IDS__;
        const users = (globalThis as any).__USER_IDS__;
        const { error } = await admin.from("profiles").upsert(
          [
            {
              user_id: users.uA,
              org_id: orgIds.orgA,
              role: "member",
              test_run_id: cfg.TEST_RUN_ID,
            },
            {
              user_id: users.aA,
              org_id: orgIds.orgA,
              role: "admin",
              test_run_id: cfg.TEST_RUN_ID,
            },
            {
              user_id: users.uB,
              org_id: orgIds.orgB,
              role: "member",
              test_run_id: cfg.TEST_RUN_ID,
            },
          ],
          { onConflict: "user_id" },
        );
        if (error) throw new Error(fmtSupabaseError(error));
      }),
    ),
    testCase(
      "seed baseline rows (orgB marker, docs, places)",
      tryP(async () => {
        const orgIds = (globalThis as any).__ORG_IDS__;
        const users = (globalThis as any).__USER_IDS__;

        // Make seed idempotent: wipe baseline rows for this test_run_id, then reinsert.
        {
          const delDocs = await admin
            .from("docs")
            .delete()
            .eq("test_run_id", cfg.TEST_RUN_ID);
          if (delDocs.error) throw new Error(fmtSupabaseError(delDocs.error));

          const delPlaces = await admin
            .from("places")
            .delete()
            .eq("test_run_id", cfg.TEST_RUN_ID);
          if (delPlaces.error)
            throw new Error(fmtSupabaseError(delPlaces.error));

          // marker item is upserted below; other items are generated during tests.
        }

        // orgB-only marker item (idempotent via unique index)
        {
          const { error } = await admin.from("items").upsert(
            {
              org_id: orgIds.orgB,
              title: "ORG_B_MARKER",
              qty: 1,
              status: "open",
              tags: ["marker"],
              meta: { marker: true },
              test_run_id: cfg.TEST_RUN_ID,
              created_by: users.uB,
            },
            { onConflict: "org_id,title,test_run_id" },
          );
          if (error) throw new Error(fmtSupabaseError(error));
        }

        // docs for FTS ranking
        {
          const { error } = await admin.from("docs").insert([
            {
              org_id: orgIds.orgA,
              title: "Battery health report",
              body: "This doc mentions battery multiple times. battery battery.",
              test_run_id: cfg.TEST_RUN_ID,
              created_by: users.uA,
            },
            {
              org_id: orgIds.orgA,
              title: "Unrelated title",
              body: "battery",
              test_run_id: cfg.TEST_RUN_ID,
              created_by: users.uA,
            },
          ]);
          if (error) throw new Error(fmtSupabaseError(error));
        }

        // places for PostGIS
        {
          const { error } = await admin.from("places").insert([
            {
              org_id: orgIds.orgA,
              name: "PlaceA",
              lat: 12.9716,
              lon: 77.5946,
              test_run_id: cfg.TEST_RUN_ID,
              created_by: users.uA,
            },
            {
              org_id: orgIds.orgA,
              name: "PlaceFar",
              lat: 28.6139,
              lon: 77.209,
              test_run_id: cfg.TEST_RUN_ID,
              created_by: users.uA,
            },
          ]);
          if (error) throw new Error(fmtSupabaseError(error));
        }
      }),
    ),
    testCase(
      "write seed context file",
      tryP(async () => {
        const fs = await import("node:fs/promises");
        await fs.mkdir("reports", { recursive: true });

        const orgIds = (globalThis as any).__ORG_IDS__;
        const userIds = (globalThis as any).__USER_IDS__;
        if (!orgIds || !userIds) throw new Error("seed globals missing");

        const persistUsers = process.env.E2E_PERSIST_USERS === "1";

        await Bun.write(
          `reports/seed-${cfg.TEST_RUN_ID}.json`,
          JSON.stringify({ orgIds, userIds, persistUsers }, null, 2),
        );
      }),
    ),
  ]);

  return { suite: "02_seed", cases } satisfies SuiteResult;
});
