import { Effect } from "effect";
import { AppConfig } from "../services/AppConfig";
import { PgDirect } from "../services/PgDirect";
import { service } from "../services/service";
import { testCase } from "./_util";
import type { SuiteResult } from "../types";

export const suite01 = Effect.gen(function* () {
  const cfg = yield* service(AppConfig);
  const pg = yield* service(PgDirect);

  const cases = yield* Effect.all([
    testCase(
      "db:select 1",
      pg.withClient(async (c) => {
        const r = await c.query("select 1 as one");
        if (r.rows?.[0]?.one !== 1) throw new Error("bad select");
      }),
    ),
    testCase(
      "env:TEST_RUN_ID present",
      Effect.sync(() => {
        if (!cfg.TEST_RUN_ID) throw new Error("missing TEST_RUN_ID");
      }),
    ),
  ]);

  return { suite: "01_smoke", cases } satisfies SuiteResult;
});
