import { device } from "detox";
import { Effect } from "effect";
import { runE2E } from "./_run";
import { expectTextNotVisible } from "./_effect";
import { loginUserA } from "./_flows";

describe("rls", () => {
  beforeEach(async () => {
    await device.launchApp({ newInstance: true });
    await runE2E(loginUserA());
  });

  it("does not show cross-org markers", async () => {
    await runE2E(
      Effect.gen(function* () {
        // Seed inserts orgB-only marker item title; userA should never see it.
        yield* expectTextNotVisible("ORG_B_MARKER");
      }),
    );
  });
});
