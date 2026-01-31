import { Effect } from "effect";
import type { TestCaseResult } from "../types";

export const testCase = (name: string, eff: Effect.Effect<unknown>) =>
  Effect.timed(eff).pipe(
    Effect.map(([duration, _]) =>
      ({ name, status: "pass", durationMs: Number(duration.millis) } satisfies TestCaseResult)
    ),
    Effect.catchAll((e) =>
      Effect.succeed({
        name,
        status: "fail",
        durationMs: 0,
        error:
          e instanceof Error
            ? `${e.name}: ${e.message}\n${e.stack ?? ""}`
            : typeof e === "object"
              ? JSON.stringify(e)
              : String(e)
      } satisfies TestCaseResult)
    )
  );
