import { device } from "detox";
import { Effect } from "effect";
import { e2eIds } from "../src/e2eIds";
import { runE2E } from "./_run";
import { expectTextNotVisible, tapId } from "./_effect";
import { loginUserA, navTo } from "./_flows";

describe("rls", () => {
  beforeEach(async () => {
    await device.launchApp({ newInstance: true });
    await runE2E(loginUserA());
  });

  it("does not show cross-org markers", async () => {
    await runE2E(
      Effect.gen(function* () {
        // Ensure we have loaded items UI before asserting absence.
        yield* navTo(e2eIds.navTabItems, e2eIds.itemsRefresh);
        yield* tapId(e2eIds.itemsRefresh);

        // Seed inserts orgB-only marker item title; userA should never see it.
        yield* expectTextNotVisible("ORG_B_MARKER");
      }),
    );
  });
});
