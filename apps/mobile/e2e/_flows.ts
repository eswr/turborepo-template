import { Effect } from "effect";
import { e2eIds } from "../src/e2eIds";
import { tapId, typeTextId, waitVisibleId } from "./_effect";

const env = (k: string) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

export const loginUserA = () =>
  Effect.gen(function* () {
    yield* typeTextId(e2eIds.authEmail, env("E2E_USER_A_EMAIL"));
    yield* typeTextId(e2eIds.authPassword, env("E2E_USER_A_PASSWORD"));
    yield* tapId(e2eIds.authSignIn);
    // Wait for any post-auth screen marker.
    yield* waitVisibleId(e2eIds.itemsList, 20_000);
  });

export const navTo = (tabLabel: string, expectedTestId: string) =>
  Effect.tryPromise({
    try: async () => {
      const mod = await import("./_nav");
      await mod.navTo(tabLabel, expectedTestId);
    },
    catch: (e) => (e instanceof Error ? e : new Error(String(e))),
  });
