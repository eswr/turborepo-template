import { Effect } from "effect";

// Small helper to run an Effect inside Detox tests.
// Keeps stack traces readable and centralizes error formatting.

export const runE2E = async <A, E>(eff: Effect.Effect<A, E, never>) => {
  try {
    return await Effect.runPromise(eff);
  } catch (e) {
    const err = e instanceof Error ? e : new Error(String(e));
    // Re-throw for Jest to surface.
    throw err;
  }
};
