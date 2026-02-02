import { device } from "detox";
import { Effect } from "effect";
import { e2eIds } from "../src/e2eIds";
import { runE2E } from "./_run";
import { loginUserA } from "./_flows";
import { waitVisibleId } from "./_effect";

describe("auth", () => {
  beforeEach(async () => {
    await device.launchApp({ delete: true });
  });

  it("signs in and shows current user + org", async () => {
    await runE2E(
      Effect.gen(function* () {
        yield* waitVisibleId(e2eIds.debugSupabaseUrl, 10_000);
        yield* loginUserA({ force: true });
      }),
    );
  });
});
