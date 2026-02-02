import { device } from "detox";
import { Effect } from "effect";
import { e2eIds } from "../src/e2eIds";
import { runE2E } from "./_run";
import { expectNotTextId, expectVisibleId, tapId } from "./_effect";
import { loginUserA, navTo } from "./_flows";

describe("jsonb", () => {
  beforeEach(async () => {
    await device.launchApp({ newInstance: true });
    await runE2E(
      Effect.gen(function* () {
        yield* loginUserA();
        yield* navTo(e2eIds.navTabJsonb, e2eIds.jsonbInsert);
      }),
    );
  });

  it("inserts jsonb item and queries it", async () => {
    await runE2E(
      Effect.gen(function* () {
        yield* tapId(e2eIds.jsonbInsert);
        yield* tapId(e2eIds.jsonbQuery);
        yield* expectVisibleId(e2eIds.jsonbResults);
        // should be non-zero after insert
        yield* expectNotTextId(e2eIds.jsonbResults, "results: 0");
      }),
    );
  });
});
