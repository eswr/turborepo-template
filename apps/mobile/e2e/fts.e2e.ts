import { device } from "detox";
import { Effect } from "effect";
import { e2eIds } from "../src/e2eIds";
import { runE2E } from "./_run";
import { clearTextId, expectTextId, tapId, typeTextId } from "./_effect";
import { loginUserA, navTo } from "./_flows";

describe("fts", () => {
  beforeEach(async () => {
    await device.launchApp({ newInstance: true });
    await runE2E(
      Effect.gen(function* () {
        yield* loginUserA();
        yield* navTo(e2eIds.navTabSearch, e2eIds.ftsQueryInput);
      }),
    );
  });

  it("search returns ranked results", async () => {
    await runE2E(
      Effect.gen(function* () {
        yield* clearTextId(e2eIds.ftsQueryInput);
        yield* typeTextId(e2eIds.ftsQueryInput, "battery");
        yield* tapId(e2eIds.ftsSearchButton);
        // deterministic seed expects title-hit doc to rank first
        yield* expectTextId(e2eIds.ftsTop1, "Battery health report");
        yield* expectTextId(
          e2eIds.ftsResults,
          "Battery health report\nUnrelated title",
        );
      }),
    );
  });
});
