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

  const cases = yield* Effect.all([
    testCase(
      "create orgs",
      Effect.tryPromise(async () => {
        const { data, error } = await admin
          .from("orgs")
          .insert([
            { name: `orgA-${cfg.TEST_RUN_ID}`, test_run_id: cfg.TEST_RUN_ID },
            { name: `orgB-${cfg.TEST_RUN_ID}`, test_run_id: cfg.TEST_RUN_ID }
          ])
          .select("id,name")
          .order("name");
        if (error) throw new Error(error.message);
        if (!data || data.length < 2) throw new Error("org insert failed");

        // stash for later suites
        (globalThis as any).__ORG_IDS__ = {
          orgA: data[0].name.includes("orgA") ? data[0].id : data[1].id,
          orgB: data[0].name.includes("orgB") ? data[0].id : data[1].id
        };
      })
    ),
    testCase(
      "create auth users",
      Effect.tryPromise(async () => {
        const mk = async (email: string, password: string) => {
          const { data, error } = await admin.auth.admin.createUser({
            email,
            password,
            email_confirm: true
          });
          if (error) throw new Error(error.message);
          if (!data.user) throw new Error("no user");
          return data.user.id;
        };

        const uA = await mk(must("E2E_USER_A_EMAIL"), must("E2E_USER_A_PASSWORD"));
        const aA = await mk(must("E2E_ADMIN_A_EMAIL"), must("E2E_ADMIN_A_PASSWORD"));
        const uB = await mk(must("E2E_USER_B_EMAIL"), must("E2E_USER_B_PASSWORD"));

        (globalThis as any).__USER_IDS__ = { uA, aA, uB };
      })
    ),
    testCase(
      "insert profiles",
      Effect.tryPromise(async () => {
        const orgIds = (globalThis as any).__ORG_IDS__;
        const users = (globalThis as any).__USER_IDS__;
        const { error } = await admin.from("profiles").insert([
          {
            user_id: users.uA,
            org_id: orgIds.orgA,
            role: "member",
            test_run_id: cfg.TEST_RUN_ID
          },
          {
            user_id: users.aA,
            org_id: orgIds.orgA,
            role: "admin",
            test_run_id: cfg.TEST_RUN_ID
          },
          {
            user_id: users.uB,
            org_id: orgIds.orgB,
            role: "member",
            test_run_id: cfg.TEST_RUN_ID
          }
        ]);
        if (error) throw new Error(error.message);
      })
    )
  ]);

  return { suite: "02_seed", cases } satisfies SuiteResult;
});
