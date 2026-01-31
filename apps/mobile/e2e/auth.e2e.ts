import { device } from "detox";
import { Effect } from "effect";
import { e2eIds } from "../src/e2eIds";
import { runE2E } from "./_run";
import {
  expectVisibleId,
  tapId,
  typeTextId,
  waitVisibleId
} from "./_effect";

const env = (k: string) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

describe("auth", () => {
  beforeEach(async () => {
    await device.launchApp({ newInstance: true });
  });

  it("signs in and shows current user + org", async () => {
    await runE2E(
      Effect.gen(function* () {
        yield* expectVisibleId(e2eIds.debugSupabaseUrl);

        yield* typeTextId(e2eIds.authEmail, env("E2E_USER_A_EMAIL"));
        yield* typeTextId(e2eIds.authPassword, env("E2E_USER_A_PASSWORD"));
        yield* tapId(e2eIds.authSignIn);

        // We assert visibility of the user/org labels; their text checks are already covered elsewhere.
        yield* waitVisibleId(e2eIds.authCurrentUserEmail, 20_000);
        yield* waitVisibleId(e2eIds.authCurrentOrgId, 20_000);

        // Items screen should be reachable after auth.
        yield* waitVisibleId(e2eIds.itemsList, 20_000);
      })
    );
  });
});
