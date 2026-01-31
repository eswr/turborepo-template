import { Effect } from "effect";
import { PgDirect } from "../services/PgDirect";
import type { SuiteResult } from "../types";
import { service } from "../services/service";
import { testCase } from "./_util";
import { readSeedContext } from "./_seedContext";

export const suite10_locks = Effect.gen(function* () {
  const pg = yield* service(PgDirect);

  const cases = yield* Effect.all([
    testCase(
      "row lock blocks concurrent update until commit",
      Effect.tryPromise({
        try: async () => {
          const { orgIds, userIds: users } = await readSeedContext(
            String(process.env.TEST_RUN_ID),
          );

          // create a row to lock
          const id = await pg.withClient(async (c) => {
            const r = await c.query(
              `insert into public.items(org_id,title,qty,status,tags,meta,test_run_id,created_by)
             values ($1,$2,1,'open','{}'::text[],'{}'::jsonb,$3,$4)
             returning id`,
              [
                orgIds.orgA,
                `lock-${Date.now()}`,
                process.env.TEST_RUN_ID,
                users.uA,
              ],
            );
            return r.rows[0].id as string;
          });

          // client1 holds lock
          await pg.withClient(async (c1) => {
            await c1.query("begin");
            await c1.query(
              "select * from public.items where id = $1 for update",
              [id],
            );

            // client2 tries update; should block until c1 commits
            const t0 = Date.now();
            const updateP = pg.withClient(async (c2) => {
              await c2.query(
                "update public.items set qty = qty + 1 where id = $1",
                [id],
              );
            });

            // ensure it doesn't finish too fast
            await new Promise((r) => setTimeout(r, 400));

            // now commit release lock
            await c1.query("commit");
            await Effect.runPromise(updateP);

            const dt = Date.now() - t0;
            if (dt < 300)
              throw new Error(`expected update to block; dt=${dt}ms`);
          });
        },
        catch: (e) => (e instanceof Error ? e : new Error(String(e))),
      }),
    ),
  ]);

  return { suite: "10_locks", cases } satisfies SuiteResult;
});
