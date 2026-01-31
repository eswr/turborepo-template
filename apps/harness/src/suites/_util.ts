import { Duration, Effect } from "effect";
import type { TestCaseResult } from "../types";

const toErrorText = (e: unknown) => {
  if (e instanceof Error) return `${e.name}: ${e.message}\n${e.stack ?? ""}`;
  if (typeof e === "object") return JSON.stringify(e);
  return String(e);
};

const maybeMeta = (v: unknown): Record<string, unknown> | undefined => {
  if (!v || typeof v !== "object") return undefined;
  // Avoid accidentally embedding huge objects.
  const json = JSON.stringify(v);
  if (json.length > 8000) return { note: "meta too large", bytes: json.length };
  return v as Record<string, unknown>;
};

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
          error: toErrorText(e),
        } satisfies TestCaseResult;
      }

      const v: unknown = (either as any).right;
      const meta = maybeMeta(v);
      return {
        name,
        status: "pass",
        durationMs,
        ...(meta ? { meta } : null),
      } satisfies TestCaseResult;
    }),
  );

export const skipCase = (
  name: string,
  reason: string,
  meta?: Record<string, unknown>,
) =>
  Effect.succeed({
    name,
    status: "skip",
    durationMs: 0,
    error: reason,
    ...(meta ? { meta } : null),
  } satisfies TestCaseResult);
