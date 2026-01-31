import { Effect } from "effect";
import type { TestCaseResult } from "../types";

export const testCase = (name: string, eff: Effect.Effect<unknown>) =>
  // Capture timing even on failure.
  Effect.timed(Effect.either(eff)).pipe(
    Effect.map(([duration, either]) => {
      if (either._tag === "Left") {
        const e = either.left;
        return {
          name,
          status: "fail",
          durationMs: Number(duration.millis),
          error:
            e instanceof Error
              ? `${e.name}: ${e.message}\n${e.stack ?? ""}`
              : typeof e === "object"
                ? JSON.stringify(e)
                : String(e)
        } satisfies TestCaseResult;
      }

      return { name, status: "pass", durationMs: Number(duration.millis) } satisfies TestCaseResult;
    })
  );
