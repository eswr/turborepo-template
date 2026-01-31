import { Duration, Effect } from "effect";
import type { TestCaseResult } from "../types";

export const testCase = <A, E, R>(name: string, eff: Effect.Effect<A, E, R>) =>
  // Capture timing even on failure.
  Effect.timed(Effect.either(eff)).pipe(
    Effect.map(([duration, either]) => {
      const durationMs = Number(Duration.toMillis(duration));

      if (either._tag === "Left") {
        const e: unknown = (either as any).left;
        return {
          name,
          status: "fail",
          durationMs,
          error:
            e instanceof Error
              ? `${e.name}: ${e.message}\n${e.stack ?? ""}`
              : typeof e === "object"
                ? JSON.stringify(e)
                : String(e),
        } satisfies TestCaseResult;
      }

      return { name, status: "pass", durationMs } satisfies TestCaseResult;
    }),
  );
