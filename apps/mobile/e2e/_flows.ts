import { Effect } from "effect";
import { e2eIds } from "../src/e2eIds";
import {
  clearTextId,
  dismissKeyboard,
  dismissSystemDialogs,
  getTextId,
  tapId,
  typeTextId,
  waitVisibleId,
} from "./_effect";

const env = (k: string) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

export const loginUserA = (opts?: { force?: boolean }) =>
  Effect.gen(function* () {
    let needsLogin = true;
    if (!opts?.force) {
      // Check if we are already logged in (state persistence).
      // We check for the tab bar because we might be on a different tab.
      const isLoggedIn = yield* Effect.either(
        waitVisibleId(e2eIds.navTabItems, 5_000),
      );
      if (isLoggedIn._tag === "Right") {
        needsLogin = false;
      }
    }

    if (needsLogin) {
      // Ensure we're actually on the auth screen before typing.
      yield* waitVisibleId(e2eIds.authEmail, 20_000);
      yield* waitVisibleId(e2eIds.authPassword, 20_000);
      yield* waitVisibleId(e2eIds.authSignIn, 20_000);

      // Avoid accumulating characters across retries.
      yield* clearTextId(e2eIds.authEmail);
      yield* typeTextId(e2eIds.authEmail, env("E2E_USER_A_EMAIL"));
      yield* clearTextId(e2eIds.authPassword);
      yield* typeTextId(e2eIds.authPassword, env("E2E_USER_A_PASSWORD"));
      yield* dismissKeyboard();

      yield* tapId(e2eIds.authSignIn);

      // Dismiss iOS "Save Password?" dialog if it appears
      yield* dismissSystemDialogs();

      // Wait for Tab Bar (post-auth marker). If auth fails, surface the error.
      // We check navTabItems because we might land on a different tab.
      const ok = yield* Effect.either(
        waitVisibleId(e2eIds.navTabItems, 60_000),
      );
      if (ok._tag === "Left") {
        const errText = yield* getTextId(e2eIds.authError);
        const urlText = yield* getTextId(e2eIds.debugSupabaseUrl);
        throw new Error(
          errText
            ? `Login did not reach Main screen. Auth error: ${errText} (URL: ${urlText})`
            : `Login timeout (no error visible). URL: ${urlText}. Orig: ${ok.left.message}`,
        );
      }
    }

    // Allow animations to settle and app to become responsive
    yield* Effect.promise(() => new Promise((r) => setTimeout(r, 5000)));
  });

export const navTo = (tabTestId: string, expectedTestId: string) =>
  Effect.tryPromise({
    try: async () => {
      const mod = await import("./_nav");
      await mod.navTo(tabTestId, expectedTestId);
    },
    catch: (e) => {
      // Log detailed navigation errors for debugging
      console.error(`Navigation failed: ${JSON.stringify(e, null, 2)}`);
      return e instanceof Error ? e : new Error(String(e));
    },
  });
