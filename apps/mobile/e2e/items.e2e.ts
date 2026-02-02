import { device } from "detox";
import { Effect } from "effect";
import { e2eIds } from "../src/e2eIds";
import { runE2E } from "./_run";
import {
  expectNotTextId,
  expectTextId,
  expectVisibleId,
  tapId,
} from "./_effect";
import { loginUserA, navTo } from "./_flows";

describe("items", () => {
  beforeEach(async () => {
    await device.launchApp({ newInstance: true });
    await runE2E(
      Effect.gen(function* () {
        yield* loginUserA();
        yield* navTo(e2eIds.navTabItems, e2eIds.itemsCreateValid);
      }),
    );
  });

  it("creates valid item; invalid item shows constraint error", async () => {
    await runE2E(
      Effect.gen(function* () {
        yield* tapId(e2eIds.itemsCreateValid);
        yield* expectVisibleId(e2eIds.itemsList);
        yield* expectNotTextId(e2eIds.itemsList, "items: 0");

        // We expose the last created title from the UI.
        yield* expectNotTextId(e2eIds.itemsLastCreatedTitle, "");
        // Deterministic check: lastTitle should equal lastCreatedTitle.
        yield* expectTextId(e2eIds.itemsLastTitleMatchesLastCreated, "yes");

        yield* tapId(e2eIds.itemsCreateInvalid);
        yield* expectVisibleId(e2eIds.itemsError);
        yield* expectNotTextId(e2eIds.itemsError, "");
      }),
    );
  });
});
